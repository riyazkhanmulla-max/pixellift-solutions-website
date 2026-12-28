import { ArrowUpRight, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import ContactForm from "@/components/contact-form";
import { contactEmail, getWhatsAppUrl } from "@/lib/site";
import styles from "./contact-section.module.css";

const nextSteps = [
  "A focused conversation about how your business works today.",
  "An honest view of where technology can make a difference.",
  "A clear, practical proposal for moving forward."
];

export default function ContactSection() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <section id="contact" className={`section ${styles.contact} darkSurface`} aria-labelledby="contact-title">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.copy} data-reveal>
            <p className="eyebrow eyebrowLight">Start a conversation</p>
            <h2 id="contact-title" className={`sectionTitle ${styles.title}`}>
              Tell us what&apos;s slowing your business down. We&apos;ll help you see what&apos;s possible.
            </h2>
            <p className={`sectionLead leadLight ${styles.lead}`}>
              Share the business challenge you&apos;re facing or the outcome you have in mind. We&apos;ll
              take the time to understand how your business works today and come back with a sensible next
              step—no jargon, no pressure.
            </p>

            <div className={styles.direct}>
              <a href={`mailto:${contactEmail}`} className={styles.directItem}>
                <span className={styles.directIcon} aria-hidden="true">
                  <Mail size={19} strokeWidth={1.8} />
                </span>
                <span className={styles.directText}>
                  <small>Email us</small>
                  <strong>{contactEmail}</strong>
                </span>
                <ArrowUpRight size={16} className={styles.directArrow} aria-hidden="true" />
              </a>
              {whatsappUrl && (
                <a href={whatsappUrl} target="_blank" rel="noreferrer" className={styles.directItem}>
                  <span className={styles.directIcon} aria-hidden="true">
                    <MessageCircle size={19} strokeWidth={1.8} />
                  </span>
                  <span className={styles.directText}>
                    <small>WhatsApp</small>
                    <strong>Start a conversation</strong>
                  </span>
                  <ArrowUpRight size={16} className={styles.directArrow} aria-hidden="true" />
                </a>
              )}
            </div>

            <div className={styles.next}>
              <h3>What happens next</h3>
              <ol>
                {nextSteps.map((step, index) => (
                  <li key={step}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            <p className={styles.privacy}>
              <ShieldCheck size={17} aria-hidden="true" />
              Your information will be used only to respond to your enquiry.
            </p>
          </div>

          <div className={styles.formCard} data-reveal>
            <div className={styles.formHead}>
              <p className={styles.formKicker}>Let&apos;s talk</p>
              <h3>Tell us about your business.</h3>
              <p>
                Fields marked <span aria-hidden="true">*</span> are required.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
