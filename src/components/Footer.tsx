import styles from "./Footer.module.css";
import { contactLinks } from "../data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="contact" className={styles.footer}>
      <div className={`wrap ${styles.inner}`}>
        <div>
          <h2 className={styles.heading}>Let's work together</h2>
          <p className={styles.sub}>
            Open to freelance frontend projects — dashboards, design systems, or anything that
            needs a careful React/TypeScript build.
          </p>
          <div className={styles.links}>
            {contactLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto:") ? undefined : "noopener"}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className={styles.copyright}>© {year} Abhinav Singh</div>
      </div>
    </footer>
  );
}
