import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./approach.module.css";

const steps = [
  {
    number: "01",
    title: "Discover",
    text: "We listen and observe how work actually flows across your teams, customers and systems—and where it breaks down."
  },
  {
    number: "02",
    title: "Strategize",
    text: "We prioritise the opportunities with the clearest business value, then agree a practical roadmap and milestones."
  },
  {
    number: "03",
    title: "Implement",
    text: "We design, build and integrate in focused stages, keeping your operations running and your team involved."
  },
  {
    number: "04",
    title: "Optimize",
    text: "We measure what changed, refine what can improve and extend what works as your business evolves."
  }
];

export default function Approach() {
  return (
    <section id="approach" className={`section ${styles.approach}`} aria-labelledby="approach-title">
      <div className="container">
        <div className={styles.head} data-reveal>
          <div>
            <p className="eyebrow">Our approach</p>
            <h2 id="approach-title" className="sectionTitle">
              A clear path from first conversation to lasting improvement.
            </h2>
          </div>
          <p className="sectionLead">
            Our process is structured enough to be reliable and flexible enough to fit real operations.
            You&apos;ll always know what&apos;s happening, why it matters and what comes next.
          </p>
        </div>

        <ol className={styles.steps}>
          {steps.map(({ number, title, text }) => (
            <li key={number} className={styles.step} data-reveal>
              <span className={styles.number}>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>

        <div className={styles.banner} data-reveal>
          <div>
            <h3>Start with a conversation about where your business is today.</h3>
            <p>We&apos;ll help you identify the most practical next step.</p>
          </div>
          <Link href="/#contact" className="btn btnCyan">
            Discuss Your Business Needs <ArrowRight size={17} className="btnIcon" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
