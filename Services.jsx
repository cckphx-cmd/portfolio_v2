import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, ShieldCheck, MessageCircle, CheckCircle } from 'lucide-react';

const colors = {
  cream: '#F8F6F1',
  creamDark: '#EFECE4',
  creamDarker: '#E0DCD3',
  charcoal: '#3D3D3D',
  charcoalLight: '#6B6B6B',
  muted: '#8B8780',
  border: '#D8D4CB',
  teal: '#5B7B7A',
  tealLight: '#5B7B7A15',
  tealMedium: '#5B7B7A30',
};

const BOOKING_LINK = 'https://calendar.app.google/h6RukwgVRjQDMMya8';
const EMAIL = 'ai@courtneykingsbury.com';

function AnimatedSection({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (node) observer.observe(node);
    return () => {
      if (node) observer.unobserve(node);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

const promises = [
  { icon: ShieldCheck, title: 'Your data stays private.', text: 'Safety comes first, before any tool.' },
  { icon: MessageCircle, title: 'Plain English.', text: 'No jargon, and no question is too basic.' },
  { icon: CheckCircle, title: 'A real result in session one.', text: 'You leave with something that works.' },
];

const credentials = [
  { title: 'Built from the ground up', text: 'Created a company AI program from zero: the rules, the tools, the training and the solutions.' },
  { title: 'Safety reviewer', text: 'Reviewed AI tools and decided which ones were fit for business use.' },
  { title: 'Patient teacher', text: 'Designed and taught AI training for employees and executives, many brand new to AI.' },
  { title: 'Hands-on builder', text: 'Built AI tools that turned days of paperwork into hours. I build, not just advise.' },
];

const steps = [
  { n: '01', title: 'Check what is safe', text: 'We look at your business and decide what AI should and should not touch.' },
  { n: '02', title: 'Set it up', text: 'I set up the right tool with privacy settings on, so you start clean.' },
  { n: '03', title: 'Teach you', text: 'One-on-one, at your pace, using your own tasks.' },
  { n: '04', title: 'Your first win', text: 'You leave with one helper that saves you time this week.' },
];

const startOptions = [
  { tag: 'Start here', name: 'AI Clarity Session', price: '$350', unit: '90 minutes', text: 'One-on-one. We build something new or audit what you already use, and sort out what is safe and what to ignore. If there is more to do, I send a proposal once I know your problem, your style, and your timeline.' },
  { tag: 'Peace of mind', name: 'AI Safety Setup', price: '$500', unit: 'Flat fee', text: 'A one-page AI policy and an approved tool list for you and your team, so "is this safe?" gets answered once. Covers up to 10 people, 3 AI tools, and 2 working sessions. Larger teams get a quote.' },
  { tag: 'Coming soon', name: 'The AI Field Guide', price: 'Printable', unit: 'Instant download', text: 'A plain-language guide to using AI safely and well, built on principles that hold up through every update. Worth keeping within arm\'s reach.', link: true },
];

const nextOptions = [
  { name: 'Claude Setup and First Win', price: 'From $750', unit: 'Two sessions', text: 'I set up Claude for your business, with folders that remember your files and instructions. Then we build one helper from your real work, like customer replies or proposals.' },
  { name: 'Brand Voice Assistant', price: 'From $1,000', unit: 'One project', text: 'An assistant that writes emails, newsletters, and posts in your voice, so they never sound like a robot wrote them.' },
  { name: 'Monthly AI Office Hours', price: 'From $300', unit: 'Per month', text: 'A monthly check-in plus email questions as the tools change. You are never on your own.' },
];

const safeLevels = [
  { label: 'Go ahead', color: '#4F7D5C', style: 'solid', text: 'A draft email. A product description. Meeting notes with names taken out. Ideas for a newsletter.' },
  { label: 'Think first', color: '#A27A1F', style: 'dashed', text: 'Customer names. Your pricing. Plans you have not shared yet. Use an approved tool with privacy settings on.' },
  { label: 'Keep it out', color: '#9C3D35', style: 'dotted', text: 'Account numbers. Passwords. Health, legal or money details about your clients.' },
];

const stages = [
  { title: 'Curious', text: 'You have heard about AI and want to know if it is for you.', bg: colors.cream, fg: colors.charcoal },
  { title: 'Trying it', text: 'You have used it a little and want to do it right.', bg: colors.creamDarker, fg: colors.charcoal },
  { title: 'Using it daily', text: 'AI handles routine tasks and saves you hours.', bg: colors.teal, fg: colors.cream },
  { title: 'Building your own', text: 'You create helpers for new tasks on your own.', bg: '#3F5958', fg: colors.cream },
];

export default function Services() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'AI Help for Business Owners | Courtney Kingsbury';
  }, []);

  return (
    <div className="min-h-screen" style={{ backgroundColor: colors.cream }}>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b" style={{ backgroundColor: colors.cream, borderColor: colors.border }}>
        <div className="max-w-6xl mx-auto px-8 py-5 flex justify-between items-center gap-4">
          <Link to="/" className="font-serif text-xl" style={{ color: colors.charcoal }}>Courtney Kingsbury</Link>
          <div className="flex items-center gap-6 md:gap-10">
            <a href="#services" className="hidden md:inline text-sm transition hover:opacity-70" style={{ color: colors.charcoalLight }}>Services</a>
            <a href="#how" className="hidden md:inline text-sm transition hover:opacity-70" style={{ color: colors.charcoalLight }}>How I Work</a>
            <a href="#safe" className="hidden md:inline text-sm transition hover:opacity-70" style={{ color: colors.charcoalLight }}>Is It Safe?</a>
            <a
              href={BOOKING_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm px-5 py-2.5 rounded-full transition hover:opacity-90"
              style={{ backgroundColor: colors.teal, color: colors.cream }}
            >
              Book a Free Call
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-36 pb-20 px-8" style={{ backgroundColor: colors.cream }}>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-16 items-center">
          <div className="lg:col-span-3">
            <AnimatedSection>
              <p className="text-sm uppercase tracking-widest mb-6" style={{ color: colors.teal }}>AI Help for Established Business Owners</p>
            </AnimatedSection>
            <AnimatedSection delay={100}>
              <h1 className="font-serif text-5xl lg:text-6xl mb-6 leading-tight" style={{ color: colors.charcoal }}>
                Use AI in your business without putting it at risk.
              </h1>
            </AnimatedSection>
            <AnimatedSection delay={200}>
              <p className="text-xl mb-8 leading-relaxed" style={{ color: colors.charcoalLight }}>
                I help owners and leaders pick the right tools, set simple guardrails, and skip trying to keep up with every update. No tech background needed. We go at your pace and work on your real tasks.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={300}>
              <div className="flex flex-wrap gap-4">
                <a
                  href={BOOKING_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-4 rounded-full text-lg transition hover:opacity-90"
                  style={{ backgroundColor: colors.teal, color: colors.cream }}
                >
                  Book a Free 20-Minute Call
                </a>
                <a
                  href="#services"
                  className="px-7 py-4 rounded-full border text-lg transition hover:opacity-70"
                  style={{ borderColor: colors.border, color: colors.charcoalLight }}
                >
                  See Services
                </a>
              </div>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={200} className="lg:col-span-2">
            <div className="rounded-2xl p-8 space-y-6" style={{ backgroundColor: colors.creamDark }}>
              <p className="text-sm uppercase tracking-widest" style={{ color: colors.teal }}>What You Can Count On</p>
              {promises.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex gap-4 items-start">
                  <Icon size={26} style={{ color: colors.teal }} className="flex-shrink-0 mt-1" aria-hidden="true" />
                  <p className="text-lg" style={{ color: colors.charcoalLight }}>
                    <span style={{ color: colors.charcoal }}>{title}</span> {text}
                  </p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Why trust me */}
      <section className="py-24 px-8" style={{ backgroundColor: colors.creamDark }}>
        <div className="max-w-5xl mx-auto">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-widest mb-4" style={{ color: colors.teal }}>Why Me</p>
            <h2 className="font-serif text-4xl lg:text-5xl mb-6" style={{ color: colors.charcoal }}>Someone Careful in Your Corner</h2>
            <p className="text-xl mb-12 leading-relaxed max-w-3xl" style={{ color: colors.charcoalLight }}>
              I spent this past year as the head of AI for a regulated energy company, where data mistakes were not an option. My job was deciding which AI tools were safe, setting them up, and teaching people to use them with confidence. Many of them had never used AI before, and the first version they tried left them frustrated. By the end, almost everyone was using it. Now I do the same for business owners who want the benefits of AI without the risk or the confusion.
            </p>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 gap-6">
            {credentials.map((c, i) => (
              <AnimatedSection key={c.title} delay={i * 100}>
                <div className="rounded-2xl p-8 h-full" style={{ backgroundColor: colors.cream }}>
                  <h3 className="font-serif text-2xl mb-2" style={{ color: colors.charcoal }}>{c.title}</h3>
                  <p className="text-lg" style={{ color: colors.charcoalLight }}>{c.text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* How I work */}
      <section id="how" className="py-24 px-8 scroll-mt-20" style={{ backgroundColor: colors.cream }}>
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-widest mb-4" style={{ color: colors.teal }}>How I Work</p>
            <h2 className="font-serif text-4xl lg:text-5xl mb-4" style={{ color: colors.charcoal }}>How I Bring AI In Safely</h2>
            <p className="text-lg mb-12" style={{ color: colors.charcoalLight }}>Four steps, in this order, every time. Safety first, results by the end.</p>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {steps.map((s, i) => (
              <AnimatedSection key={s.n} delay={i * 100}>
                <div className="rounded-2xl p-6 h-full" style={{ backgroundColor: colors.creamDark }}>
                  <span className="font-serif text-3xl" style={{ color: colors.teal }}>{s.n}</span>
                  <h3 className="font-serif text-2xl mt-2 mb-2" style={{ color: colors.charcoal }}>{s.title}</h3>
                  <p className="text-lg" style={{ color: colors.charcoalLight }}>{s.text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl p-8 border-2 border-dashed" style={{ borderColor: colors.border }}>
                <p className="text-xs uppercase tracking-widest mb-2" style={{ color: colors.muted }}>Before</p>
                <h3 className="font-serif text-2xl mb-2" style={{ color: colors.charcoal }}>Answering a customer question</h3>
                <p className="text-lg" style={{ color: colors.charcoalLight }}>Find the old email. Look up the details. Write a reply from scratch. Reread it. Fix the tone. Send. About 20 minutes.</p>
              </div>
              <div className="rounded-2xl p-8 border-2" style={{ borderColor: colors.teal, backgroundColor: colors.tealLight }}>
                <p className="text-xs uppercase tracking-widest mb-2" style={{ color: colors.teal }}>After</p>
                <h3 className="font-serif text-2xl mb-2" style={{ color: colors.charcoal }}>With your AI helper</h3>
                <p className="text-lg" style={{ color: colors.charcoalLight }}>Paste the question. Your helper drafts a reply in your voice. You check it and send. About 3 minutes.</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-8 scroll-mt-20" style={{ backgroundColor: colors.creamDark }}>
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-widest mb-4" style={{ color: colors.teal }}>Services</p>
            <h2 className="font-serif text-4xl lg:text-5xl mb-4" style={{ color: colors.charcoal }}>One Simple Way to Start</h2>
            <p className="text-lg mb-10" style={{ color: colors.charcoalLight }}>Fixed prices. You know the cost and what you get before we start.</p>
          </AnimatedSection>
          <AnimatedSection>
            <div className="grid md:grid-cols-2 gap-4 mb-10">
              <div className="rounded-2xl p-6 flex gap-4 items-start" style={{ backgroundColor: colors.cream }}>
                <span className="font-serif text-3xl" style={{ color: colors.teal }}>1</span>
                <p className="text-lg" style={{ color: colors.charcoalLight }}>
                  <span style={{ color: colors.charcoal }}>Book a free 20-minute call.</span> Tell me about your business and what you want AI to help with.
                </p>
              </div>
              <div className="rounded-2xl p-6 flex gap-4 items-start" style={{ backgroundColor: colors.cream }}>
                <span className="font-serif text-3xl" style={{ color: colors.teal }}>2</span>
                <p className="text-lg" style={{ color: colors.charcoalLight }}>
                  <span style={{ color: colors.charcoal }}>Pick the way to start that fits you.</span> Most people begin with one of these three.
                </p>
              </div>
            </div>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {startOptions.map((s, i) => (
              <AnimatedSection key={s.name} delay={i * 100}>
                <div className="rounded-2xl p-8 h-full flex flex-col" style={{ backgroundColor: colors.cream }}>
                  <span className="self-start px-3 py-1 rounded-full text-sm mb-4" style={{ backgroundColor: colors.tealLight, color: colors.teal }}>{s.tag}</span>
                  <h3 className="font-serif text-2xl mb-2" style={{ color: colors.charcoal }}>{s.name}</h3>
                  <p className="mb-4">
                    <span className="font-serif text-3xl" style={{ color: colors.charcoal }}>{s.price}</span>
                    <span className="text-sm uppercase tracking-wide ml-2" style={{ color: colors.muted }}>{s.unit}</span>
                  </p>
                  <p className="text-lg mb-4" style={{ color: colors.charcoalLight }}>{s.text}</p>
                  {s.link && (
                    <a
                      href={`mailto:${EMAIL}?subject=The%20AI%20Field%20Guide`}
                      className="mt-auto self-start underline text-lg"
                      style={{ color: colors.teal }}
                    >
                      Email me to get it first
                    </a>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection>
            <h3 className="font-serif text-3xl mb-2" style={{ color: colors.charcoal }}>What Often Comes Next</h3>
            <p className="text-lg mb-8" style={{ color: colors.charcoalLight }}>Once you have a first win, these take it further.</p>
          </AnimatedSection>
          <div className="grid md:grid-cols-3 gap-6">
            {nextOptions.map((s, i) => (
              <AnimatedSection key={s.name} delay={i * 100}>
                <div className="rounded-2xl p-6 h-full border" style={{ borderColor: colors.border }}>
                  <h4 className="font-serif text-xl mb-1" style={{ color: colors.charcoal }}>{s.name}</h4>
                  <p className="text-sm uppercase tracking-wide mb-3" style={{ color: colors.muted }}>{s.price} · {s.unit}</p>
                  <p className="text-base" style={{ color: colors.charcoalLight }}>{s.text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Safe to type */}
      <section id="safe" className="py-24 px-8 scroll-mt-20" style={{ backgroundColor: colors.cream }}>
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-widest mb-4" style={{ color: colors.teal }}>Is It Safe?</p>
            <h2 className="font-serif text-4xl lg:text-5xl mb-4" style={{ color: colors.charcoal }}>What's Safe to Type Into AI</h2>
            <p className="text-lg mb-12" style={{ color: colors.charcoalLight }}>The question I hear most. Here is the short answer.</p>
          </AnimatedSection>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {safeLevels.map((l, i) => (
              <AnimatedSection key={l.label} delay={i * 100}>
                <div className="rounded-2xl p-8 h-full" style={{ backgroundColor: colors.creamDark, borderTop: `6px ${l.style} ${l.color}` }}>
                  <h3 className="font-serif text-2xl mb-3" style={{ color: l.color }}>{l.label}</h3>
                  <p className="text-lg" style={{ color: colors.charcoalLight }}>{l.text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection>
            <div className="rounded-2xl p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6" style={{ backgroundColor: colors.creamDark }}>
              <div>
                <h3 className="font-serif text-2xl mb-1" style={{ color: colors.charcoal }}>Want the printable version?</h3>
                <p className="text-lg" style={{ color: colors.charcoalLight }}>Email me and I will send you the free one-page safety sheet.</p>
              </div>
              <a
                href={`mailto:${EMAIL}?subject=Free%20AI%20safety%20guide`}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-lg transition hover:opacity-90 flex-shrink-0"
                style={{ backgroundColor: colors.teal, color: colors.cream }}
              >
                <Mail size={20} aria-hidden="true" />
                Send Me the Guide
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Curious to confident */}
      <section className="py-24 px-8" style={{ backgroundColor: colors.creamDark }}>
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-widest mb-4" style={{ color: colors.teal }}>Where You Are</p>
            <h2 className="font-serif text-4xl lg:text-5xl mb-4" style={{ color: colors.charcoal }}>From Curious to Confident</h2>
            <p className="text-lg mb-12" style={{ color: colors.charcoalLight }}>Wherever you are today is a fine place to start.</p>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stages.map((s, i) => (
              <AnimatedSection key={s.title} delay={i * 100}>
                <div className="rounded-2xl p-6 h-full" style={{ backgroundColor: s.bg, color: s.fg }}>
                  <h3 className="font-serif text-2xl mb-2">{s.title}</h3>
                  <p className="text-lg" style={{ opacity: 0.9 }}>{s.text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-8" style={{ backgroundColor: colors.charcoal }}>
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="font-serif text-4xl lg:text-5xl mb-6" style={{ color: colors.cream }}>
              Not Sure Where to Start? That Is Exactly Where I Start.
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <p className="text-xl mb-12 leading-relaxed" style={{ color: colors.border }}>
              Book a free 20-minute call. Tell me about your business, and I will tell you the one place AI can help first. Happy to meet at my downtown Phoenix office, over coffee, or on Zoom.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={200}>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <a
                href={BOOKING_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-lg transition hover:opacity-90"
                style={{ backgroundColor: colors.teal, color: colors.cream }}
              >
                Book a Free Call
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-lg transition hover:opacity-90"
                style={{ backgroundColor: colors.cream, color: colors.charcoal }}
              >
                <Mail size={20} aria-hidden="true" />
                {EMAIL}
              </a>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={300}>
            <Link to="/" className="inline-flex items-center gap-2 transition hover:opacity-70" style={{ color: colors.muted }}>
              <ArrowLeft size={16} aria-hidden="true" />
              Back to my full portfolio
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <footer className="py-6 px-8 text-center" style={{ backgroundColor: '#2D2D2D' }}>
        <p className="text-sm" style={{ color: colors.muted }}>© 2026 Courtney Kingsbury</p>
      </footer>
    </div>
  );
}
