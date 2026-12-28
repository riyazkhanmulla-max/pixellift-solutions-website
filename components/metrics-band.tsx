import styles from "./metrics-band.module.css";

const metrics = [
  { value: "250", unit: "+", label: "Enterprise implementations delivered" },
  { value: "99.9", unit: "%", label: "Managed infrastructure uptime" },
  { value: "30", unit: "yrs", label: "Average consultant experience" }
];

export default function MetricsBand() {
  return (
    <section className={`${styles.band} darkSurface`} aria-labelledby="metrics-band-title">
      <div className={`container ${styles.inner}`}>
        <h2 id="metrics-band-title" className="srOnly">
          PixeLift Solutions in numbers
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
