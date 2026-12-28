import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import styles from "./approach.module.css";

const steps = [
  {
    number: "01",
    title: "Understand",
    text: "We start by listening—how your business works, where decisions stall and what your customers expect."
  },
  {
    number: "02",
    title: "Assess",
    text: "We review the systems, processes and data behind the day-to-day to see what is working and what is holding growth back."
  },
  {
    number: "03",
    title: "Recommend",
    text: "We present a clear, practical roadmap that prioritises the opportunities with the strongest business value."
  },
  {
    number: "04",
    title: "Connect",
    text: "Where implementation is needed, we introduce suitable independent implementation partners and define clear responsibilities."
  },
  {
    number: "05",
    title: "Implement",
    text: "We guide delivery, keep stakeholders aligned and help ensure the solution is adopted, measured and improved."
  }
];

export default function Approach() {
  return (
    <section id="approach" className={`section ${styles.approach}`} aria-labelledby="approach-title">
      <div className="container">
        <div className={styles.head} data-reveal>
          <div>
            <p className="eyebrow">Our engagement approach</p>
            <h2 id="approach-title" className="sectionTitle">
              A consulting-led path from first conversation to lasting improvement.
            </h2>
          </div>
          <p className="sectionLead">
            Understand, assess, recommend, connect, implement. Our process is structured enough to be
            reliable and flexible enough to fit real operations—so you always know what is happening, why
            it matters and what comes next.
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

        <p className={styles.note} data-reveal>
          <Info size={15} aria-hidden="true" />
          PixeLift Solutions leads consulting and coordination across every stage. Where implementation is delivered
          by independent partners, they remain responsible for their own delivery and contractual
          obligations with you.
        </p>

        <div className={styles.banner} data-reveal>
          <div>
            <h3>Start with a conversation about where your business is today.</h3>
            <p>We&apos;ll help you identify the most practical next step.</p>
          </div>
          <Link href="/contact" className="btn btnNavy">
            Discuss Your Business Needs <ArrowRight size={17} className="btnIcon" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
