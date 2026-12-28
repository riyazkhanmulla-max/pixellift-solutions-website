import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { formatInsightDate, getInsight, insights } from "@/lib/insights";
import type { InsightBlock } from "@/lib/insights";
import { siteUrl } from "@/lib/site";
import styles from "./article.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return insights.map((article) => ({ slug: article.slug }));
}

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsight(slug);

  if (!article) return { title: "Insight not found" };

  const path = `/insights/${article.slug}`;

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: path },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: path,
      type: "article",
      publishedTime: new Date(article.date).toISOString(),
      authors: ["PixelLift Solutions"],
      images: [
        {
          url: article.image.src,
          width: article.image.width,
          height: article.image.height,
          alt: article.image.alt
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [article.image.src]
    }
  };
}

function renderBlock(block: InsightBlock, index: number) {
  switch (block.type) {
    case "heading":
      return (
        <h2 key={index} className={styles.blockHeading} data-reveal>
          {block.text}
        </h2>
      );
    case "paragraph":
      return (
        <p key={index} className={styles.paragraph} data-reveal>
          {block.text}
        </p>
      );
    case "list":
      return (
        <ul key={index} className={styles.list} data-reveal>
          {block.items.map((item) => (
            <li key={item}>
              <Check size={17} strokeWidth={2.3} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      );
    case "callout":
      return (
        <aside key={index} className={styles.callout} data-reveal>
          <p className={styles.calloutTitle}>{block.title}</p>
          <p className={styles.calloutText}>{block.text}</p>
        </aside>
      );
  }
}

export default async function InsightArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getInsight(slug);

  if (!article) notFound();

  const related = insights.filter((item) => item.slug !== article.slug).slice(0, 2);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: new Date(article.date).toISOString(),
    dateModified: new Date(article.date).toISOString(),
    mainEntityOfPage: { "@type": "WebPage", "@id": `${siteUrl}/insights/${article.slug}` },
    image: [`${siteUrl}${article.image.src}`],
    articleSection: article.category,
    author: { "@type": "Organization", name: "PixelLift Solutions", url: siteUrl },
    publisher: { "@type": "Organization", name: "PixelLift Solutions", url: siteUrl }
  };

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <article>
          <header className={`${styles.hero} darkSurface`}>
            <div className={`container ${styles.heroInner}`}>
              <Link href="/#insights" className={styles.back}>
                <ArrowLeft size={16} aria-hidden="true" /> All insights
              </Link>
              <div className={styles.meta}>
                <span className={styles.category}>{article.category}</span>
                <span>{formatInsightDate(article.date)}</span>
                <span>{article.readTime}</span>
              </div>
              <h1 className={styles.title}>{article.title}</h1>
              <p className={styles.excerpt}>{article.excerpt}</p>
            </div>
          </header>

          <div className={`container ${styles.figureWrap}`}>
            <figure className={styles.figure}>
              <Image
                src={article.image.src}
                alt={article.image.alt}
                width={article.image.width}
                height={article.image.height}
                priority
                sizes="(max-width: 1248px) 100vw, 1168px"
                className={styles.figureImage}
              />
            </figure>
          </div>

          <div className={`container ${styles.layout}`}>
            <aside className={styles.aside} aria-label="Key takeaways">
              <div className={styles.asideCard}>
                <p className={styles.asideTitle}>Key takeaways</p>
                <ul className={styles.asideList}>
                  {article.takeaways.map((takeaway) => (
                    <li key={takeaway}>
                      <Check size={16} strokeWidth={2.4} aria-hidden="true" />
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
                <p className={styles.asideNote}>Written by the PixelLift Solutions team.</p>
              </div>
            </aside>

            <div className={styles.body}>
              {article.blocks.map((block, index) => renderBlock(block, index))}

              <div className={styles.articleCta} data-reveal>
                <div>
                  <p className={styles.ctaKicker}>Put this into practice</p>
                  <h2 className={styles.ctaTitle}>
                    Want to explore what this could look like in your business?
                  </h2>
                </div>
                <Link href="/#contact" className="btn btnCyan">
                  Discuss Your Business Needs <ArrowRight size={17} className="btnIcon" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </article>

        <section className={`section ${styles.related}`} aria-labelledby="related-title">
          <div className="container">
            <div className={styles.relatedHead}>
              <p className="eyebrow">Continue reading</p>
              <h2 id="related-title" className="sectionTitle">
                More perspectives.
              </h2>
            </div>
            <div className={styles.relatedGrid}>
              {related.map((item) => (
                <article key={item.slug} className={styles.relatedCard}>
                  <Link
                    href={`/insights/${item.slug}`}
                    className={styles.relatedImage}
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <Image
                      src={item.image.src}
                      alt=""
                      fill
                      sizes="(max-width: 800px) 100vw, 560px"
                      className={styles.figureImage}
                    />
                  </Link>
                  <div className={styles.relatedBody}>
                    <div className={styles.meta}>
                      <span className={styles.category}>{item.category}</span>
                      <span>{item.readTime}</span>
                    </div>
                    <h3>
                      <Link href={`/insights/${item.slug}`}>{item.title}</Link>
                    </h3>
                    <p>{item.excerpt}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
