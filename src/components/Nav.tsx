import styles from "./Nav.module.css";
import { name } from "../data/portfolio";

const SECTIONS = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className={styles.nav}>
      <div className={styles.inner}>
        <div className={styles.name}>{name}</div>
        <ul className={styles.links}>
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`}>{s.label}</a>
            </li>
          ))}
        </ul>
        <div className={styles.status}>
          <span className={styles.statusDot} aria-hidden="true" />
          Available for freelance
        </div>
      </div>
    </header>
  );
}
