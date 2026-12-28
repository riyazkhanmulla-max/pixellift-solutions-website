import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import styles from "./about-hero.module.css";

const highlights = [
  { label: "Independent", value: "Technology consulting initiative" },
  { label: "Reach", value: "India · UAE · Middle East" },
  { label: "Experience", value: "≈ 30 years in professional IT" }
];

export default function AboutHero() {
  return (
    <section className={`${styles.hero} darkSurface`} aria-labelledby="about-hero-title">
      <div className={styles.media} aria-hidden="true">
        <Image
          src="/images/about/about-hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className={styles.mediaImage}
        />
      </div>
      <div className={styles.scrim} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={13} strokeWidth={2} />
            </li>
            <li aria-current="page">About</li>
          </ol>
        </nav>

        <div className={styles.copy}>
          <p className="eyebrow eyebrowLight eyebrowLarge">About PixeLift Solutions</p>
          <h1 id="about-hero-title" className={styles.title}>
            Technology That Moves Business Forward<span className={styles.dot}>.</span>
          </h1>
          <p className={styles.lead}>
            We help businesses navigate technology, improve operations and unlock new opportunities
            through practical digital transformation and intelligent solutions.
          </p>
          <div className={styles.actions}>
            <Link href="/contact" className="btn btnCyan">
              Discuss Your Business Needs <ArrowRight size={17} className="btnIcon" aria-hidden="true" />
            </Link>
            <Link href="/services" className="btn btnOutline">
              Explore Our Services
            </Link>
          </div>
        </div>

        <ul className={styles.highlights} aria-label="PixeLift Solutions at a glance">
          {highlights.map((item) => (
            <li key={item.label}>
              <span className={styles.highlightLabel}>{item.label}</span>
              <span className={styles.highlightValue}>{item.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
