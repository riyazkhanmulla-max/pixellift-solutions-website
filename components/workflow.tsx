import Link from "next/link";
import {
  ArrowUpRight,
  Bot,
  CalendarClock,
  ChartNoAxesCombined,
  Info,
  ListChecks,
  MessageCircle,
  PackageCheck
} from "lucide-react";
import styles from "./workflow.module.css";

const steps = [
  {
    icon: MessageCircle,
    title: "Customer enquiry",
    text: "A message on WhatsApp, a call or a web form arrives—and is captured instantly."
  },
  {
    icon: Bot,
    title: "AI engagement",
    text: "An assistant responds, answers common questions and keeps the conversation moving."
  },
  {
    icon: ListChecks,
    title: "Lead qualification",
    text: "Intent, requirement and fit are assessed and routed to the right person."
  },
  {
    icon: CalendarClock,
    title: "Sales follow-up",
    text: "Reminders and sequences keep every promising opportunity moving forward."
  },
  {
    icon: PackageCheck,
    title: "Order processing",
    text: "Quotes, orders and updates flow between sales, operations and accounts."
  },
  {
    icon: ChartNoAxesCombined,
    title: "Business insights",
    text: "Live dashboards reveal demand, bottlenecks and performance as they happen."
  }
];

export default function Workflow() {
  return (
    <section
      id="transformation"
      className={`section ${styles.workflow} darkSurface`}
      aria-labelledby="workflow-title"
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.head} data-reveal>
          <div>
            <p className="eyebrow eyebrowLight">Connected business transformation</p>
            <h2 id="workflow-title" className={`sectionTitle ${styles.title}`}>
              One connected flow, from first enquiry to lasting insight.
            </h2>
          </div>
          <div className={styles.headSide}>
            <p className="sectionLead leadLight">
              Most businesses don&apos;t need more tools. They need the tools they have to work as one.
              This is how a connected operation moves a customer from interest to outcome—without the
              usual handoffs.
            </p>
            <Link href="/#contact" className={`textLink textLinkLight ${styles.headLink}`}>
              Map your workflow with us <ArrowUpRight size={16} className="btnIcon" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <ol className={styles.steps}>
          {steps.map(({ icon: Icon, title, text }, index) => (
            <li key={title} className={styles.step} data-reveal>
              <div className={styles.nodeWrap}>
                <span className={styles.node} aria-hidden="true">
                  <Icon size={20} strokeWidth={1.8} />
                </span>
              </div>
              <div className={styles.stepBody}>
                <span className={styles.stepNum}>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className={styles.note}>
          <Info size={15} aria-hidden="true" />
          Illustrative workflow. Every solution is configured around your systems, team and process.
        </p>
      </div>
    </section>
  );
}
