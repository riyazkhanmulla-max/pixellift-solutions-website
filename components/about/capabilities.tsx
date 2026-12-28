import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bot, ChartNoAxesCombined, Handshake, Layers3 } from "lucide-react";
import styles from "./capabilities.module.css";

const capabilities = [
  {
    id: "ai-automation",
    area: styles.ai,
    icon: Bot,
    label: "Primary specialisation",
    title: "AI & Business Automation",
    text: "Put AI to work on the work that slows your team down—from customer enquiries and support to documents, workflows and routine business processes.",
    linkLabel: "Explore AI & business automation",
    href: "/services#ai-automation",
    image: {
      src: "/images/about/capability-ai.webp",
      alt: "Professional working on a laptop showing an AI chat and workflow automation interface",
      sizes: "(min-width: 1100px) 46vw, 100vw"
    }
  },
  {
    id: "enterprise-technology",
    area: styles.enterprise,
    icon: Layers3,
    label: "Build & modernise",
    title: "Digital & Enterprise Technology",
    text: "Build and connect the systems your business depends on—from transformation strategy and custom applications to integration and modernisation.",
    linkLabel: "Explore enterprise technology",
    href: "/services#enterprise-technology",
    image: {
      src: "/images/about/capability-enterprise.webp",
      alt: "Technology team reviewing an application architecture diagram on a large glass display",
      sizes: "(min-width: 1100px) 46vw, 100vw"
    }
  },
  {
    id: "business-intelligence",
    area: styles.intelligence,
    icon: ChartNoAxesCombined,
    label: "Data & growth",
    title: "Business Intelligence & Digital Growth",
    text: "Turn business data into clear reporting, dashboards and decisions—and strengthen digital growth with specialist implementation partners.",
    linkLabel: "Explore data & growth",
    href: "/services#business-intelligence",
    note: "SEO and digital marketing delivery is provided by independent partners. PixeLift Solutions provides data, technology direction and coordination.",
    image: {
      src: "/images/about/capability-intelligence.webp",
      alt: "Desktop monitor displaying business intelligence dashboards with bar, line and ring charts",
      sizes: "(min-width: 1100px) 44vw, 100vw"
    }
  }
];

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      className={`section ${styles.section}`}
      aria-labelledby="capabilities-title"
    >
      <div className="container">
        <div className={styles.head}>
          <div data-reveal>
            <p className="eyebrow eyebrowLarge">Our capabilities</p>
            <h2 id="capabilities-title" className={`sectionTitle ${styles.title}`}>
              Three capability areas, built to work together.
            </h2>
          </div>
          <p className={`sectionLead ${styles.lead}`} data-reveal>
            Automation, enterprise technology and business intelligence are strongest when they connect.
            Start with the challenge that matters most—the rest can follow as your needs evolve.
          </p>
        </div>

        <div className={styles.grid}>
          {capabilities.map(({ id, area, icon: Icon, label, title, text, linkLabel, href, note, image }) => (
            <article key={id} className={`${styles.panel} ${area}`} data-reveal>
              <div className={styles.visual}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={image.sizes}
                  className={styles.image}
                />
              </div>

              <div className={styles.body}>
                <div className={styles.meta}>
                  <span className={styles.icon} aria-hidden="true">
                    <Icon size={19} strokeWidth={1.9} />
                  </span>
                  <span className={styles.label}>{label}</span>
                </div>
                <h3 className={styles.panelTitle}>
                  <Link href={href} className={styles.coverLink}>
                    {title}
                  </Link>
                </h3>
                <p className={styles.text}>{text}</p>
                {note && (
                  <p className={styles.partnerNote}>
                    <Handshake size={15} aria-hidden="true" />
                    <span>{note}</span>
                  </p>
                )}
                <span className={styles.link} aria-hidden="true">
                  {linkLabel}
                  <ArrowRight size={16} className="btnIcon" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
