import Link from "next/link";
import type { CSSProperties } from "react";
import {
  ArrowDown,
  ArrowRight,
  Bot,
  ChartNoAxesCombined,
  Check,
  Database,
  Layers3,
  Mail,
  MessageCircle,
  UserRound
} from "lucide-react";
import styles from "./hero.module.css";

const proofPoints = ["Business-first thinking", "Practical implementation", "Built to scale"];

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export default function Hero() {
  return (
    <section id="home" className={`${styles.hero} darkSurface`} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={`eyebrow eyebrowLight ${styles.anim}`} style={delay(0)}>
            AI-powered business transformation
          </p>

          <h1 id="hero-title" className={`${styles.title} ${styles.anim}`} style={delay(80)}>
            <span className={styles.titleLine}>Make Your Business</span>
            <span className={styles.titleLine}>
              Smarter<span className={styles.dot}>.</span> Faster<span className={styles.dot}>.</span>
            </span>
            <span className={styles.titleLine}>
              Better<span className={styles.dot}>.</span>
            </span>
          </h1>

          <p className={`${styles.lead} ${styles.anim}`} style={delay(160)}>
            PixelLift Solutions combines AI, automation and enterprise technology to improve how your
            business sells, serves and operates—so you can move faster, with more clarity and less friction.
          </p>
          <p className={`${styles.body} ${styles.anim}`} style={delay(210)}>
            Practical, business-first transformation for growing companies and enterprise teams across
            India, UAE and the Middle East.
          </p>

          <div className={`${styles.actions} ${styles.anim}`} style={delay(260)}>
            <Link href="/#contact" className="btn btnCyan">
              Discuss Your Business Needs <ArrowRight size={17} className="btnIcon" aria-hidden="true" />
            </Link>
            <Link href="/#solutions" className="btn btnOutline">
              Explore Our Solutions <ArrowDown size={16} aria-hidden="true" />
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
          style={delay(220)}
          role="img"
          aria-label="Illustration: an AI sales assistant qualifies a WhatsApp enquiry, updates the connected systems and moves the lead through the sales pipeline."
        >
          <div className={styles.systemsCard}>
            <span className={styles.systemsLabel}>Connected systems</span>
            <ul className={styles.systemsList}>
              <li>
                <MessageCircle size={15} strokeWidth={1.9} aria-hidden="true" />
              </li>
              <li>
                <Database size={15} strokeWidth={1.9} aria-hidden="true" />
              </li>
              <li>
                <Mail size={15} strokeWidth={1.9} aria-hidden="true" />
              </li>
              <li>
                <Layers3 size={15} strokeWidth={1.9} aria-hidden="true" />
              </li>
            </ul>
          </div>

          <div className={styles.assistantCard}>
            <div className={styles.cardHeader}>
              <span className={styles.assistantIcon}>
                <Bot size={19} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div className={styles.cardHeading}>
                <p className={styles.cardTitle}>AI Sales Assistant</p>
                <p className={styles.cardSub}>WhatsApp · Lead qualification</p>
              </div>
              <span className={styles.liveBadge}>
                <i className={styles.liveDot} />
                Live
              </span>
            </div>

            <div className={styles.thread}>
              <span className={styles.threadLabel}>Incoming enquiry</span>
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

          <div className={styles.pipelineCard}>
            <div className={styles.pipelineHeader}>
              <p>Sales pipeline</p>
              <span>
                <i className={styles.pipeDot} />
                Auto-updated
              </span>
            </div>
            <ul className={styles.pipelineList}>
              <li>
                <span className={styles.pipeIcon}>
                  <Check size={12} strokeWidth={2.8} aria-hidden="true" />
                </span>
                <div>
                  <p>Enquiry captured</p>
                  <small>WhatsApp · just now</small>
                </div>
              </li>
              <li>
                <span className={styles.pipeIcon}>
                  <Check size={12} strokeWidth={2.8} aria-hidden="true" />
                </span>
                <div>
                  <p>Qualified by assistant</p>
                  <small>Intent &amp; requirement noted</small>
                </div>
              </li>
              <li>
                <span className={`${styles.pipeIcon} ${styles.pipeIconActive}`}>
                  <ChartNoAxesCombined size={12} strokeWidth={2.2} aria-hidden="true" />
                </span>
                <div>
                  <p>Quote in preparation</p>
                  <small>Assigned to sales owner</small>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
