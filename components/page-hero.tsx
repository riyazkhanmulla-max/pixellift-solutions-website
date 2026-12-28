import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import styles from "./page-hero.module.css";

type HeroLink = { href: string; label: string };

type PageHeroProps = {
  eyebrow: string;
  crumb: string;
  title: string;
  lead: string;
  primaryCta?: HeroLink;
  secondaryCta?: HeroLink;
};

export default function PageHero({ eyebrow, crumb, title, lead, primaryCta, secondaryCta }: PageHeroProps) {
  return (
    <section className={`${styles.hero} darkSurface`} aria-labelledby="page-title">
      <div className={`container ${styles.inner}`}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={13} strokeWidth={2} />
            </li>
            <li aria-current="page">{crumb}</li>
          </ol>
        </nav>

        <p className="eyebrow eyebrowLight">{eyebrow}</p>
        <h1 id="page-title" className={styles.title}>
          {title}
        </h1>
        <p className={`sectionLead leadLight ${styles.lead}`}>{lead}</p>

        {(primaryCta || secondaryCta) && (
          <div className={styles.actions}>
            {primaryCta && (
              <Link href={primaryCta.href} className="btn btnCyan">
                {primaryCta.label}
                <ArrowRight size={17} className="btnIcon" aria-hidden="true" />
              </Link>
            )}
            {secondaryCta && (
              <Link href={secondaryCta.href} className="btn btnOutline">
                {secondaryCta.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
