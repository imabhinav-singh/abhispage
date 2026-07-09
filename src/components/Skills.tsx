import styles from "./Skills.module.css";
import { Reveal } from "./Reveal";
import { skillGroups } from "../data/portfolio";

export function Skills() {
  return (
    <section id="skills">
      <div className="section-head">
        <span className="section-tag">03</span>
        <h2>Skills</h2>
      </div>
      <div className={styles.grid}>
        {skillGroups.map((group) => (
          <Reveal key={group.heading} className={`panel ${styles.panel}`}>
            <h3>{group.heading}</h3>
            <div className={styles.chips}>
              {group.skills.map((skill) => (
                <span key={skill} className={styles.chip}>
                  {skill}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
