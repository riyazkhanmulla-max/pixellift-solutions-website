import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatInsightDate, insights } from "@/lib/insights";
import styles from "./insights-section.module.css";

type InsightsSectionProps = {
  showHeader?: boolean;
};

export default function InsightsSection({ showHeader = true }: InsightsSectionProps) {
  const featured = insights.find((article) => article.featured) ?? insights[0];
  const others = insights.filter((article) => article.slug !== featured.slug);

  return (
    <section id="insights" className={`section ${styles.insights}`} aria-labelledby="insights-title">
      <div className="container">
        {showHeader ? (
          <div className={styles.head} data-reveal>
            <div>
              <p className="eyebrow">Insights</p>
              <h2 id="insights-title" className="sectionTitle">
                Perspectives for leaders making technology decisions.
              </h2>
            </div>
            <div className={styles.headSide}>
              <p className={`sectionLead ${styles.lead}`}>
                Practical thinking on AI, automation and digital transformation—written for leaders who
                want results, not buzzwords.
              </p>
              <Link href="/insights" className={`textLink ${styles.allLink}`}>
                View all insights <ArrowRight size={16} className="btnIcon" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ) : (
          <h2 id="insights-title" className="srOnly">
            Insights
          </h2>
        )}

        <div className={styles.grid}>
          <article className={`${styles.card} ${styles.featured}`} data-reveal>
            <Link
              href={`/insights/${featured.slug}`}
              className={styles.featuredImage}
              tabIndex={-1}
              aria-hidden="true"
            >
              <Image
                src={featured.image.src}
                alt=""
                fill
                sizes="(max-width: 1000px) 100vw, 680px"
                className={styles.image}
              />
              <span className={styles.imageBadge}>Featured perspective</span>
            </Link>
            <div className={styles.featuredBody}>
              <div className={styles.meta}>
                <span className={styles.category}>{featured.category}</span>
                <span>{formatInsightDate(featured.date)}</span>
                <span>{featured.readTime}</span>
              </div>
              <h3 className={styles.featuredTitle}>
                <Link href={`/insights/${featured.slug}`} className={styles.titleLink}>
                  {featured.title}
                </Link>
              </h3>
              <p className={styles.featuredExcerpt}>{featured.excerpt}</p>
              <Link href={`/insights/${featured.slug}`} className={`textLink ${styles.readLink}`}>
                Read the article <ArrowRight size={16} className="btnIcon" aria-hidden="true" />
              </Link>
            </div>
          </article>

          <div className={styles.side}>
            {others.map((article) => (
              <article key={article.slug} className={`${styles.card} ${styles.sideCard}`} data-reveal>
                <Link
                  href={`/insights/${article.slug}`}
                  className={styles.sideImage}
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <Image
                    src={article.image.src}
                    alt=""
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 220px"
                    className={styles.image}
                  />
                </Link>
                <div className={styles.sideBody}>
                  <div className={styles.meta}>
                    <span className={styles.category}>{article.category}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className={styles.sideTitle}>
                    <Link href={`/insights/${article.slug}`} className={styles.titleLink}>
                      {article.title}
                    </Link>
                  </h3>
                  <p className={styles.sideExcerpt}>{article.excerpt}</p>
                  <Link
                    href={`/insights/${article.slug}`}
                    className={`textLink ${styles.sideLink}`}
                    aria-label={`Read the article: ${article.title}`}
                  >
                    Read article <ArrowRight size={15} className="btnIcon" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
