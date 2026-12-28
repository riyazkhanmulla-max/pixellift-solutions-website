import styles from "./mission-vision.module.css";

type MissionVisionProps = {
  tone?: "light" | "dark";
};

const statements = [
  {
    label: "Our mission",
    statement:
      "To make advanced technology practical—turning AI and modern systems into everyday advantage for growing businesses and enterprise teams.",
    support:
      "That means automating the work nobody should be doing manually, connecting the systems that slow your business down, and leaving your people free to focus on customers, judgement and growth."
  },
  {
    label: "Our vision",
    statement:
      "A future where ambitious organisations of every size can compete on technology, not just budget.",
    support:
      "We are working towards a region where intelligent operations are the norm—and where businesses across India, the UAE and the Middle East have a partner they can rely on to get there."
  }
];

export default function MissionVision({ tone = "light" }: MissionVisionProps) {
  const dark = tone === "dark";

  return (
    <section
      id="mission-vision"
      className={`section ${styles.mission} ${dark ? `darkSurface ${styles.dark}` : styles.light}`}
      aria-labelledby="mission-vision-title"
    >
      <div className="container">
        <div className={styles.head} data-reveal>
          <p className={`eyebrow ${dark ? "eyebrowLight" : ""}`}>Mission &amp; vision</p>
          <h2 id="mission-vision-title" className={`sectionTitle ${styles.title}`}>
            Why PixeLift Solutions exists.
          </h2>
        </div>

        <div className={styles.statements}>
          {statements.map(({ label, statement, support }) => (
            <article key={label} className={styles.row} data-reveal>
              <h3 className={styles.label}>{label}</h3>
              <div>
                <p className={styles.statement}>{statement}</p>
                <p className={styles.support}>{support}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
