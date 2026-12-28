import Link from "next/link";
import type { CSSProperties } from "react";
import {
  ArrowRight,
  Bot,
  ChartNoAxesCombined,
  Check,
  Database,
  Layers3,
  Mail,
  MessageCircle,
  UserRound,
  Workflow
} from "lucide-react";
import styles from "./hero.module.css";

const proofPoints = ["Business-first thinking", "Practical implementation", "Built to scale"];

const channels = [
  { icon: MessageCircle, label: "WhatsApp" },
  { icon: Mail, label: "Email" },
  { icon: Layers3, label: "Web" },
  { icon: Database, label: "CRM" }
];

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export default function Hero() {
  return (
    <section id="home" className={`${styles.hero} darkSurface`} aria-labelledby="hero-title">
      <div className={styles.backdrop} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={`eyebrow eyebrowLight ${styles.anim}`} style={delay(0)}>
            AI-powered business transformation &amp; technology consulting
          </p>

          <h1 id="hero-title" className={`${styles.title} ${styles.anim}`} style={delay(80)}>
            <span className={styles.titleLine}>Make Your Business</span>
            <span className={`${styles.titleLine} ${styles.titleEditorial}`}>
              Smarter<span className={styles.dot}>.</span> Faster<span className={styles.dot}>.</span>
            </span>
            <span className={`${styles.titleLine} ${styles.titleEditorial}`}>
              Better<span className={styles.dot}>.</span>
            </span>
          </h1>

          <p className={`${styles.lead} ${styles.anim}`} style={delay(160)}>
            We help businesses transform operations, improve customer experiences and unlock new
            opportunities through intelligent technology, custom software and business automation.
          </p>
          <p className={`${styles.body} ${styles.anim}`} style={delay(210)}>
            Practical, business-first consulting for small and medium businesses and growing enterprises
            across India, UAE and the Middle East.
          </p>

          <div className={`${styles.actions} ${styles.anim}`} style={delay(260)}>
            <Link href="/contact" className="btn btnCyan">
              Discuss Your Business Needs <ArrowRight size={17} className="btnIcon" aria-hidden="true" />
            </Link>
            <Link href="/solutions" className="btn btnOutline">
              Explore Our Solutions <ArrowRight size={17} className="btnIcon" aria-hidden="true" />
            </Link>
          </div>

          <ul className={`${styles.proof} ${styles.anim}`} style={delay(320)}>
            {proofPoints.map((point) => (
              <li key={point}>
                <Check size={15} strokeWidth={2.6} aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div
          className={`${styles.visual} ${styles.anim}`}
          style={delay(200)}
          role="img"
          aria-label="Illustration of the PixeLift Solutions AI operations layer: WhatsApp, email, web and CRM channels feed an AI assistant that qualifies an enquiry and updates the sales pipeline automatically."
        >
          <div className={styles.console}>
            <div className={styles.consoleTop}>
              <span className={styles.consoleTitle}>
                <Workflow size={15} strokeWidth={1.9} aria-hidden="true" />
                AI operations layer
              </span>
              <span className={styles.liveBadge}>
                <i className={styles.liveDot} aria-hidden="true" />
                Live
              </span>
            </div>

            <div className={styles.channels}>
              <span className={styles.channelsLabel}>Connected systems</span>
              <ul className={styles.channelList}>
                {channels.map(({ icon: Icon, label }) => (
                  <li key={label}>
                    <Icon size={14} strokeWidth={1.9} aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.thread}>
              <span className={styles.threadLabel}>Incoming enquiry · WhatsApp</span>
              <p className={styles.customerBubble}>
                Hi, we need 300 units delivered to Dubai next week. Can you share pricing and availability?
              </p>
              <div className={styles.assistantBubble}>
                <span className={styles.bubbleIcon}>
                  <Bot size={13} strokeWidth={2} aria-hidden="true" />
                </span>
                <p>
                  Thanks for reaching out. I&apos;ve noted your requirement — could you confirm your company
                  name and preferred delivery date for an accurate quote?
                </p>
              </div>
              <div className={styles.tags}>
                <span className={styles.tag}>
                  <Check size={13} strokeWidth={2.6} aria-hidden="true" />
                  Lead qualified
                </span>
                <span className={styles.tag}>
                  <Check size={13} strokeWidth={2.6} aria-hidden="true" />
                  Follow-up ready
                </span>
                <span className={styles.tagMuted}>
                  <UserRound size={13} aria-hidden="true" />
                  Routed to sales
                </span>
              </div>
            </div>

            <div className={styles.pipeline}>
              <div className={styles.pipelineHead}>
                <span className={styles.pipelineTitle}>Sales pipeline</span>
                <span className={styles.pipelineStatus}>
                  <i className={styles.pipeDot} aria-hidden="true" />
                  Auto-updated
                </span>
              </div>
              <ul className={styles.pipelineList}>
                <li>
                  <span className={styles.pipeIcon}>
                    <Check size={11} strokeWidth={2.8} aria-hidden="true" />
                  </span>
                  <span className={styles.pipeName}>Enquiry captured</span>
                  <span className={styles.pipeMeta}>WhatsApp · just now</span>
                </li>
                <li>
                  <span className={styles.pipeIcon}>
                    <Check size={11} strokeWidth={2.8} aria-hidden="true" />
                  </span>
                  <span className={styles.pipeName}>Qualified by assistant</span>
                  <span className={styles.pipeMeta}>Intent &amp; requirement noted</span>
                </li>
                <li>
                  <span className={`${styles.pipeIcon} ${styles.pipeIconActive}`}>
                    <ChartNoAxesCombined size={11} strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <span className={styles.pipeName}>Quote in preparation</span>
                  <span className={styles.pipeMeta}>Assigned to sales owner</span>
                </li>
              </ul>
            </div>
          </div>

          <p className={styles.visualNote}>
            From first message to qualified opportunity — without the manual handoffs.
          </p>
        </div>
      </div>
    </section>
  );
}
