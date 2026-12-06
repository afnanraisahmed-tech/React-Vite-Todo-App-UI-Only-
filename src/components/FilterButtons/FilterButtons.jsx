import React from 'react';
import styles from './FilterButtons.module.css';

const filters = [
  { label: 'All', count: '4' },
  { label: 'Active', count: '3' },
  { label: 'Completed', count: '1' },
];

export default function FilterButtons() {
  return (
    <div className={styles.filters} role="group" aria-label="Filter tasks">
      {filters.map((filter, index) => (
        <button
          className={`${styles.filter} ${index === 0 ? styles.selected : ''}`}
          key={filter.label}
          type="button"
          aria-pressed={index === 0}
        >
          {filter.label}
          <span className={styles.count}>{filter.count}</span>
        </button>
      ))}
    </div>
  );
}
