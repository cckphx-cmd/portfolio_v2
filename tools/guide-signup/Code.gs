/**
 * Guide sign-up for services.courtneykingsbury.com
 *
 * When someone enters their email on the services page, this script:
 *   1. logs the request in the "Signups" tab of the Google Sheet it is attached to,
 *   2. emails them the AI Do's and Don'ts guide as a PDF,
 *   3. skips repeat requests and stops at a daily limit, so nobody can use the form
 *      to flood strangers' inboxes from your account.
 *
 * Setup steps are in the chat. The only values you might change are in SETTINGS.
 */

const SETTINGS = {
  // The Google Doc that becomes the PDF. Newest "AI Do's and Don'ts for Business Owners".
  GUIDE_DOC_ID: '1jTHIi5sde9fWStz8ET9d3sSKxgYt58Nt1ixjJSwQzps',
  PDF_NAME: "AI Do's and Don'ts for Business Owners.pdf",

  // Emails go out from this address. It must be set up in Gmail as a "Send mail as"
  // address, or the script holds the email instead of exposing your personal Gmail.
  FROM_ADDRESS: 'ai@courtneykingsbury.com',
  FROM_NAME: 'Courtney Kingsbury',

  // Most guides the script will send in one day.
  DAILY_LIMIT: 40,
};

function doPost(e) {
  const p = (e && e.parameter) || {};
  const email = String(p.email || '').trim().toLowerCase();
  const source = String(p.source || '').slice(0, 60);

  // Hidden field that only bots fill in.
  if (p.website) return done_();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return done_();

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = signupsSheet_();
    const rows = sheet.getDataRange().getValues().slice(1);

    if (rows.some(r => r[1] === email && r[3] === 'sent')) {
      log_(sheet, email, source, 'already sent, skipped');
      return done_();
    }

    const today = dayKey_(new Date());
    const sentToday = rows.filter(r => r[3] === 'sent' && r[0] instanceof Date && dayKey_(r[0]) === today).length;
    if (sentToday >= SETTINGS.DAILY_LIMIT || MailApp.getRemainingDailyQuota() < 5) {
      log_(sheet, email, source, 'held: daily limit reached, send by hand');
      return done_();
    }

    if (GmailApp.getAliases().indexOf(SETTINGS.FROM_ADDRESS) === -1) {
      log_(sheet, email, source, 'held: ' + SETTINGS.FROM_ADDRESS + ' is not a Send-mail-as address yet');
      return done_();
    }

    const pdf = DriveApp.getFileById(SETTINGS.GUIDE_DOC_ID).getAs('application/pdf').setName(SETTINGS.PDF_NAME);
    GmailApp.sendEmail(email, "Your AI do's and don'ts guide", plainBody_(), {
      from: SETTINGS.FROM_ADDRESS,
      name: SETTINGS.FROM_NAME,
      replyTo: SETTINGS.FROM_ADDRESS,
      htmlBody: htmlBody_(),
      attachments: [pdf],
    });
    log_(sheet, email, source, 'sent');
  } catch (err) {
    try { log_(signupsSheet_(), email, source, 'error: ' + err.message); } catch (ignored) {}
  } finally {
    lock.releaseLock();
  }
  return done_();
}

// Run this once from the editor to check everything before going live.
// It sends the guide to your own account, not to anyone else.
function testSend() {
  const me = Session.getEffectiveUser().getEmail();
  doPost({ parameter: { email: me, source: 'test' } });
  Logger.log('Check the Signups tab and your inbox.');
}

function signupsSheet_() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName('Signups');
  if (!sheet) {
    sheet = book.insertSheet('Signups');
    sheet.appendRow(['Time', 'Email', 'Source', 'Status']);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function log_(sheet, email, source, status) {
  sheet.appendRow([new Date(), email, source, status]);
}

function dayKey_(d) {
  return Utilities.formatDate(d, Session.getScriptTimeZone(), 'yyyy-MM-dd');
}

function done_() {
  return ContentService.createTextOutput('ok');
}

function plainBody_() {
  return [
    'Hi,',
    '',
    "Here's your AI do's and don'ts guide, attached as a PDF. Keep it close, and share it with anyone who could use it.",
    '',
    "Questions about using AI safely in your business? Reply to this email, or book a free 20-minute consult:",
    'https://calendar.app.google/h6RukwgVRjQDMMya8',
    '',
    'Courtney Kingsbury',
    'Claude and Microsoft Copilot specialist',
    'services.courtneykingsbury.com',
    '',
    "You're getting this because you asked for the guide on my website. I only use your email to send it.",
  ].join('\n');
}

function htmlBody_() {
  return '<p>Hi,</p>' +
    "<p>Here's your AI do's and don'ts guide, attached as a PDF. Keep it close, and share it with anyone who could use it.</p>" +
    '<p>Questions about using AI safely in your business? Reply to this email, or ' +
    '<a href="https://calendar.app.google/h6RukwgVRjQDMMya8">book a free 20-minute consult</a>.</p>' +
    '<p>Courtney Kingsbury<br>Claude and Microsoft Copilot specialist<br>' +
    '<a href="https://services.courtneykingsbury.com">services.courtneykingsbury.com</a></p>' +
    '<p style="color:#777;font-size:12px">You\'re getting this because you asked for the guide on my website. I only use your email to send it.</p>';
}
