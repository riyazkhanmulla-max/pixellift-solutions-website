import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Info } from "lucide-react";
import { getProject, type ProjectStatus } from "@/lib/projects";
import styles from "./selected-work.module.css";

const entries = [
  "restaurant-pos-management-system",
  "outdoor-advertising-management-saas",
  "hisabbook-personal-finance-app",
  "digital-loan-facilitation-platform"
] as const;

const statusClass: Record<ProjectStatus, string> = {
  "Product Showcase": styles.statusProduct,
  "In Development": styles.statusDev,
  "Solution Concept": styles.statusConcept
};

const selected = entries.flatMap((slug) => {
  const project = getProject(slug);
  return project ? [project] : [];
});

export default function SelectedWork() {
  return (
    <section id="solutions" className={`section ${styles.section}`} aria-labelledby="selected-work-title">
      <div className="container">
        <div className={styles.head}>
          <div data-reveal>
            <p className="eyebrow eyebrowLarge">Our solutions</p>
            <h2 id="selected-work-title" className={`sectionTitle ${styles.title}`}>
              Selected product-development work.
            </h2>
          </div>
          <div className={styles.headSide} data-reveal>
            <p className="sectionLead">
              Alongside consulting engagements, we design and build software products and solution
              concepts—each shaped around a specific operational problem, and each presented with clarity
              about what exists today.
            </p>
            <Link href="/solutions" className="textLink">
              View all solutions in action <ArrowRight size={16} className="btnIcon" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className={styles.grid}>
          {selected.map((project) => (
            <article key={project.slug} className={styles.item} data-reveal>
              <div className={styles.visual}>
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  fill
                  sizes="(min-width: 960px) 46vw, 100vw"
                  className={styles.image}
                />
                <span className={`${styles.status} ${statusClass[project.status]}`}>
                  {project.status}
                </span>
              </div>

              <div className={styles.body}>
                <p className={styles.category}>{project.category}</p>
                <h3 className={styles.itemTitle}>
                  <Link href={`/solutions/${project.slug}`} className={styles.coverLink}>
                    {project.title}
                  </Link>
                </h3>
                <p className={styles.summary}>{project.summary}</p>
                <span className={styles.caseLink} aria-hidden="true">
                  View case study
                  <span className={styles.arrow}>
                    <ArrowUpRight size={16} />
                  </span>
                </span>
              </div>
            </article>
          ))}
        </div>

        <p className={styles.note} data-reveal>
          <Info size={15} aria-hidden="true" />
          <span>
            Each case study separates implemented capabilities from capabilities in development and
            proposed enhancements.
          </span>
        </p>
      </div>
    </section>
  );
}
