import styles from "./StatsPanel.module.css";
import { useCountUp } from "../hooks/useCountUp";
import type { Stat } from "../types";

export function StatTile({ target, suffix, label, decimals = 0 }: Stat) {
  const { ref, display } = useCountUp<HTMLDivElement>(target, decimals);
  return (
    <div className={styles.tile}>
      <div className={styles.num} ref={ref}>
        {display}
        {suffix && <span className={styles.unit}>{suffix}</span>}
      </div>
      <div className={styles.label}>{label}</div>
    </div>
  );
}
