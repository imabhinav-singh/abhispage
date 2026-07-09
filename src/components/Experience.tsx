import styles from "./Experience.module.css";
import { Reveal } from "./Reveal";
import { jobs } from "../data/portfolio";

export function Experience() {
  return (
    <section id="experience">
      <div className="section-head">
        <span className="section-tag">01</span>
        <h2>Experience</h2>
      </div>
      <div className={styles.timeline}>
        {jobs.map((job) => (
          <Reveal key={`${job.company}-${job.title}`} className={styles.job}>
            <div className={styles.jobHead}>
              <div className={styles.jobTitle}>
                {job.title} <span>· {job.company}</span>
              </div>
              <div className={styles.jobDate}>{job.dateRange}</div>
            </div>
            <ul className={styles.bullets}>
              {job.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
