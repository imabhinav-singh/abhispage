import styles from "./Hero.module.css";
import { StatsPanel } from "./StatsPanel";
import { Reveal } from "./Reveal";
import { heroCopy, contactLinks } from "../data/portfolio";

export function Hero() {
  const email = contactLinks.find((c) => c.href.startsWith("mailto:"));
  const github = contactLinks.find((c) => c.href.includes("github"));
  const linkedin = contactLinks.find((c) => c.href.includes("linkedin"));

  return (
    <section className={styles.hero}>
      <div>
        <span className={styles.eyebrow}>{heroCopy.eyebrow}</span>
        <h1 className={styles.heading}>
          {heroCopy.headline} <span className={styles.accent}>{heroCopy.headlineAccent}</span>
        </h1>
        <p className={styles.sub}>{heroCopy.sub}</p>
        <div className={styles.ctaRow}>
          {email && (
            <a className={`${styles.btn} ${styles.btnPrimary}`} href={email.href}>
              Email me
            </a>
          )}
          {github && (
            <a
              className={`${styles.btn} ${styles.btnGhost}`}
              href={github.href}
              target="_blank"
              rel="noopener"
            >
              GitHub
            </a>
          )}
          {linkedin && (
            <a
              className={`${styles.btn} ${styles.btnGhost}`}
              href={linkedin.href}
              target="_blank"
              rel="noopener"
            >
              LinkedIn
            </a>
          )}
        </div>
      </div>

      <Reveal>
        <StatsPanel />
      </Reveal>
    </section>
  );
}
