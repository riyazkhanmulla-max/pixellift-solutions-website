import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./who-we-are.module.css";

export default function WhoWeAre() {
  return (
    <section id="who-we-are" className={`section ${styles.section}`} aria-labelledby="who-we-are-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy} data-reveal>
          <p className="eyebrow eyebrowLarge">Who we are</p>
          <h2 id="who-we-are-title" className={`sectionTitle ${styles.title}`}>
            An <span className={styles.accent}>independent</span> technology consulting initiative.
          </h2>
          <p className={styles.lead}>
            PixeLift Solutions is an independent technology consulting initiative focused on business
            transformation and practical technology solutions.
          </p>
          <p className={styles.text}>
            We work alongside business owners and leadership teams to identify where technology can make
            a real difference—then help make it happen. That combines business understanding, technology
            consulting and access to suitable independent implementation partners, so good ideas do not
            stop at a recommendation.
          </p>
          <p className={styles.text}>
            The initiative is led personally by a consultant with approximately 30 years of professional
            IT experience. We are not a product vendor: our role is to give you clear, independent
            direction—and help you turn it into everyday practice.
          </p>
          <div className={styles.actions}>
            <Link href="/services" className="textLink">
              Explore our services <ArrowRight size={16} className="btnIcon" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <figure className={styles.figure} data-reveal>
          <div className={styles.frameWrap}>
            <div className={styles.frame}>
              <Image
                src="/images/about/who-we-are.webp"
                alt="Two technology consultants discussing a business dashboard on a monitor in a modern office"
                fill
                sizes="(min-width: 980px) 42vw, 100vw"
                className={styles.image}
              />
            </div>
          </div>
          <figcaption className={styles.caption}>
            <span className={styles.captionMark} aria-hidden="true" />
            Business-first consulting, grounded in day-to-day operations.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
