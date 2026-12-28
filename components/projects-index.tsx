import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";
import { projects, type ProjectStatus } from "@/lib/projects";
import styles from "./projects-index.module.css";

const statusClass: Record<ProjectStatus, string> = {
  "Product Showcase": styles.statusProduct,
  "In Development": styles.statusDev,
  "Solution Concept": styles.statusConcept
};

export default function ProjectsIndex() {
  return (
    <section className={styles.index} aria-label="Case studies">
      <div className="container">
        <div className={styles.list}>
          {projects.map((project, index) => (
            <article
              key={project.slug}
              className={`${styles.row} ${index % 2 === 1 ? styles.rowReverse : ""}`}
              data-reveal
            >
              <div className={styles.copy}>
                <div className={styles.rowHead}>
                  <span className={styles.number} aria-hidden="true">
                    {project.number}
                  </span>
                  <span className={styles.category}>{project.category}</span>
                </div>

                <span className={`${styles.status} ${statusClass[project.status]}`}>{project.status}</span>

                <h2 className={styles.title}>
                  <Link href={`/solutions/${project.slug}`} className={styles.coverLink}>
                    {project.title}
                  </Link>
                </h2>

                <p className={styles.summary}>{project.summary}</p>

                <span className={styles.caseLink} aria-hidden="true">
                  View case study
                  <span className={styles.linkArrow}>
                    <ArrowUpRight size={17} />
                  </span>
                </span>
              </div>

              <div className={styles.visual}>
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  fill
                  sizes="(min-width: 960px) 56vw, 100vw"
                  className={styles.image}
                />
                <span className={styles.visualLabel} aria-hidden="true">
                  {project.shortTitle}
                </span>
              </div>
            </article>
          ))}
        </div>

        <p className={styles.note}>
          <Info size={15} aria-hidden="true" />
          Every case study clearly separates implemented capabilities, capabilities in development and
          proposed future enhancements. No customer results or performance claims are implied.
        </p>
      </div>
    </section>
  );
}
