import { Info } from "lucide-react";
import styles from "./approach.module.css";

const stages = [
  {
    number: "01",
    title: "Discover",
    text: "We start with your business—how it operates today, where decisions stall and what your customers expect next."
  },
  {
    number: "02",
    title: "Assess",
    text: "We review the systems, processes and data behind day-to-day work, separating what is working from what is holding growth back."
  },
  {
    number: "03",
    title: "Recommend",
    text: "You receive a clear, prioritised roadmap: the changes with the strongest business case, and a practical order to make them."
  },
  {
    number: "04",
    title: "Implement",
    text: "We guide delivery with your team or independent implementation partners, keeping scope, responsibilities and progress visible."
  },
  {
    number: "05",
    title: "Optimize",
    text: "We measure what changed, refine what can work better and plan the next step—so improvement continues after go-live."
  }
];

export default function ApproachProcess() {
  return (
    <section id="approach" className={`section ${styles.section}`} aria-labelledby="approach-title">
      <div className="container">
        <div className={styles.head}>
          <div data-reveal>
            <p className="eyebrow eyebrowLarge">Our approach</p>
            <h2 id="approach-title" className={`sectionTitle ${styles.title}`}>
              A Practical Approach to <span className={styles.accent}>Technology Transformation.</span>
            </h2>
          </div>
          <p className={`sectionLead ${styles.lead}`} data-reveal>
            Five connected stages, structured enough to be dependable and flexible enough to fit real
            operations. You always know what is happening, why it matters and what comes next.
          </p>
        </div>

        <ol className={styles.stages}>
          {stages.map(({ number, title, text }) => (
            <li key={number} className={styles.stage} data-reveal>
              <span className={styles.node}>{number}</span>
              <h3 className={styles.stageTitle}>{title}</h3>
              <p className={styles.stageText}>{text}</p>
            </li>
          ))}
        </ol>

        <p className={styles.note} data-reveal>
          <Info size={15} aria-hidden="true" />
          <span>
            PixeLift Solutions leads consulting and coordination across every stage. Where specialist
            delivery is required, independent implementation partners carry out the work and remain
            responsible for their own delivery and contractual obligations.
          </span>
        </p>
      </div>
    </section>
  );
}
