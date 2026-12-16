import React, { useEffect } from 'react';

// Renders an approved, self-contained HTML page (content/*.html) exactly as written.
// Its <style> block is kept, and its <title> and meta description are applied.
function parse(html) {
  const pick = (re) => (html.match(re) || [])[1] || '';
  return {
    title: pick(/<title>([\s\S]*?)<\/title>/i),
    description: pick(/<meta name="description" content="([^"]*)"/i),
    style: pick(/<style>([\s\S]*?)<\/style>/i),
    body: pick(/<body>([\s\S]*?)<\/body>/i),
  };
}

// Tailwind's base styles strip link underlines and colors; put the browser
// defaults back inside these pages so they look the way they were approved.
const RESET = '.ck-page a{text-decoration:underline}';

export default function StaticPage({ html }) {
  const page = parse(html);

  useEffect(() => {
    const prevTitle = document.title;
    const meta = document.querySelector('meta[name="description"]');
    const prevDesc = meta ? meta.getAttribute('content') : null;
    if (page.title) document.title = page.title;
    if (meta && page.description) meta.setAttribute('content', page.description);
    window.scrollTo(0, 0);
    return () => {
      document.title = prevTitle;
      if (meta && prevDesc !== null) meta.setAttribute('content', prevDesc);
    };
  }, [page.title, page.description]);

  return (
    <>
      <style>{RESET + page.style}</style>
      <div className="ck-page" dangerouslySetInnerHTML={{ __html: page.body }} />
    </>
  );
}
