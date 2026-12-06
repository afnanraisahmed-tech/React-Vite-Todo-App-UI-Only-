import React from 'react';
import styles from './Stats.module.css';

const icons = {
  open: <path d="M5 5h10M5 10h7m-7 5h5" />,
  today: <><rect x="3" y="4.5" width="14" height="12" rx="2" /><path d="M6.5 2.5v4m7-4v4M3 8h14" /></>,
  done: <><circle cx="10" cy="10" r="7" /><path d="m6.5 10 2.2 2.2 4.8-4.8" /></>,
};

export default function Stats({ openCount, todayCount, completedCount }) {
  const stats = [
    { key: 'open', label: 'Still to do', value: openCount, detail: 'on your list' },
    { key: 'today', label: 'Due today', value: todayCount, detail: 'need your attention' },
    { key: 'done', label: 'Completed', value: completedCount, detail: 'nice work' },
  ];

  return (
    <section className={styles.stats} aria-label="Task summary">
      {stats.map((stat) => (
        <article className={`${styles.stat} ${styles[stat.key]}`} key={stat.key}>
          <span className={styles.icon} aria-hidden="true">
            <svg viewBox="0 0 20 20" fill="none">
              <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                {icons[stat.key]}
              </g>
            </svg>
          </span>
          <div className={styles.statCopy}>
            <span className={styles.label}>{stat.label}</span>
            <div className={styles.valueRow}>
              <strong>{stat.value}</strong>
              <span>{stat.detail}</span>
            </div>
          </div>
          <span className={styles.arrow} aria-hidden="true">↗</span>
        </article>
      ))}
    </section>
  );
}
