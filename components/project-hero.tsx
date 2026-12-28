import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { Project, ProjectStatus } from "@/lib/projects";
import styles from "./project-hero.module.css";

const statusClass: Record<ProjectStatus, string> = {
  "Product Showcase": styles.statusProduct,
  "In Development": styles.statusDev,
  "Solution Concept": styles.statusConcept
};

export default function ProjectHero({ project }: { project: Project }) {
  return (
    <section className={`${styles.hero} darkSurface`} aria-labelledby="project-title">
      <div className={`container ${styles.inner}`}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={13} strokeWidth={2} />
            </li>
            <li>
              <Link href="/solutions">Solutions in Action</Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={13} strokeWidth={2} />
            </li>
            <li aria-current="page">{project.shortTitle}</li>
          </ol>
        </nav>

        <div className={styles.grid}>
          <div className={styles.copy}>
            <p className="eyebrow eyebrowLight">{project.category}</p>
            <h1 id="project-title" className={styles.title}>
              {project.title}
            </h1>
            <p className={`sectionLead leadLight ${styles.lead}`}>{project.heroLead}</p>

            <div className={styles.statusRow}>
              <span className={`${styles.status} ${statusClass[project.status]}`}>{project.status}</span>
              <span className={styles.projectRef}>Project {project.number}</span>
            </div>

            <div className={styles.actions}>
              <Link href="/contact" className="btn btnCyan">
                Discuss a similar solution <ArrowRight size={17} className="btnIcon" aria-hidden="true" />
              </Link>
              <Link href="/solutions" className="btn btnOutline">
                All case studies
              </Link>
            </div>
          </div>

          <div className={styles.visual}>
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              priority
              sizes="(min-width: 960px) 46vw, 100vw"
              className={styles.image}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
