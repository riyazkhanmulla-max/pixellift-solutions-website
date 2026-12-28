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
      "Put AI to work on the tasks that slow your business down—from customer enquiries and sales follow-ups to the documents and workflows behind the scenes.",
    items: [
      "AI sales assistants",
      "WhatsApp automation",
      "Lead qualification & follow-up",
      "Customer support automation",
      "Document & workflow automation",
      "Custom AI assistants"
    ],
    featured: true,
    cta: "Discuss AI & automation"
  },
  {
    id: "enterprise-technology",
    label: "Build & modernize",
    icon: Layers3,
    title: "Digital & Enterprise Technology",
    description:
      "Build and connect the digital systems your business needs to operate efficiently today and scale with confidence tomorrow.",
    items: [
      "Digital transformation consulting",
      "Custom web & mobile applications",
      "SaaS platforms",
      "System integration",
      "Legacy modernization",
      "ITSM solutions"
    ],
    cta: "Discuss enterprise technology"
  },
  {
    id: "digital-marketing",
    label: "Partner-delivered",
    icon: ChartNoAxesCombined,
    title: "Digital Marketing & Business Growth",
    description:
      "Strengthen your online presence and generate demand through our specialist marketing partner, coordinated as part of your wider growth plan.",
    items: [
      "SEO",
      "Social media marketing",
      "Google Ads",
      "Content & creative services",
      "Lead generation",
      "Online brand development"
    ],
    partnerNote:
      "Delivered together with our specialist digital marketing partner, with PixelLift providing technology context and coordination.",
    cta: "Discuss digital growth"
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
            <p className="eyebrow">Our solutions</p>
            <h2 id="solutions-title" className="sectionTitle">
              Three practice areas, built to work together.
            </h2>
          </div>
          <p className={`sectionLead ${styles.lead}`}>
            Start with the challenge that matters most. Each practice stands on its own—and they are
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
