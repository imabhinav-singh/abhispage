import styles from "./StatsPanel.module.css";
import { StatTile } from "./StatTile";
import { stats } from "../data/portfolio";

export function StatsPanel() {
  return (
    <div className={`panel ${styles.statPanel}`}>
      <div className={styles.head}>
        <span>impact.log</span>
        <span>live</span>
      </div>
      <div className={styles.grid}>
        {stats.map((s) => (
          <StatTile key={s.label} {...s} />
        ))}
      </div>
    </div>
  );
}
