import Link from "next/link";
import { ArrowRight, AppWindow, Bot, ChartNoAxesCombined, Compass, Route, Server } from "lucide-react";
import styles from "./about-pixellift.module.css";

const focusAreas = [
  {
    icon: Compass,
    title: "Business-first technology consulting",
    text: "We start with your operating reality, not a product catalogue."
  },
  {
    icon: Route,
    title: "Practical digital transformation",
    text: "Change delivered in stages, designed around live operations."
  },
  {
    icon: AppWindow,
    title: "Custom software and applications",
    text: "Web, mobile and SaaS products built around how you work."
  },
  {
    icon: Bot,
    title: "AI and business automation",
    text: "Assistants and workflows that take repetitive work off your team."
  },
  {
    icon: ChartNoAxesCombined,
    title: "Data and business intelligence",
    text: "Dashboards and reporting that turn daily activity into clarity."
  },
  {
    icon: Server,
    title: "Enterprise technology and ITSM",
    text: "Service management and integration grounded in decades of IT practice."
  }
];

export default function AboutPixelLift() {
  return (
    <section id="about-pixellift" className={`section ${styles.about}`} aria-labelledby="about-pixellift-title">
      <div className="container">
        <div className={styles.head}>
          <div data-reveal>
            <p className="eyebrow">About PixelLift</p>
            <h2 id="about-pixellift-title" className="sectionTitle">
              An <em className={styles.accent}>independent</em> technology consulting initiative.
            </h2>
          </div>

          <div className={styles.intro} data-reveal>
            <p>
              PixelLift Solutions is an independent technology consulting initiative focused on helping
              businesses identify technology opportunities, improve operational efficiency and adopt
              practical digital solutions.
            </p>
            <p>
              Our approach combines business understanding, technology consulting and access to suitable
              independent implementation capabilities.
            </p>
            <Link href="/about" className="textLink">
              More about PixelLift <ArrowRight size={16} className="btnIcon" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <ul className={styles.focus} aria-label="What PixelLift emphasises">
          {focusAreas.map(({ icon: Icon, title, text }) => (
            <li key={title} className={styles.item} data-reveal>
              <span className={styles.icon} aria-hidden="true">
                <Icon size={20} strokeWidth={1.8} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
