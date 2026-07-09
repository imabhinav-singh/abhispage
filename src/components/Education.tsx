import styles from "./Education.module.css";
import { Reveal } from "./Reveal";
import { education } from "../data/portfolio";

export function Education() {
  return (
    <section id="education">
      <div className="section-head">
        <span className="section-tag">04</span>
        <h2>Education</h2>
      </div>
      <Reveal className={`panel ${styles.panel}`}>
        <div>
          <div className={styles.school}>{education.school}</div>
          <div className={styles.degree}>{education.degree}</div>
        </div>
        <div className={styles.cpi}>
          <span className={styles.num}>{education.cpi}</span>CPI
        </div>
      </Reveal>
    </section>
  );
}
