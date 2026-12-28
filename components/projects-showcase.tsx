import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, type ProjectStatus } from "@/lib/projects";
import styles from "./projects-showcase.module.css";

const statusClass: Record<ProjectStatus, string> = {
  "Product Showcase": styles.statusProduct,
  "In Development": styles.statusDev,
  "Solution Concept": styles.statusConcept
};

export default function ProjectsShowcase() {
  const [featured, ...rest] = projects;

  return (
    <section
      id="solutions-in-action"
      className={`section ${styles.showcase} darkSurface`}
      aria-labelledby="showcase-title"
    >
      <div className="container">
        <div className={styles.head} data-reveal>
          <div>
            <p className="eyebrow eyebrowLight">Solutions in action</p>
            <h2 id="showcase-title" className="sectionTitle">
              Technology built around real business needs.
            </h2>
          </div>
          <div className={styles.headSide}>
            <p className="sectionLead leadLight">
              Selected software products, application development initiatives and technology solution
              concepts from PixelLift Solutions—each presented with clarity about what exists today.
            </p>
            <Link href="/solutions" className={`textLink textLinkLight ${styles.headLink}`}>
              View all case studies <ArrowRight size={16} className="btnIcon" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <article className={styles.featured} data-reveal>
          <div className={styles.featuredVisual}>
            <Image
              src={featured.image.src}
              alt={featured.image.alt}
              fill
              sizes="(min-width: 1000px) 58vw, 100vw"
              className={styles.image}
            />
            <span className={styles.featuredNumber} aria-hidden="true">
              {featured.number}
            </span>
          </div>

          <div className={styles.featuredBody}>
            <div className={styles.meta}>
              <span className={styles.category}>{featured.category}</span>
              <span className={`${styles.status} ${statusClass[featured.status]}`}>{featured.status}</span>
            </div>
            <h3 className={styles.featuredTitle}>
              <Link href={`/solutions/${featured.slug}`} className={styles.coverLink}>
                {featured.title}
              </Link>
            </h3>
            <p className={styles.featuredText}>{featured.summary}</p>

            <ul className={styles.capabilityList}>
              {featured.capabilities[0].items.slice(0, 4).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <span className={styles.caseLink} aria-hidden="true">
              View case study
              <span className={styles.linkArrow}>
                <ArrowUpRight size={17} />
              </span>
            </span>
          </div>
        </article>

        <div className={styles.grid}>
          {rest.map((project) => (
            <article key={project.slug} className={styles.card} data-reveal>
              <div className={styles.cardVisual}>
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  fill
                  sizes="(min-width: 1080px) 30vw, (min-width: 640px) 46vw, 100vw"
                  className={styles.image}
                />
                <span className={styles.cardNumber} aria-hidden="true">
                  {project.number}
                </span>
              </div>

              <div className={styles.meta}>
                <span className={styles.category}>{project.category}</span>
                <span className={`${styles.status} ${statusClass[project.status]}`}>{project.status}</span>
              </div>

              <h3 className={styles.cardTitle}>
                <Link href={`/solutions/${project.slug}`} className={styles.coverLink}>
                  {project.title}
                </Link>
              </h3>
              <p className={styles.cardText}>{project.summary}</p>

              <span className={styles.caseLink} aria-hidden="true">
                View case study
                <span className={styles.linkArrow}>
                  <ArrowUpRight size={16} />
                </span>
              </span>
            </article>
          ))}
        </div>

        <p className={styles.note} data-reveal>
          Each case study separates implemented capabilities from capabilities in development and proposed
          enhancements.
        </p>
      </div>
    </section>
  );
}
