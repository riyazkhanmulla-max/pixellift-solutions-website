import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Clock3 } from "lucide-react";
import ProjectMockup from "@/components/project-mockup";
import { getProjectNeighbours, type CapabilityState, type Project, type ProjectStatus } from "@/lib/projects";
import styles from "./project-case-study.module.css";

const statusClass: Record<ProjectStatus, string> = {
  "Product Showcase": styles.statusProduct,
  "In Development": styles.statusDev,
  "Solution Concept": styles.statusConcept
};

const stateLabel: Record<CapabilityState, string> = {
  current: "Current",
  planned: "Planned",
  proposed: "Proposed"
};

const stateClass: Record<CapabilityState, string> = {
  current: styles.stateCurrent,
  planned: styles.statePlanned,
  proposed: styles.stateProposed
};

export default function ProjectCaseStudy({ project }: { project: Project }) {
  const { previous, next } = getProjectNeighbours(project.slug);
  const hasTech = Boolean(project.technology?.length);

  return (
    <>
      <section className={styles.overview} aria-labelledby="overview-heading">
        <div className="container">
          <div className={styles.overviewGrid}>
            <div data-reveal>
              <p className="eyebrow">Project overview</p>
              <h2 id="overview-heading" className={`sectionTitle ${styles.heading}`}>
                {project.overview.heading}
              </h2>
              {project.overview.paragraphs.map((paragraph) => (
                <p key={paragraph} className={styles.paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>

            <aside className={styles.facts} aria-label="Project summary" data-reveal>
              <h3 className={styles.factsTitle}>At a glance</h3>
              <dl>
                <div>
                  <dt>Project</dt>
                  <dd>
                    {project.number} — {project.shortTitle}
                  </dd>
                </div>
                <div>
                  <dt>Category</dt>
                  <dd>{project.category}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>
                    <span className={`${styles.status} ${statusClass[project.status]}`}>{project.status}</span>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>

          <div className={styles.context} data-reveal>
            <p className={`eyebrow ${styles.contextLabel}`}>Business context</p>
            <div>
              <h3 className={styles.contextHeading}>{project.businessContext.heading}</h3>
              {project.businessContext.paragraphs.map((paragraph) => (
                <p key={paragraph} className={styles.paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.challenges}`} aria-labelledby="challenges-heading">
        <div className="container">
          <div className={styles.sectionHead} data-reveal>
            <div>
              <p className="eyebrow">Challenges</p>
              <h2 id="challenges-heading" className="sectionTitle">
                The problems this solution is designed to address.
              </h2>
            </div>
            <p className="sectionLead">
              These are the day-to-day frictions that shape the product—each one a place where time,
              visibility or customer experience is lost.
            </p>
          </div>

          <ul className={styles.challengeGrid}>
            {project.challenges.map((challenge) => (
              <li key={challenge.title} className={styles.challengeItem} data-reveal>
                <h3>{challenge.title}</h3>
                <p>{challenge.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`section ${styles.approach}`} aria-labelledby="solution-approach-heading">
        <div className="container">
          <div className={styles.sectionHead} data-reveal>
            <div>
              <p className="eyebrow">Solution approach</p>
              <h2 id="solution-approach-heading" className="sectionTitle">
                How the solution is shaped.
              </h2>
            </div>
            <p className="sectionLead">
              A clear set of design decisions that connect the business problem to the product experience.
            </p>
          </div>

          <ol className={styles.steps}>
            {project.approach.map((step, index) => (
              <li key={step.title} className={styles.step} data-reveal>
                <span className={styles.stepNumber} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className={`section ${styles.capabilities} darkSurface`}
        aria-labelledby="capabilities-heading"
      >
        <div className="container">
          <div className={styles.sectionHead} data-reveal>
            <div>
              <p className="eyebrow eyebrowLight">Features &amp; capabilities</p>
              <h2 id="capabilities-heading" className="sectionTitle">
                What is included today—and what comes next.
              </h2>
            </div>
            <p className="sectionLead leadLight">
              We draw a clear line between capabilities that exist now and enhancements that are planned,
              in development or proposed.
            </p>
          </div>

          <div
            className={`${styles.capabilityGrid} ${
              project.capabilities.length === 1 ? styles.capabilityGridSingle : ""
            }`}
          >
            {project.capabilities.map((group) => (
              <article key={group.label} className={styles.capabilityGroup} data-reveal>
                <div className={styles.capabilityHead}>
                  <h3>{group.label}</h3>
                  <span className={`${styles.stateBadge} ${stateClass[group.state]}`}>
                    {stateLabel[group.state]}
                  </span>
                </div>
                {group.note && <p className={styles.capabilityNote}>{group.note}</p>}
                <ul className={styles.capabilityItems}>
                  {group.items.map((item) => (
                    <li key={item}>
                      {group.state === "current" ? (
                        <Check size={16} strokeWidth={2.4} aria-hidden="true" />
                      ) : (
                        <Clock3 size={16} strokeWidth={2} aria-hidden="true" />
                      )}
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.mockup}`} aria-labelledby="product-visuals-heading">
        <div className="container">
          <div className={styles.sectionHead} data-reveal>
            <div>
              <p className="eyebrow">Product visuals</p>
              <h2 id="product-visuals-heading" className="sectionTitle">
                A closer look at the experience.
              </h2>
            </div>
            <p className="sectionLead">
              Representative product mockups that illustrate the direction of the interface. These are
              design mockups, not customer screenshots.
            </p>
          </div>

          <div className={styles.mockupFrame} data-reveal>
            <ProjectMockup
              variant={project.mockup}
              caption={project.mockupCaption}
              label={`Illustrative interface mockup for ${project.title}`}
            />
          </div>
        </div>
      </section>

      <section className={`section ${styles.technology}`} aria-labelledby="technology-heading">
        <div className="container">
          <div className={styles.sectionHead} data-reveal>
            <div>
              <p className="eyebrow">Technology</p>
              <h2 id="technology-heading" className="sectionTitle">
                {hasTech ? "Technology & architecture." : "Technology approach."}
              </h2>
            </div>
            <p className="sectionLead">
              {hasTech
                ? "The verified stack behind the solution, and the role each component plays."
                : "We only publish technology details that have been confirmed. Where the stack is not yet verified, we say so."}
            </p>
          </div>

          {hasTech ? (
            <ul className={styles.techGrid}>
              {project.technology!.map((item) => (
                <li key={item.name} data-reveal>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </li>
              ))}
            </ul>
          ) : null}

          {project.technologyNote && (
            <p className={hasTech ? styles.techNote : `${styles.techNote} ${styles.techNoteStandalone}`}>
              {project.technologyNote}
            </p>
          )}
        </div>
      </section>

      <section className={`section ${styles.value}`} aria-labelledby="value-heading">
        <div className="container">
          <div className={styles.sectionHead} data-reveal>
            <div>
              <p className="eyebrow">Business value</p>
              <h2 id="value-heading" className="sectionTitle">
                Where the solution makes a difference.
              </h2>
            </div>
            <p className="sectionLead">
              The practical benefits the solution is designed to deliver—described without claims about
              customers or results.
            </p>
          </div>

          <ul className={styles.valueGrid}>
            {project.value.map((item) => (
              <li key={item.title} data-reveal>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>

          <div className={styles.future} data-reveal>
            <div className={styles.futureIntro}>
              <p className={styles.futureLabel}>Future opportunities</p>
              <h3>Where the solution can go next</h3>
              <p>Proposed future enhancements—not committed features or deliverables.</p>
            </div>
            <ul className={styles.futureList}>
              {project.future.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <nav className={styles.more} aria-label="More case studies">
        <div className={`container ${styles.moreInner}`}>
          {previous ? (
            <Link href={`/solutions/${previous.slug}`} className={`${styles.moreLink} ${styles.morePrev}`}>
              <span className={styles.moreDirection}>
                <ArrowLeft size={15} aria-hidden="true" /> Previous case study
              </span>
              <strong>{previous.title}</strong>
            </Link>
          ) : (
            <Link href="/solutions" className={`${styles.moreLink} ${styles.morePrev}`}>
              <span className={styles.moreDirection}>
                <ArrowLeft size={15} aria-hidden="true" /> Back to
              </span>
              <strong>All case studies</strong>
            </Link>
          )}

          {next ? (
            <Link href={`/solutions/${next.slug}`} className={`${styles.moreLink} ${styles.moreNext}`}>
              <span className={styles.moreDirection}>
                Next case study <ArrowRight size={15} aria-hidden="true" />
              </span>
              <strong>{next.title}</strong>
            </Link>
          ) : (
            <Link href="/contact" className={`${styles.moreLink} ${styles.moreNext}`}>
              <span className={styles.moreDirection}>
                Discuss your project <ArrowUpRight size={15} aria-hidden="true" />
              </span>
              <strong>Talk to PixeLift Solutions</strong>
            </Link>
          )}
        </div>
      </nav>
    </>
  );
}
