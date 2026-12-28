import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./cta-band.module.css";

type CtaBandProps = {
  title: string;
  text: string;
  secondaryLink?: { href: string; label: string };
};

export default function CtaBand({ title, text, secondaryLink }: CtaBandProps) {
  return (
    <section className={`${styles.band} darkSurface`} aria-labelledby="cta-band-title">
      <div className={`container ${styles.inner}`}>
        <div data-reveal>
          <h2 id="cta-band-title" className={styles.title}>
            {title}
          </h2>
        </div>
        <div className={styles.content}>
          <p className={`sectionLead leadLight ${styles.text}`} data-reveal>
            {text}
          </p>
          <div className={styles.actions} data-reveal>
            <Link href="/contact" className="btn btnCyan">
              Discuss Your Business Needs
              <ArrowRight size={17} className="btnIcon" aria-hidden="true" />
            </Link>
            {secondaryLink && (
              <Link href={secondaryLink.href} className="btn btnOutline">
                {secondaryLink.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
