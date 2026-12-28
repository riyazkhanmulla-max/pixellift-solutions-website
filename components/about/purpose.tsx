import { Network, TrendingUp, Workflow } from "lucide-react";
import styles from "./purpose.module.css";

const outcomes = [
  {
    icon: Workflow,
    title: "Simplify Business Operations",
    text: "Reduce manual effort, scattered tools and slow handoffs. We streamline the processes that consume your team's time and make everyday work easier to run, measure and improve."
  },
  {
    icon: Network,
    title: "Connect People, Processes and Systems",
    text: "Bring data, teams and applications into one coherent flow, so information moves with the work instead of being re-entered, chased or lost between departments."
  },
  {
    icon: TrendingUp,
    title: "Enable Sustainable Business Growth",
    text: "Build capability that scales with the business—reliable systems, clear insight and improvable processes that keep creating value long after go-live."
  }
];

export default function Purpose() {
  return (
    <section id="purpose" className={`section ${styles.section}`} aria-labelledby="purpose-title">
      <div className="container">
        <div className={styles.head}>
          <div data-reveal>
            <p className="eyebrow eyebrowLarge">Our purpose</p>
            <h2 id="purpose-title" className={`sectionTitle ${styles.title}`}>
              Technology Should Create <span className={styles.accent}>Business Value.</span>
            </h2>
          </div>
          <p className={`sectionLead ${styles.lead}`} data-reveal>
            Technology is only worth its cost when it makes the business work better. Our purpose is to
            make sure every system, automation and decision earns its place—by improving how your
            organisation operates.
          </p>
        </div>

        <ul className={styles.outcomes}>
          {outcomes.map(({ icon: Icon, title, text }) => (
            <li key={title} className={styles.outcome} data-reveal>
              <span className={styles.icon} aria-hidden="true">
                <Icon size={23} strokeWidth={1.7} />
              </span>
              <h3 className={styles.outcomeTitle}>{title}</h3>
              <p className={styles.outcomeText}>{text}</p>
            </li>
          ))}
        </ul>

        <p className={styles.principle} data-reveal>
          <span className={styles.principleMark} aria-hidden="true" />
          <span>
            Every recommendation we make answers one question:{" "}
            <strong>will this genuinely improve how your organisation operates?</strong>
          </span>
        </p>
      </div>
    </section>
  );
}
