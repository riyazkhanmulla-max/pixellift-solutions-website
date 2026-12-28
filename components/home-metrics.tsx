import styles from "./home-metrics.module.css";

const metrics = [
  { value: "250", unit: "+", label: "Enterprise implementations delivered" },
  { value: "99.9", unit: "%", label: "Managed infrastructure uptime" },
  { value: "30", unit: "yrs", label: "Average consultant experience" }
];

export default function HomeMetrics() {
  return (
    <section className={`${styles.band} darkSurface`} aria-labelledby="home-metrics-title">
      <div className={`container ${styles.inner}`}>
        <h2 id="home-metrics-title" className="srOnly">
          PixeLift Solutions at a glance
        </h2>
        <dl className={styles.list}>
          {metrics.map(({ value, unit, label }) => (
            <div key={label} className={styles.item} data-reveal>
              <dt className={styles.label}>{label}</dt>
              <dd className={styles.value}>
                {value}
                <span className={styles.unit}>{unit}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
