import Link from "next/link";
import { ArrowRight, Clock, EyeOff, MessagesSquare, Network, RefreshCw } from "lucide-react";
import styles from "./challenges.module.css";

const challenges = [
  {
    icon: RefreshCw,
    title: "Manual processes",
    pain: "Teams re-enter data, chase approvals and rebuild the same reports every week.",
    change: "Automated workflows move information between people and systems—so routine work runs itself."
  },
  {
    icon: Clock,
    title: "Slow customer response",
    pain: "Enquiries arrive after hours or sit in a queue while customers look elsewhere.",
    change: "AI assistants acknowledge, answer and route enquiries in seconds, around the clock."
  },
  {
    icon: Network,
    title: "Disconnected systems",
    pain: "Sales, operations and accounts each hold part of the picture, in separate tools.",
    change: "Integrated systems share data as work happens, giving every team one reliable view."
  },
  {
    icon: MessagesSquare,
    title: "Inefficient sales follow-up",
    pain: "Promising leads go quiet because follow-up depends on memory and crowded inboxes.",
    change: "Structured sequences and reminders keep every opportunity moving to the next step."
  },
  {
    icon: EyeOff,
    title: "Limited business visibility",
    pain: "Decisions wait for month-end reports assembled by hand from several sources.",
    change: "Live dashboards turn everyday activity into clear, timely business insight."
  }
];

export default function Challenges() {
  return (
    <section id="challenges" className={`section ${styles.challenges}`} aria-labelledby="challenges-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.intro} data-reveal>
          <p className="eyebrow">Where growth stalls</p>
          <h2 id="challenges-title" className={`sectionTitle ${styles.title}`}>
            Good businesses don&apos;t lose momentum all at once. They lose it in the everyday.
          </h2>
          <p className="sectionLead">
            Manual steps, delayed replies and disconnected data rarely appear on a report—but they shape
            every customer experience and every hour your team spends. We find those points of friction,
            then remove them with practical technology.
          </p>
          <Link href="/#transformation" className={`textLink ${styles.link}`}>
            See how a connected workflow runs <ArrowRight size={16} className="btnIcon" aria-hidden="true" />
          </Link>
        </div>

        <ul className={styles.list}>
          {challenges.map(({ icon: Icon, title, pain, change }) => (
            <li key={title} className={styles.item} data-reveal>
              <span className={styles.icon} aria-hidden="true">
                <Icon size={20} strokeWidth={1.8} />
              </span>
              <div className={styles.problem}>
                <h3>{title}</h3>
                <p>{pain}</p>
              </div>
              <div className={styles.change}>
                <span className={styles.changeLabel}>With PixeLift Solutions</span>
                <p>{change}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
