import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  ChartNoAxesCombined,
  Check,
  Handshake,
  Layers3
} from "lucide-react";
import styles from "./solutions.module.css";

const solutions = [
  {
    id: "ai-automation",
    label: "Primary specialization",
    icon: Bot,
    title: "AI & Business Automation",
    description:
      "Put AI to work on the tasks that slow your business down—from customer enquiries and support to documents, workflows and routine business processes.",
    items: [
      "AI assistants",
      "Customer support automation",
      "WhatsApp business automation",
      "Workflow automation",
      "Intelligent document processing",
      "AI-powered business processes"
    ],
    featured: true,
    cta: "Discuss AI & automation"
  },
  {
    id: "enterprise-technology",
    label: "Build & modernise",
    icon: Layers3,
    title: "Digital & Enterprise Technology",
    description:
      "Build and connect the digital systems your business needs—from transformation strategy and custom applications to integration and modernisation.",
    items: [
      "Digital transformation consulting",
      "Custom web applications",
      "Mobile application development",
      "SaaS solutions",
      "System integration",
      "Application modernisation",
      "IT Service Management"
    ],
    cta: "Discuss enterprise technology"
  },
  {
    id: "business-intelligence",
    label: "Data & growth",
    icon: ChartNoAxesCombined,
    title: "Business Intelligence & Digital Growth",
    description:
      "Turn business data into clear reporting and dashboards—and strengthen digital growth with specialist implementation partners.",
    items: [
      "Power BI dashboards",
      "Business reporting",
      "Data analytics",
      "SEO & digital marketing via implementation partners",
      "Digital business growth strategies"
    ],
    partnerNote:
      "Marketing implementation is delivered by independent partners. PixeLift Solutions provides data, technology direction and coordination; partners remain responsible for their own delivery and contractual obligations.",
    cta: "Discuss data & growth"
  }
];

type SolutionsProps = {
  showServicesLink?: boolean;
};

export default function Solutions({ showServicesLink = true }: SolutionsProps) {
  return (
    <section id="solutions" className={`section ${styles.solutions}`} aria-labelledby="solutions-title">
      <div className="container">
        <div className={styles.head} data-reveal>
          <div>
            <p className="eyebrow">Our services</p>
            <h2 id="solutions-title" className="sectionTitle">
              Three service pillars, built to work together.
            </h2>
          </div>
          <p className={`sectionLead ${styles.lead}`}>
            Start with the challenge that matters most. Each pillar stands on its own—and they are
            designed to reinforce each other as your needs evolve.
          </p>
        </div>

        <div className={styles.grid}>
          {solutions.map(({ id, label, icon: Icon, title, description, items, featured, partnerNote, cta }) => (
            <article
              key={id}
              id={id}
              className={`${styles.card} ${featured ? styles.cardFeatured : styles.cardLight}`}
              data-reveal
            >
              <div className={styles.cardTop}>
                <span className={styles.icon} aria-hidden="true">
                  <Icon size={24} strokeWidth={1.8} />
                </span>
                <span className={styles.label}>{label}</span>
              </div>

              <h3 className={styles.cardTitle}>{title}</h3>
              <p className={styles.cardText}>{description}</p>

              <ul className={styles.items}>
                {items.map((item) => (
                  <li key={item}>
                    <Check size={16} strokeWidth={2.4} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              {partnerNote && (
                <p className={styles.partnerNote}>
                  <Handshake size={16} strokeWidth={1.9} aria-hidden="true" />
                  <span>{partnerNote}</span>
                </p>
              )}

              <Link href="/contact" className={styles.cardLink}>
                {cta}
                <span className={styles.linkArrow} aria-hidden="true">
                  <ArrowUpRight size={17} />
                </span>
              </Link>
            </article>
          ))}
        </div>

        {showServicesLink && (
          <Link href="/services" className={`textLink ${styles.more}`}>
            Explore our services in detail <ArrowRight size={16} className="btnIcon" aria-hidden="true" />
          </Link>
        )}
      </div>
    </section>
  );
}
