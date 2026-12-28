import Link from "next/link";
import { ArrowRight, Check, Cog, Compass, TrendingUp, UserCheck } from "lucide-react";
import styles from "./why-pixelift.module.css";

const principles = [
  {
    icon: Compass,
    title: "Business understanding first",
    text: "We begin with your operating reality: how work moves, where decisions stall and what your customers expect."
  },
  {
    icon: Cog,
    title: "Practical technology",
    text: "We recommend what fits—not what is fashionable. Every solution is chosen for its impact on everyday operations."
  },
  {
    icon: UserCheck,
    title: "Automation with human judgment",
    text: "AI handles volume, speed and routine. Your people stay in control of relationships, exceptions and decisions that matter."
  },
  {
    icon: TrendingUp,
    title: "Built to scale",
    text: "Clean architecture, integration-ready foundations and clear documentation make the next improvement easier than the last."
  }
];

const improvements = [
  "Faster responses",
  "Consistent follow-up",
  "Fewer manual steps",
  "Clearer visibility"
];

type WhyPixeLiftProps = {
  showAboutLink?: boolean;
};

export default function WhyPixeLift({ showAboutLink = true }: WhyPixeLiftProps) {
  return (
    <section id="about" className={`section ${styles.why} darkSurface`} aria-labelledby="why-title">
      <div className={`container ${styles.container}`}>
        <div className={styles.layout}>
          <div className={styles.intro} data-reveal>
            <p className="eyebrow eyebrowLight">Why PixeLift Solutions</p>
            <h2 id="why-title" className={`sectionTitle ${styles.title}`}>
              We measure technology by how well your business runs.
            </h2>
            <p className={`sectionLead leadLight ${styles.lead}`}>
              Plenty of partners can build software. Fewer take the time to understand how your business
              wins work, serves customers and makes decisions. That understanding is where every PixeLift Solutions
              engagement starts—and why our solutions get used.
            </p>
            {showAboutLink && (
              <Link href="/about" className={`textLink textLinkLight ${styles.more}`}>
                More about PixeLift Solutions <ArrowRight size={16} className="btnIcon" aria-hidden="true" />
              </Link>
            )}
          </div>

          <ul className={styles.grid}>
            {principles.map(({ icon: Icon, title, text }) => (
              <li key={title} className={styles.card} data-reveal>
                <span className={styles.cardIcon} aria-hidden="true">
                  <Icon size={21} strokeWidth={1.8} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.improvements} data-reveal>
          <p className={styles.improvementsLabel}>What improvement looks like</p>
          <ul className={styles.improvementsList}>
            {improvements.map((item) => (
              <li key={item}>
                <Check size={15} strokeWidth={2.6} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
