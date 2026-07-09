import styles from "./Projects.module.css";
import { Reveal } from "./Reveal";
import { projects } from "../data/portfolio";

export function Projects() {
  return (
    <section id="projects">
      <div className="section-head">
        <span className="section-tag">02</span>
        <h2>Projects</h2>
      </div>
      <div className={styles.grid}>
        {projects.map((project) => (
          <Reveal key={project.title} className={`panel ${styles.card}`}>
            <div className={styles.top}>
              <div className={styles.title}>{project.title}</div>
              <span
                className={`${styles.kind} ${
                  project.kind === "work" ? styles.kindWork : styles.kindPersonal
                }`}
              >
                {project.kindLabel}
              </span>
            </div>
            <p className={styles.desc}>{project.description}</p>
            <div className={styles.tags}>
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            {project.link ? (
              <a className={styles.link} href={project.link} target="_blank" rel="noopener">
                {project.linkLabel}
              </a>
            ) : (
              <span className={`${styles.link} ${styles.linkDisabled}`}>
                Private codebase — built in production
              </span>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
