import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./closing-cta.module.css";

export default function ClosingCta() {
  return (
    <section className={`${styles.band} darkSurface`} aria-labelledby="about-cta-title">
      <div className={styles.media} aria-hidden="true">
        <Image
          src="/images/about/closing-cta.webp"
          alt=""
          fill
          sizes="100vw"
          className={styles.mediaImage}
        />
      </div>
      <div className={styles.scrim} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <p className="eyebrow eyebrowLight" data-reveal>
          Start a conversation
        </p>
        <h2 id="about-cta-title" className={styles.title} data-reveal>
          Let&apos;s Move Your Business Forward<span className={styles.dot}>.</span>
        </h2>
        <p className={styles.text} data-reveal>
          Start with a business challenge. Explore the right technology. Build a practical path forward.
        </p>
        <div className={styles.actions} data-reveal>
          <Link href="/contact" className="btn btnCyan">
            Discuss Your Business Needs <ArrowRight size={17} className="btnIcon" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
