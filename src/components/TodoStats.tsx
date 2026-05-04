import styles from './TodoStats.module.css';

type TodoStatsProps = {
  activeCount: number;
  completedCount: number;
  total: number;
};

export default function TodoStats({ activeCount, completedCount, total }: TodoStatsProps) {
  const percent = total > 0 ? Math.round((completedCount / total) * 100) : 0;

  return (
    <div className={styles.stats}>
      <div className={styles.counts}>
        <span className={styles.stat}>
          <span className={styles.statNum}>{activeCount}</span>
          <span className={styles.statLabel}>remaining</span>
        </span>
        <div className={styles.progressWrap}>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${percent}%` }} />
          </div>
          <span className={styles.percent}>{percent}%</span>
        </div>
        <span className={styles.stat}>
          <span className={styles.statNum}>{completedCount}</span>
          <span className={styles.statLabel}>done</span>
        </span>
      </div>
    </div>
  );
}
