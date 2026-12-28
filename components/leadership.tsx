import {
  Building2,
  Code2,
  Globe2,
  Headset,
  Handshake,
  Layers3,
  Settings2,
  Workflow
} from "lucide-react";
import styles from "./leadership.module.css";

const experienceAreas = [
  {
    icon: Building2,
    title: "Enterprise technology",
    text: "Systems, platforms and operations at organisational scale."
  },
  {
    icon: Code2,
    title: "Software development",
    text: "Designing and delivering applications end to end."
  },
  {
    icon: Layers3,
    title: "IT Service Management",
    text: "Service design, delivery and continual improvement."
  },
  {
    icon: Headset,
    title: "Global technical support",
    text: "Supporting users and systems across regions and time zones."
  },
  {
    icon: Settings2,
    title: "Service delivery",
    text: "Running commitments against agreed service levels."
  },
  {
    icon: Workflow,
    title: "Process improvement",
    text: "Removing friction and standardising what works."
  },
  {
    icon: Globe2,
    title: "Business technology transformation",
    text: "Aligning technology change with measurable business outcomes."
  }
];

const responsibilities = [
  {
    icon: Handshake,
    title: "PixeLift Solutions is responsible for",
    items: [
      "Understanding the business and its challenges",
      "Assessing systems, processes and opportunities",
      "Recommending a practical, prioritised direction",
      "Coordinating the overall engagement and technology vision"
    ]
  },
  {
    icon: Building2,
    title: "Independent implementation partners are responsible for",
    items: [
      "Delivering their own specialist scope of work",
      "Resourcing and managing their delivery teams",
      "Their contractual obligations with you",
      "The quality and support of what they deliver"
    ]
  }
];

export default function Leadership() {
  return (
    <section className={`section ${styles.leadership}`} aria-labelledby="leadership-title">
      <div className="container">
        <div className={styles.head} data-reveal>
          <p className="eyebrow">Leadership &amp; experience</p>
          <div className={styles.headGrid}>
            <h2 id="leadership-title" className={`sectionTitle ${styles.title}`}>
              Three decades of IT experience, focused on practical transformation.
            </h2>
            <div className={styles.intro}>
              <p>
                PixeLift Solutions is an independent technology consulting initiative led by a technology
                consultant with approximately 30 years of professional IT experience—across:
              </p>
              <ul className={styles.focusList} aria-label="Experience across">
                {experienceAreas.map(({ title }) => (
                  <li key={title}>{title}</li>
                ))}
              </ul>
              <p className={styles.principle}>
                That experience shapes how we work: understand the business first, assess honestly, and
                recommend only what will genuinely improve how your organisation operates.
              </p>
            </div>
          </div>
        </div>

        <ul className={styles.experience} aria-label="Areas of experience">
          {experienceAreas.map(({ icon: Icon, title, text }) => (
            <li key={title} data-reveal>
              <span className={styles.icon} aria-hidden="true">
                <Icon size={19} strokeWidth={1.8} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>

        <div className={styles.partners} data-reveal>
          <div className={styles.partnersIntro}>
            <p className={`eyebrow eyebrowLight`}>Working with partners</p>
            <h3>Clear roles. Clear responsibilities.</h3>
            <p>
              Where specialist implementation is needed, PixeLift Solutions connects you with suitable independent
              implementation partners. We guide the engagement and keep the technology direction aligned
              with your business—while each partner remains responsible for its own delivery and
              contractual obligations with you.
            </p>
          </div>

          <div className={styles.responsibilities}>
            {responsibilities.map(({ icon: Icon, title, items }) => (
              <article key={title}>
                <h4>
                  <Icon size={17} strokeWidth={1.9} aria-hidden="true" />
                  {title}
                </h4>
                <ul>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
