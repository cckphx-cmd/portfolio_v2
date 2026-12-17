import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Linkedin, ChevronDown, ChevronUp, Menu, X, Mic, PenLine, Users, ExternalLink, Check } from 'lucide-react';
import { blogPosts } from './blogData';

function useOnScreen(ref) {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    
    if (ref.current) {
      observer.observe(ref.current);
    }
    
    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [ref]);
  
  return isVisible;
}

function AnimatedSection({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const isVisible = useOnScreen(ref);
  
  return (
    <div 
      ref={ref}
      className={`transition-all duration-700 ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
        transitionDelay: `${delay}ms`
      }}
    >
      {children}
    </div>
  );
}

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedModule, setExpandedModule] = useState(null);
  const [expandedWork, setExpandedWork] = useState(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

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

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const testimonials = [
    {
      quote: "Courtney is a total professional and a joy to work with. I have witnessed her continued growth and have been impressed by her positive, no-BS attitude and willingness to get the right things done fast! If you've never had the pleasure of experiencing Courtney running a meeting, I highly encourage you to find a way to work with her as soon as you can. I guarantee you'll wrap early with time to spare.",
      name: "Bobby Tyning",
      title: "Executive"
    },
    {
      quote: "Courtney delivered a product that exceeded our expectations, early and under budget. She not only listened to what we asked for but pointed out pain points, scope creep and worked with our team on education and implementation. Her solution will save us countless hours and increase customer satisfaction.",
      name: "Mary Hunt",
      title: "Project Director"
    }
  ];

  const modules = [
    {
      title: "Dream It, Sell It",
      subtitle: "Vision & Buy-In",
      description: "Define success and align stakeholders before we build.",
      executive: "Aligned teams ship faster. I reduce costly pivots by ensuring everyone understands the why before engineering commits resources.",
      technical: "Stakeholder mapping, user story mapping, and rapid prototyping to validate assumptions before building.",
      pmWhy: "Getting buy-in early prevents the #1 cause of project failure: misaligned expectations."
    },
    {
      title: "Pick the Right Tools",
      subtitle: "Tool Strategy",
      description: "Use what you already own before buying more. Match each tool to the work.",
      executive: "Less spend, fewer tools to secure, and faster adoption, because people work inside apps they already know.",
      technical: "Inventory existing licenses and built-in AI features, map them to real use cases, and pilot with pay-as-you-go limits and spend alerts before committing.",
      pmWhy: "Most companies already pay for more AI than they use. The fastest win is usually turning on what you have."
    },
    {
      title: "Keep It Honest",
      subtitle: "Governance & Security",
      description: "Guardrails first, so nothing has to be rebuilt to pass review.",
      executive: "Your AI won't end up in the press or leak your data, and teams aren't stuck waiting months for approval.",
      technical: "AI use policy, risk register, vendor AI reviews, tiered review so routine builds document as they go, and a written reason for every denial so tools can be re-reviewed later.",
      pmWhy: "Governance fails by being slow more often than by being weak. When the safe path is the fast path, people stop going around it."
    },
    {
      title: "Clean the Mess",
      subtitle: "Data Foundation",
      description: "Your data needs work. I make it AI-ready without the jargon.",
      executive: "Accurate AI that works because it's built on clean data. Bad data equals wasted money.",
      technical: "7 Dimensions of Data Quality assessment, data pipelines, validation rules before training.",
      pmWhy: "Most AI failures trace back to data issues. Unglamorous but essential."
    },
    {
      title: "Build It Together",
      subtitle: "Adoption & Enablement",
      description: "Training on real work, one-on-one support, and the people who do the work building their own solutions.",
      executive: "Adoption that sticks, because people build tools that solve their own problems instead of waiting on a central team.",
      technical: "Hands-on training around real tasks, a prompting guide, office hours, a builder path from first prompt to production agent, and hackathons for quick wins.",
      pmWhy: "The experts know their work better than any AI team. Give them safe tools and real skills, and adoption grows on its own."
    },
    {
      title: "Prove It, Scale It",
      subtitle: "Metrics & Operations",
      description: "Show real impact, then turn quick wins into shared tools the whole team uses.",
      executive: "Clear ROI that justifies the next investment, and fewer one-off tools to maintain.",
      technical: "Usage and time-saved tracking, business KPI dashboards, monitoring and rollback, then consolidating individual agents into shared department tools.",
      pmWhy: "Quick wins earn trust. Consolidating them is what turns scattered experiments into a real program."
    }
  ];

  const work = [
    {
      number: "01",
      category: "AI Strategy · Enterprise · Regulated Energy",
      title: "Enterprise AI Program, Built From Zero",
      summary: "Stood up a company-wide AI program in eight months, largely solo: strategy, guardrails, training, and tools in production.",
      executive: "Presented the multi-year AI strategy to leadership and prepared program updates for the board and the private equity sponsor.",
      technical: "A staged AI strategy with success metrics at every stage. An approved-tool catalog, a request intake process with a prioritization scorecard, a risk register, and a self-serve AI hub where employees find training, approved tools, and help. Production tools for contract work, document intake, and shared team assistants.",
      pmWhy: "Strategy, governance, and training launched together instead of one after another. One at a time would have meant people using AI with no rules, or rules with nobody using AI.",
      impact: ["Built in 8 months", "Pilot to company-wide", "Board-level updates", "3-country workforce"],
      link: null,
      linkText: null
    },
    {
      number: "02",
      category: "AI Governance · Security First",
      title: "Governance That Speeds Teams Up",
      summary: "Designed guardrails that cleared the path for simple builds instead of blocking them.",
      executive: "Moved routine, low-risk builds from waiting for approval to documenting as they build, with monthly spot checks. Teams moved faster and risk stayed visible. I start every build with governance and security questions, not end with them, so nothing has to be torn down to pass review.",
      technical: "Wrote the AI use policy and standards. Set clear approval rules: security approves the tool, AI strategy approves the AI, and rejecting an AI feature removes only that feature, not the whole tool. Required a written reason for every denial so tools can be re-reviewed when they change. Kept fast-changing details in an appendix so the policy never needs re-signing for an update.",
      pmWhy: "Most governance fails by being slow, not by being weak. When the safe path is also the fast path, people stop going around it.",
      impact: ["Security-first builds", "Tiered review", "Re-reviewable decisions", "Policy + standards"],
      link: null,
      linkText: null
    },
    {
      number: "03",
      category: "Adoption · Enablement",
      title: "Training People to Build Their Own AI",
      summary: "Turned a Copilot pilot people didn't like into 92.9% monthly active use in eight months, then taught employees to build their own AI tools.",
      executive: "Adoption came from people watching AI solve their own problems. The first company-wide agent was built by an employee outside the AI team, which is exactly the point: the experts build, and the AI team makes it safe.",
      technical: "Training built around real work, one-on-one coaching, and a prompting guide. Clear guardrails: answers cite a source or stay quiet, a human checks anything that matters, and sensitive work gets a security label. A three-class program: you use it, you build it, you get certified, including a 'Break My Agent' exercise where people try to trick their own agents. A separate executive track. Plain-language visual materials for a workforce across the US, Mexico, and India. A builder program with clear levels from observer to expert, and a one-day hackathon that produced three working tools.",
      pmWhy: "Experts know their work better than any central AI team. My job is to find the right tools, keep them safe, and give people the skills to build, not to build everything myself.",
      impact: ["80% trained", "92.9% monthly active", "Employee-built agents", "US, Mexico, India"],
      link: null,
      linkText: null
    },
    {
      number: "04",
      category: "Civic Tech · City Partnership",
      title: "City of Phoenix AI Partnership",
      summary: "Scaled a neighborhood tree grant from 50 to 600+ homes using AI automation.",
      executive: "Community impact at scale with zero additional headcount. Turned a potential burnout situation into a successful civic partnership with the City of Phoenix.",
      technical: "Built website with integrated chatbot using conversational AI, eligibility verification logic, request forms, and tree recommendation quiz. Automated 95% of resident interactions.",
      pmWhy: "Chose chatbot over hiring help because it scaled instantly, cost less, and handled 24/7 availability. When scope expands 12x, automation beats hiring.",
      impact: ["600+ homes", "$120K+ neighborhood savings", "95% automated", "City partnership"],
      link: "https://trees.courtneykingsbury.com/",
      linkText: "View Trees Project"
    },
    {
      number: "05",
      category: "AI Product · Built & Demoed",
      title: "Verity: AI-Powered Document Intelligence",
      summary: "Document AI built for trust. Every answer cites its source, and if the answer isn't in the documents, Verity says so.",
      executive: "Proved AI product development capability by shipping a functional product that 4 business owners asked to purchase. Cited answers and an honest 'I don't know' address the two biggest AI adoption blockers: trust and accuracy.",
      technical: "Dual-LLM architecture: one model extracts facts, one handles conversation, tuned for accurate extraction with mandatory citations. RAG-based retrieval traces every answer back to the source documents.",
      pmWhy: "Building a way for small business owners to scale without losing what makes them special. Clients who can't afford full services get access to the owner's knowledge and approach. The expert stays the expert, just multiplied.",
      impact: ["Cited answers", "Says 'I don't know'", "Built solo", "Business owner demand"],
      link: "https://verity.courtneykingsbury.com/",
      linkText: "Try the Verity Demo"
    },
    {
      number: "06",
      category: "AI Systems · Global Scale",
      title: "Human-in-the-Loop AI Protocol",
      summary: "Reduced translation delays from 18 months to 1 month across 38 languages.",
      executive: "Unblocked international expansion by eliminating translation bottlenecks. Markets shipped in weeks instead of waiting years.",
      technical: "Human-in-the-loop AI system with context-aware translation, localization for major cities, automatic upload. Unchecked translations auto-ship if not reviewed, creating accountability.",
      pmWhy: "Human-in-the-loop over full automation because perfect translation matters less than timely translation. The forcing function changed behavior, not just process.",
      impact: ["38 languages", "94% faster", "10K+ lines each", "Global expansion"],
      link: null,
      linkText: null
    }
  ];

  // Auto-rotate testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  // Jump to a section named in the link, e.g. courtneykingsbury.com/#about
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <div className="min-h-screen" style={{ backgroundColor: colors.cream }}>
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b" style={{ backgroundColor: colors.cream, borderColor: colors.border }}>
        <div className="max-w-6xl mx-auto px-8 py-5">
          <div className="flex justify-between items-center">
            <span className="font-serif text-xl" style={{ color: colors.charcoal }}>Courtney Kingsbury</span>
            
            <div className="hidden md:flex items-center gap-10">
              <button onClick={() => scrollToSection('work')} className="text-sm transition hover:opacity-70" style={{ color: colors.charcoalLight }}>Work</button>
              <button onClick={() => scrollToSection('approach')} className="text-sm transition hover:opacity-70" style={{ color: colors.charcoalLight }}>Approach</button>
              <button onClick={() => scrollToSection('about')} className="text-sm transition hover:opacity-70" style={{ color: colors.charcoalLight }}>About</button>
              <button onClick={() => scrollToSection('writing')} className="text-sm transition hover:opacity-70" style={{ color: colors.charcoalLight }}>Writing</button>
              <button onClick={() => scrollToSection('services')} className="text-sm transition hover:opacity-70" style={{ color: colors.charcoalLight }}>Services</button>
              <a 
                href="https://calendar.app.google/h6RukwgVRjQDMMya8"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm px-5 py-2.5 rounded-full transition hover:opacity-90"
                style={{ backgroundColor: colors.teal, color: colors.cream }}
              >
                Let's Talk
              </a>
            </div>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden">
              {mobileMenuOpen ? <X style={{ color: colors.charcoal }} /> : <Menu style={{ color: colors.charcoal }} />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden mt-6 pb-6 flex flex-col gap-4">
              <button onClick={() => scrollToSection('work')} className="text-left" style={{ color: colors.charcoalLight }}>Work</button>
              <button onClick={() => scrollToSection('approach')} className="text-left" style={{ color: colors.charcoalLight }}>Approach</button>
              <button onClick={() => scrollToSection('about')} className="text-left" style={{ color: colors.charcoalLight }}>About</button>
              <button onClick={() => scrollToSection('writing')} className="text-left" style={{ color: colors.charcoalLight }}>Writing</button>
              <button onClick={() => scrollToSection('services')} className="text-left" style={{ color: colors.charcoalLight }}>Services</button>
              <button onClick={() => scrollToSection('contact')} className="text-left" style={{ color: colors.charcoalLight }}>Contact</button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero - Clean */}
      <section className="pt-32 pb-20 px-8" style={{ backgroundColor: colors.cream }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Photo */}
            <AnimatedSection className="order-2 lg:order-1">
              <div className="relative">
                <div 
                  className="absolute inset-0 rounded-2xl transform rotate-2" 
                  style={{ backgroundColor: colors.tealMedium }}
                ></div>
                <div 
                  className="relative rounded-2xl overflow-hidden h-[520px]"
                  style={{ backgroundColor: colors.creamDarker }}
                >
                  <img 
                    src="/courtney-photo.png"
                    alt="Courtney Kingsbury"
                    className="w-full h-full object-cover object-center"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="w-full h-full items-center justify-center hidden" style={{ color: colors.muted }}>
                    <div className="text-center p-8">
                      <p className="font-serif text-lg">Courtney Kingsbury</p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Text */}
            <div className="order-1 lg:order-2">
              <AnimatedSection>
                <p className="text-sm uppercase tracking-widest mb-6" style={{ color: colors.teal }}>Enterprise AI Strategy & Adoption Leader</p>
              </AnimatedSection>
              
              <AnimatedSection delay={100}>
                <h1 className="font-serif text-5xl lg:text-6xl mb-6 leading-tight" style={{ color: colors.charcoal }}>
                  I get AI adopted, safely.
                </h1>
              </AnimatedSection>

              <AnimatedSection delay={200}>
                <p className="text-xl mb-4 leading-relaxed" style={{ color: colors.charcoalLight }}>
                  As the first AI leader at a regulated, PE-backed energy company, I turned a Copilot pilot people didn't like into 92.9% monthly active use in eight months. I did it by training people, coaching them one-on-one, and giving them guardrails that made it safe to build their own solutions.
                </p>
              </AnimatedSection>

              <AnimatedSection delay={300}>
                <p className="text-lg mb-8 leading-relaxed" style={{ color: colors.muted }}>
                  19 years across regulated energy, enterprise SaaS, and financial services. Trained by Polly Allen, Principal PM on Amazon Alexa.
                </p>
              </AnimatedSection>

              <AnimatedSection delay={400}>
                <div className="flex flex-wrap gap-4">
                  <a 
                    href="https://calendar.app.google/h6RukwgVRjQDMMya8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-full transition hover:opacity-90"
                    style={{ backgroundColor: colors.teal, color: colors.cream }}
                  >
                    Book a Conversation
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/courtney-kingsbury/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border transition hover:opacity-70"
                    style={{ borderColor: colors.border, color: colors.charcoalLight }}
                  >
                    <Linkedin size={18} />
                    LinkedIn
                  </a>
                </div>
              </AnimatedSection>
            </div>

          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 px-8" style={{ backgroundColor: colors.creamDark }}>
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="font-serif text-4xl lg:text-5xl mb-1" style={{ color: colors.charcoal }}>19</p>
                <p className="text-sm uppercase tracking-wide" style={{ color: colors.muted }}>Years of Experience</p>
              </div>
              <div>
                <p className="font-serif text-4xl lg:text-5xl mb-1" style={{ color: colors.charcoal }}>80%</p>
                <p className="text-sm uppercase tracking-wide" style={{ color: colors.muted }}>Of Company Trained</p>
              </div>
              <div>
                <p className="font-serif text-4xl lg:text-5xl mb-1" style={{ color: colors.charcoal }}>92.9%</p>
                <p className="text-sm uppercase tracking-wide" style={{ color: colors.muted }}>Monthly Active Users</p>
              </div>
              <div>
                <p className="font-serif text-4xl lg:text-5xl mb-1" style={{ color: colors.charcoal }}>8 mo</p>
                <p className="text-sm uppercase tracking-wide" style={{ color: colors.muted }}>Pilot to Company-Wide</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Testimonials - Rotating */}
      <section className="py-16 px-8" style={{ backgroundColor: colors.cream }}>
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <div className="min-h-[280px] flex flex-col justify-center">
              <blockquote className="font-serif text-xl lg:text-2xl leading-relaxed mb-6" style={{ color: colors.charcoal }}>
                "{testimonials[activeTestimonial].quote}"
              </blockquote>
              <p className="text-sm uppercase tracking-widest mb-6" style={{ color: colors.teal }}>
                — {testimonials[activeTestimonial].name}, {testimonials[activeTestimonial].title}
              </p>
              
              {/* Dots */}
              <div className="flex justify-center gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTestimonial(index)}
                    className="w-2 h-2 rounded-full transition-all"
                    style={{ 
                      backgroundColor: activeTestimonial === index ? colors.teal : colors.border,
                      transform: activeTestimonial === index ? 'scale(1.3)' : 'scale(1)'
                    }}
                  />
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Selected Work */}
      <section id="work" className="py-24 px-8" style={{ backgroundColor: colors.creamDark }}>
        <div className="max-w-5xl mx-auto">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-widest mb-4" style={{ color: colors.teal }}>Selected Work</p>
            <h2 className="font-serif text-4xl lg:text-5xl mb-4" style={{ color: colors.charcoal }}>What I've Delivered</h2>
            <p className="text-lg mb-12" style={{ color: colors.charcoalLight }}>
              Click any project for executive impact, technical approach, and strategic decisions.
            </p>
          </AnimatedSection>

          <div className="space-y-6">
            {work.map((item, index) => (
              <AnimatedSection key={index} delay={index * 100}>
                <div 
                  className="rounded-2xl p-8 cursor-pointer transition-all hover:shadow-lg"
                  style={{ backgroundColor: colors.cream }}
                  onClick={() => setExpandedWork(expandedWork === index ? null : index)}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-3">
                        <span className="font-serif text-3xl" style={{ color: colors.teal }}>{item.number}</span>
                        <span className="text-sm uppercase tracking-wide" style={{ color: colors.muted }}>{item.category}</span>
                      </div>
                      <h3 className="font-serif text-2xl lg:text-3xl mb-2" style={{ color: colors.charcoal }}>{item.title}</h3>
                      
                      {/* Impact tags right under title */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {item.impact.map((tag, i) => (
                          <span 
                            key={i} 
                            className="px-3 py-1 rounded-full text-sm"
                            style={{ backgroundColor: colors.tealLight, color: colors.teal }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <p className="text-lg" style={{ color: colors.charcoalLight }}>{item.summary}</p>

                      {item.link && (
                        <a 
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-2 mt-4 text-sm transition hover:opacity-70"
                          style={{ color: colors.teal }}
                        >
                          <ExternalLink size={16} />
                          {item.linkText}
                        </a>
                      )}
                      {item.linkText && !item.link && (
                        <p className="mt-4 text-sm" style={{ color: colors.muted }}>
                          {item.linkText}
                        </p>
                      )}
                    </div>
                    <div className="ml-4 flex-shrink-0">
                      {expandedWork === index ? 
                        <ChevronUp style={{ color: colors.teal }} /> : 
                        <ChevronDown style={{ color: colors.muted }} />
                      }
                    </div>
                  </div>

                  {expandedWork === index && (
                    <div className="mt-8 pt-8 space-y-6" style={{ borderTop: `1px solid ${colors.border}` }}>
                      <div>
                        <p className="text-xs uppercase tracking-widest mb-2" style={{ color: colors.teal }}>Executive Impact</p>
                        <p style={{ color: colors.charcoalLight }}>{item.executive}</p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-widest mb-2" style={{ color: colors.teal }}>Technical Approach</p>
                        <p style={{ color: colors.charcoalLight }}>{item.technical}</p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-widest mb-2" style={{ color: colors.teal }}>Strategic Decision</p>
                        <p style={{ color: colors.charcoalLight }}>{item.pmWhy}</p>
                      </div>
                    </div>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Also Built */}
          <AnimatedSection delay={400}>
            <div className="mt-12 p-8 rounded-2xl" style={{ backgroundColor: colors.cream }}>
              <p className="text-sm uppercase tracking-widest mb-4" style={{ color: colors.teal }}>Also Built</p>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-serif text-xl mb-2" style={{ color: colors.charcoal }}>Agile Transformation</h4>
                  <p className="text-sm" style={{ color: colors.charcoalLight }}>Brought SAFe Agile to the company and led a 17-person team to 96% on-time delivery, sustained for 2.5 years.</p>
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-2" style={{ color: colors.charcoal }}>Global SaaS Localization</h4>
                  <p className="text-sm" style={{ color: colors.charcoalLight }}>Localization strategy across EMEA, APAC, and LATAM. 40+ languages, culturally-aware product expansion.</p>
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-2" style={{ color: colors.charcoal }}>AI for Small Businesses</h4>
                  <p className="text-sm" style={{ color: colors.charcoalLight }}>A brand voice assistant for a marketing entrepreneur, and a client-management AI hub piloting at a career coaching business.</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Speaking & Writing Bar */}
      <section className="py-12 px-8" style={{ backgroundColor: colors.teal }}>
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center">
                <Mic size={28} style={{ color: colors.cream }} className="mb-3 opacity-80" />
                <h3 className="font-serif text-lg mb-1" style={{ color: colors.cream }}>Speaking</h3>
                <p className="text-sm" style={{ color: colors.cream, opacity: 0.8 }}>TTI Success Insights Global Conference</p>
              </div>
              <div className="flex flex-col items-center">
                <Users size={28} style={{ color: colors.cream }} className="mb-3 opacity-80" />
                <h3 className="font-serif text-lg mb-1" style={{ color: colors.cream }}>Podcast Host</h3>
                <p className="text-sm mb-2" style={{ color: colors.cream, opacity: 0.8 }}>Career Blindspot (with my husband)</p>
                <div className="flex gap-3">
                  <a 
                    href="https://open.spotify.com/show/1nCYPXQvHvY5eZ1RooPjZU"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs underline transition hover:opacity-70"
                    style={{ color: colors.cream, opacity: 0.7 }}
                  >
                    Spotify
                  </a>
                  <a 
                    href="https://podcasts.apple.com/us/podcast/career-blindspot/id1448943352"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs underline transition hover:opacity-70"
                    style={{ color: colors.cream, opacity: 0.7 }}
                  >
                    Apple
                  </a>
                </div>
              </div>
              <div className="flex flex-col items-center">
                <PenLine size={28} style={{ color: colors.cream }} className="mb-3 opacity-80" />
                <h3 className="font-serif text-lg mb-1" style={{ color: colors.cream }}>Writing</h3>
                <p className="text-sm" style={{ color: colors.cream, opacity: 0.8 }}>Product leadership & AI adoption</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Approach / Framework */}
      <section id="approach" className="py-24 px-8" style={{ backgroundColor: colors.cream }}>
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-widest mb-4" style={{ color: colors.teal }}>My Approach</p>
            <h2 className="font-serif text-4xl lg:text-5xl mb-4" style={{ color: colors.charcoal }}>How I Bring AI Into a Company</h2>
            <p className="text-lg mb-12" style={{ color: colors.charcoalLight }}>
              The six steps I use every time. Click any one for the executive view, the hands-on details, and the reasoning.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module, index) => (
              <AnimatedSection key={index} delay={index * 50}>
                <div 
                  className="p-6 rounded-2xl cursor-pointer transition-all hover:shadow-lg h-full"
                  style={{ backgroundColor: colors.creamDark }}
                  onClick={() => setExpandedModule(expandedModule === index ? null : index)}
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-serif text-xl" style={{ color: colors.charcoal }}>{module.title}</h3>
                    {expandedModule === index ? 
                      <ChevronUp size={18} style={{ color: colors.teal }} /> : 
                      <ChevronDown size={18} style={{ color: colors.muted }} />
                    }
                  </div>
                  
                  <p className="text-sm mb-2" style={{ color: colors.charcoalLight }}>{module.description}</p>
                  <p className="text-xs uppercase tracking-widest" style={{ color: colors.teal }}>{module.subtitle}</p>

                  {expandedModule === index && (
                    <div className="mt-5 pt-5 space-y-4" style={{ borderTop: `1px solid ${colors.border}` }}>
                      <div>
                        <p className="text-xs uppercase tracking-widest mb-1" style={{ color: colors.teal }}>Executive</p>
                        <p className="text-sm" style={{ color: colors.charcoalLight }}>{module.executive}</p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-widest mb-1" style={{ color: colors.teal }}>Technical</p>
                        <p className="text-sm" style={{ color: colors.charcoalLight }}>{module.technical}</p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-widest mb-1" style={{ color: colors.teal }}>Why</p>
                        <p className="text-sm" style={{ color: colors.charcoalLight }}>{module.pmWhy}</p>
                      </div>
                    </div>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 px-8" style={{ backgroundColor: colors.creamDark }}>
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-widest mb-4" style={{ color: colors.teal }}>Philosophy</p>
            <h2 className="font-serif text-4xl lg:text-5xl mb-12" style={{ color: colors.charcoal }}>What I Believe</h2>
          </AnimatedSection>

          <div className="space-y-10">
            <AnimatedSection delay={100}>
              <div className="border-l-2 pl-8" style={{ borderColor: colors.teal }}>
                <h3 className="font-serif text-2xl mb-2" style={{ color: colors.charcoal }}>Governance First Is the Fast Way</h3>
                <p className="text-lg" style={{ color: colors.charcoalLight }}>
                  Start with security and guardrails, and you never rebuild to pass review.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={150}>
              <div className="border-l-2 pl-8" style={{ borderColor: colors.teal }}>
                <h3 className="font-serif text-2xl mb-2" style={{ color: colors.charcoal }}>Honest Ignorance Beats False Confidence</h3>
                <p className="text-lg" style={{ color: colors.charcoalLight }}>
                  "I don't know" is the start of learning. Teams that admit gaps move faster.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <div className="border-l-2 pl-8" style={{ borderColor: colors.teal }}>
                <h3 className="font-serif text-2xl mb-2" style={{ color: colors.charcoal }}>Meetings That End Early</h3>
                <p className="text-lg" style={{ color: colors.charcoalLight }}>
                  I book long and wrap fast. Complete resolution beats status updates.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={300}>
              <div className="border-l-2 pl-8" style={{ borderColor: colors.teal }}>
                <h3 className="font-serif text-2xl mb-2" style={{ color: colors.charcoal }}>The Experts Should Build</h3>
                <p className="text-lg" style={{ color: colors.charcoalLight }}>
                  The people who do the work know it best. My job is safe tools, real training, and getting out of the way.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={400}>
              <div className="border-l-2 pl-8" style={{ borderColor: colors.teal }}>
                <h3 className="font-serif text-2xl mb-2" style={{ color: colors.charcoal }}>Psychological Safety Is Strategy</h3>
                <p className="text-lg" style={{ color: colors.charcoalLight }}>
                  When people feel safe, they build better products faster.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-8" style={{ backgroundColor: colors.cream }}>
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-widest mb-4" style={{ color: colors.teal }}>About</p>
            <h2 className="font-serif text-4xl lg:text-5xl mb-8" style={{ color: colors.charcoal }}>The Path Here</h2>
          </AnimatedSection>
          
          <AnimatedSection delay={100}>
            <div className="space-y-6 text-lg leading-relaxed" style={{ color: colors.charcoalLight }}>
              <p style={{ color: colors.charcoal }}>
                I'm proudest of the people part.
              </p>
              <p>
                When I became the first AI leader at a PE-backed, regulated renewable energy company, I inherited a Copilot pilot the test group did not like. The feedback was about as negative as it gets. Eight months later, 92.9% of licensed employees were using it every month.
              </p>
              <p>
                That turnaround didn't come from a better model. It came from training people the fastest way I could, sitting with them one-on-one, and writing a prompting guide around their real work. Then I gave them clear guardrails: answers cite a source or stay quiet, a human checks anything that matters, and sensitive work gets a security label. That's what made people feel safe building their own solutions. The more they used it, the more it grew. About 80% of the company came through training.
              </p>
              <p>
                I wrote the AI policies from scratch and brought in Claude Enterprise alongside Copilot. Governance and security came first in everything I built, because rebuilding later is the slow way.
              </p>
              <p>
                I didn't take the usual road here. I started in customer service at American Express, moved into analytics, then spent seven years leading product for a global SaaS platform, where a human-in-the-loop AI workflow cut translation delays from 18 months to one. Every step taught me the same thing: if people don't trust the tool, it doesn't matter how good it is. I'm a translator between executives and engineers, and I make it safe to say "I don't know," because that's where the best work starts.
              </p>
              <p style={{ color: colors.charcoal }}>
                It was messy, real-world work, and it worked. I'm looking for a Head of AI or Senior Director role where strategy, governance, and adoption live together.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Writing / Blog */}
      <section id="writing" className="py-24 px-8" style={{ backgroundColor: colors.creamDark }}>
        <div className="max-w-5xl mx-auto">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-widest mb-4" style={{ color: colors.teal }}>Writing</p>
            <h2 className="font-serif text-4xl lg:text-5xl mb-4" style={{ color: colors.charcoal }}>Thinking Out Loud</h2>
            <p className="text-lg mb-12" style={{ color: colors.charcoalLight }}>
              Ideas on leadership, AI, and challenging how we work.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {blogPosts.map((post, index) => (
              <AnimatedSection key={index} delay={index * 100}>
                {post.externalLink ? (
                  <a
                    href={post.externalLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-6 rounded-2xl h-full transition hover:opacity-80"
                    style={{ backgroundColor: colors.cream }}
                  >
                    <p className="text-xs uppercase tracking-widest mb-3" style={{ color: colors.teal }}>{post.category} · {post.date}</p>
                    <h3 className="font-serif text-xl mb-2" style={{ color: colors.charcoal }}>{post.title}</h3>
                    <p className="text-sm" style={{ color: colors.charcoalLight }}>{post.description}</p>
                  </a>
                ) : post.content ? (
                  <Link
                    to={`/blog/${post.slug}`}
                    className="block p-6 rounded-2xl h-full transition hover:opacity-80"
                    style={{ backgroundColor: colors.cream }}
                  >
                    <p className="text-xs uppercase tracking-widest mb-3" style={{ color: colors.teal }}>{post.category} · {post.date}</p>
                    <h3 className="font-serif text-xl mb-2" style={{ color: colors.charcoal }}>{post.title}</h3>
                    <p className="text-sm" style={{ color: colors.charcoalLight }}>{post.description}</p>
                  </Link>
                ) : (
                  <div
                    className="p-6 rounded-2xl h-full"
                    style={{ backgroundColor: colors.cream }}
                  >
                    <p className="text-xs uppercase tracking-widest mb-3" style={{ color: colors.teal }}>{post.category} · {post.date}</p>
                    <h3 className="font-serif text-xl mb-2" style={{ color: colors.charcoal }}>{post.title}</h3>
                    <p className="text-sm" style={{ color: colors.charcoalLight }}>{post.description}</p>
                  </div>
                )}
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-8" style={{ backgroundColor: colors.cream }}>
        <div className="max-w-5xl mx-auto">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-widest mb-4" style={{ color: colors.teal }}>Services</p>
            <h2 className="font-serif text-4xl lg:text-5xl mb-4" style={{ color: colors.charcoal }}>Work With Me</h2>
            <p className="text-lg mb-12" style={{ color: colors.charcoalLight }}>
              For individuals and larger companies. Security and privacy come first, then the work that saves you time.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                audience: 'For individuals',
                price: '$500 · 90 minutes',
                title: '1:1 AI Setup',
                hook: 'AI working for you by the end of the week.',
                items: [
                  'Claude or Copilot set up with privacy settings first',
                  'A Project with your files and instructions',
                  'Three reusable skills from your own tasks',
                  'Two weeks of email questions',
                ],
              },
              {
                audience: 'For larger companies',
                price: '4 weeks · Quoted after a call',
                title: 'AI Governance Sprint',
                hook: 'Get control of AI before an auditor or a customer asks.',
                items: [
                  'Review of the AI tools and agents already running',
                  'AI use policy',
                  'Tool intake and approval process',
                  'AI risk register',
                  '90-day adoption plan for Copilot or Claude',
                ],
              },
              {
                audience: 'For larger companies',
                price: 'Monthly retainer · Quoted after a call',
                title: 'Fractional Head of AI',
                hook: 'A senior head of AI, without the full-time hire.',
                items: [
                  'AI roadmap and budget',
                  'Governance and vendor AI reviews',
                  'Copilot and Claude rollout and training',
                  'A builder program so your people make their own tools safely',
                  'Updates for your board or investors',
                ],
                note: 'About one day a week. 3-month minimum.',
              },
            ].map((service, index) => (
              <AnimatedSection key={service.title} delay={index * 100}>
                <div className="p-8 rounded-2xl h-full flex flex-col gap-4" style={{ backgroundColor: colors.creamDark }}>
                  <p className="text-xs uppercase tracking-widest" style={{ color: colors.teal }}>{service.audience}</p>
                  <span className="self-start text-sm font-semibold px-4 py-1.5 rounded-full" style={{ backgroundColor: colors.teal, color: colors.cream }}>{service.price}</span>
                  <h3 className="font-serif text-2xl" style={{ color: colors.charcoal }}>{service.title}</h3>
                  <p className="font-serif italic text-lg" style={{ color: colors.teal }}>{service.hook}</p>
                  <ul className="flex flex-col gap-2">
                    {service.items.map((item) => (
                      <li key={item} className="flex gap-2 items-start text-sm leading-relaxed" style={{ color: colors.charcoalLight }}>
                        <Check size={16} className="flex-none mt-1" style={{ color: colors.teal }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {service.note && (
                    <p className="text-sm mt-auto" style={{ color: colors.muted }}>{service.note}</p>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={300}>
            <div className="mt-12">
              <a
                href="https://calendar.app.google/h6RukwgVRjQDMMya8"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full transition hover:opacity-90"
                style={{ backgroundColor: colors.teal, color: colors.cream }}
              >
                Book a free 20-minute call
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-8" style={{ backgroundColor: colors.charcoal }}>
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="font-serif text-4xl lg:text-5xl mb-6" style={{ color: colors.cream }}>
              Coffee? Zoom? Let's Chat
            </h2>
          </AnimatedSection>
          
          <AnimatedSection delay={100}>
            <p className="text-xl mb-6 leading-relaxed" style={{ color: colors.border }}>
              I keep an office in downtown Phoenix that's honestly nicer than it needs to be. Happy to meet there, Zoom, or grab coffee somewhere fun. Recruiters welcome.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <p className="text-xl mb-12 leading-relaxed" style={{ color: colors.border }}>
              I'm looking for a Head of AI or Senior Director role leading AI strategy and adoption, or the right fractional or advisory engagement. Let's skip the pitch decks and formalities. I want to hear what you're building, what problems keep you up at night, and why it matters to you.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={300}>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <a 
                href="https://calendar.app.google/h6RukwgVRjQDMMya8"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full transition hover:opacity-90"
                style={{ backgroundColor: colors.teal, color: colors.cream }}
              >
                Book a Time
              </a>
              <a 
                href="mailto:ai@courtneykingsbury.com"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full transition hover:opacity-90"
                style={{ backgroundColor: colors.cream, color: colors.charcoal }}
              >
                <Mail size={20} />
                ai@courtneykingsbury.com
              </a>
              <a 
                href="https://www.linkedin.com/in/courtney-kingsbury/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full border transition hover:opacity-70"
                style={{ borderColor: colors.charcoalLight, color: colors.border }}
              >
                <Linkedin size={20} />
                LinkedIn
              </a>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={400}>
            <p style={{ color: colors.muted }}>
              Phoenix, AZ · Remote-friendly
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 px-8 text-center" style={{ backgroundColor: '#2D2D2D' }}>
        <p className="text-sm" style={{ color: colors.muted }}>© 2026 Courtney Kingsbury</p>
      </footer>

    </div>
  );
}
