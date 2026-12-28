import Image from "next/image";
import { Info } from "lucide-react";
import styles from "./experience.module.css";

const areas = [
  "Enterprise technology",
  "Software and application environments",
  "Global technical support and service delivery",
  "IT Service Management",
  "Process improvement",
  "Technology operations and transformation"
];

export default function Experience() {
  return (
    <section
      id="experience"
      className={`section ${styles.section} darkSurface`}
      aria-labelledby="experience-title"
    >
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy} data-reveal>
          <p className="eyebrow eyebrowLight eyebrowLarge">Experience and expertise</p>
          <h2 id="experience-title" className={`sectionTitle ${styles.title}`}>
            Three decades of IT experience. A
            <span className={styles.accent}>{" "}practical focus.</span>
          </h2>
          <p className="sectionLead">
            The expertise behind PixeLift Solutions comes from approximately 30 years of hands-on
            professional IT work—inside enterprise technology teams, application environments and global
            service delivery organisations. That background shapes how we assess systems, manage change
            and keep technology dependable in live operations.
          </p>

          <ul className={styles.areas} aria-label="Areas of professional IT experience">
            {areas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>

          <p className={styles.note}>
            <Info size={16} aria-hidden="true" />
            <span>
              This is the professional experience of PixeLift Solutions&apos; lead consultant. It reflects
              individual career experience—not the operating history of PixeLift Solutions as an
              organisation.
            </span>
          </p>
        </div>

        <figure className={styles.figure} data-reveal>
          <div className={styles.frame}>
            <Image
              src="/images/about/experience.webp"
              alt="Rows of servers in an enterprise data centre corridor lit in cool blue light"
              fill
              sizes="(min-width: 980px) 46vw, 100vw"
              className={styles.image}
            />
            <div className={styles.plate}>
              <span className={styles.plateNumber}>≈ 30</span>
              <span className={styles.plateLabel}>years of professional IT experience</span>
            </div>
          </div>
          <figcaption className={styles.caption}>
            Enterprise environments, global service delivery and technology operations.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
