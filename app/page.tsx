import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Bot, BrainCircuit, ChartNoAxesCombined,
  Check, ChevronRight, CirclePlay, Code2, Database, Globe2, Layers3,
  MessageCircle, Network, Search, ShieldCheck, Sparkles,
  Workflow, Zap
} from "lucide-react";
import ContactForm from "@/components/contact-form";
import SiteHeader from "@/components/site-header";

const services = [
  {
    number: "01",
    icon: Bot,
    title: "AI & Business Automation",
    description: "Put AI to work on the tasks that slow your business down—from customer enquiries and sales follow-ups to internal workflows.",
    items: ["AI sales and support assistants", "WhatsApp business automation", "Lead qualification and follow-ups", "Workflow and document automation"],
    featured: true
  },
  {
    number: "02",
    icon: Layers3,
    title: "Digital & Enterprise Technology",
    description: "Build and connect the digital systems your business needs to operate efficiently and scale with confidence.",
    items: ["Digital transformation consulting", "Custom applications and SaaS", "System integration and modernization", "Business intelligence and ITSM"]
  },
  {
    number: "03",
    icon: ChartNoAxesCombined,
    title: "Digital Marketing & Business Growth",
    description: "Strengthen your online presence and create more opportunities through our strategic digital marketing partner.",
    items: ["SEO and search marketing", "Social media and content", "Paid search and campaign management", "Digital lead generation"]
  }
];

const industries = [
  { icon: Network, title: "Distribution & wholesale", text: "Streamline enquiries, quotations, orders and customer relationships." },
  { icon: Globe2, title: "Retail & e-commerce", text: "Connect digital campaigns, customer engagement and sales operations." },
  { icon: ShieldCheck, title: "Healthcare & hygiene", text: "Improve B2B customer service, ordering workflows and business visibility." },
  { icon: Database, title: "Professional services", text: "Simplify onboarding, document handling and service delivery." }
];

const steps = [
  ["01", "Understand", "We learn how your business works, where friction exists and what success looks like."],
  ["02", "Identify", "We prioritize practical opportunities where technology can make a meaningful difference."],
  ["03", "Implement", "We design, build and integrate a solution that fits your people, processes and systems."],
  ["04", "Improve", "We review outcomes, refine the solution and help you build on the progress."]
];

export default function Home() {
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@pixeliftsolutions.com";
  const whatsappUrl = whatsapp ? `https://wa.me/${whatsapp}` : "#contact";

  return (
    <main>
      <div className="announcement">
        <span className="announcement-dot" />
        AI-first business transformation for ambitious businesses
        <span className="announcement-separator">·</span>
        India <span className="announcement-separator">/</span> UAE <span className="announcement-separator">/</span> Middle East
      </div>

      <SiteHeader />

      <section className="hero">
        <div className="hero-grid" />
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="eyebrow eyebrow-light"><Sparkles size={14} /> BUSINESS TRANSFORMATION, REIMAGINED</div>
            <h1>Make your business<br /><span>smarter. faster. better.</span></h1>
            <p className="hero-lead">AI-powered business transformation and technology solutions that move your business forward.</p>
            <p className="hero-body">We help SMEs and enterprises simplify operations, improve customer experiences and accelerate growth through intelligent automation and practical technology.</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="#contact">Discuss your business needs <ArrowRight size={17} /></Link>
              <Link className="button button-ghost" href="#solutions"><CirclePlay size={17} /> Explore our solutions</Link>
            </div>
            <div className="hero-proof">
              <span><Check size={15} /> Business-first thinking</span>
              <span><Check size={15} /> Practical implementation</span>
              <span><Check size={15} /> Built to scale</span>
            </div>
          </div>
          <div className="hero-visual" aria-label="Illustration of connected AI business systems">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="visual-core"><BrainCircuit size={56} strokeWidth={1.25} /><span>INTELLIGENCE<br />IN ACTION</span></div>
            <div className="visual-node node-top"><Bot size={19} /><span>AI ASSISTANTS</span></div>
            <div className="visual-node node-right"><Workflow size={19} /><span>WORKFLOWS</span></div>
            <div className="visual-node node-bottom"><ChartNoAxesCombined size={19} /><span>INSIGHTS</span></div>
            <div className="visual-node node-left"><MessageCircle size={19} /><span>CUSTOMERS</span></div>
            <div className="visual-caption"><span className="pulse" /> Connected. Intelligent. Ready for business.</div>
          </div>
        </div>
        <div className="hero-bottom-line" />
      </section>

      <section className="trust-strip">
        <div className="container trust-inner">
          <span className="trust-label">A practical partner for</span>
          <span>Growing businesses</span><i /><span>SMEs</span><i /><span>Enterprise teams</span><i /><span>Ambitious founders</span>
        </div>
      </section>

      <section className="section intro-section" id="about">
        <div className="container intro-grid">
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> WHY PIXELLIFT</div>
            <h2>Technology should move your business forward—not make work more complicated.</h2>
          </div>
          <div className="intro-text">
            <p>Every business has opportunities to work smarter. But disconnected systems, manual processes and missed customer moments can make progress harder than it needs to be.</p>
            <p>PixelLift Solutions brings business understanding and technology expertise together to identify the right opportunities, implement practical solutions and help you keep improving.</p>
            <Link className="text-link" href="#approach">See how we work <ArrowUpRight size={17} /></Link>
          </div>
        </div>
      </section>

      <section className="section solutions-section" id="solutions">
        <div className="container">
          <div className="section-heading">
            <div><div className="eyebrow"><span className="eyebrow-line" /> WHAT WE DO</div><h2>Three ways to move<br />your business forward.</h2></div>
            <p>Focused expertise, connected around your business goals. Start with one opportunity or bring the capabilities together as your needs evolve.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => {
              const Icon = service.icon;
              return <article className={`service-card ${service.featured ? "service-featured" : ""}`} key={service.number}>
                <div className="service-top"><span className="service-number">{service.number}</span><span className="service-icon"><Icon size={23} /></span></div>
                {service.featured && <span className="featured-label">OUR PRIMARY SPECIALIZATION</span>}
                <h3>{service.title}</h3><p>{service.description}</p>
                <ul>{service.items.map(item => <li key={item}><Check size={15} />{item}</li>)}</ul>
                <Link href="#contact" className="service-link">Explore this solution <ArrowUpRight size={17} /></Link>
              </article>;
            })}
          </div>
        </div>
      </section>

      <section className="journey-section">
        <div className="container journey-inner">
          <div className="journey-copy">
            <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> A CONNECTED GROWTH JOURNEY</div>
            <h2>From getting noticed<br />to getting things done.</h2>
            <p>Marketing, AI and technology are more powerful when they work together. We help connect the steps that turn customer interest into better business operations.</p>
            <Link href="#contact" className="button button-light">Explore what&apos;s possible <ArrowRight size={17} /></Link>
          </div>
          <div className="journey-steps">
            <div className="journey-step"><span>01</span><div><small>ATTRACT</small><h3>Digital marketing</h3><p>Build awareness and reach the right audiences with our specialist partner.</p></div><Search size={22} /></div>
            <div className="journey-connector"><span /></div>
            <div className="journey-step"><span>02</span><div><small>ENGAGE & CONVERT</small><h3>AI & automation</h3><p>Respond, qualify and follow up with customers more efficiently.</p></div><Bot size={22} /></div>
            <div className="journey-connector"><span /></div>
            <div className="journey-step"><span>03</span><div><small>OPERATE & SCALE</small><h3>Enterprise technology</h3><p>Connect systems, streamline workflows and gain business visibility.</p></div><Layers3 size={22} /></div>
          </div>
        </div>
      </section>

      <section className="section industries-section" id="industries">
        <div className="container">
          <div className="section-heading">
            <div><div className="eyebrow"><span className="eyebrow-line" /> WHO WE HELP</div><h2>Built around real<br />business challenges.</h2></div>
            <p>We work across sectors, with an initial focus on businesses where customer engagement, operational workflows and timely information make a difference.</p>
          </div>
          <div className="industry-grid">
            {industries.map((industry) => {
              const Icon = industry.icon;
              return <article className="industry-card" key={industry.title}><span className="industry-icon"><Icon size={22} /></span><h3>{industry.title}</h3><p>{industry.text}</p><Link href="#contact" aria-label={`Discuss ${industry.title}`}><ArrowUpRight size={18} /></Link></article>;
            })}
          </div>
        </div>
      </section>

      <section className="section approach-section" id="approach">
        <div className="container">
          <div className="approach-heading"><div className="eyebrow"><span className="eyebrow-line" /> HOW WE WORK</div><h2>Clear thinking. Practical delivery.<br /><span>Progress you can build on.</span></h2><p>We keep the process collaborative and focused on the outcome—not complexity for its own sake.</p></div>
          <div className="process-grid">
            {steps.map(([number, title, description]) => <article className="process-card" key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="container contact-grid">
          <div className="contact-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> START A CONVERSATION</div>
            <h2>Your next business improvement could start with a conversation.</h2>
            <p>Tell us what you&apos;re trying to improve, automate or build. We&apos;ll take the time to understand your requirement and discuss a sensible next step.</p>
            <div className="contact-direct">
              <a href={`mailto:${email}`}><span><MessageCircle size={18} /></span><div><small>EMAIL US</small>{email}</div></a>
              <a href={whatsappUrl} target={whatsapp ? "_blank" : undefined} rel="noreferrer"><span><Zap size={18} /></span><div><small>WHATSAPP</small>{whatsapp ? "Start a conversation" : "Contact details to be configured"}</div></a>
            </div>
            <div className="privacy-note"><ShieldCheck size={17} /> Your information will be used only to respond to your enquiry.</div>
          </div>
          <div className="contact-form-wrap"><div className="form-heading"><span>LET&apos;S TALK</span><h3>Tell us about your business.</h3><p>Fields marked * are required.</p></div><ContactForm /></div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand"><Link href="#" className="brand brand-footer"><span className="brand-mark"><span>P</span><i /></span><span className="brand-name">PixelLift<span> SOLUTIONS</span></span></Link><p>AI-powered business transformation and technology consulting.</p><span className="footer-tagline">Technology That Moves Business Forward.</span></div>
            <div className="footer-links"><h4>EXPLORE</h4><Link href="#about">About us</Link><Link href="#solutions">Our solutions</Link><Link href="#industries">Industries</Link><Link href="#approach">Our approach</Link></div>
            <div className="footer-links"><h4>CONNECT</h4><Link href="#contact">Contact</Link><a href={`mailto:${email}`}>Email us</a><Link href="#contact">Discuss a project</Link></div>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} PixelLift Solutions. All rights reserved.</span><span>India · UAE · Middle East</span><span>Privacy-conscious. Business-focused.</span></div>
        </div>
      </footer>
    </main>
  );
}