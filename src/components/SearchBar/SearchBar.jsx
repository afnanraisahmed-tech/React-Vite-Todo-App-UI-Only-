import React from 'react';
import styles from './SearchBar.module.css';

export default function SearchBar() {
  return (
    <label className={styles.search}>
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="8.8" cy="8.8" r="5.8" stroke="currentColor" strokeWidth="1.5" />
        <path d="m13.2 13.2 3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <input type="search" placeholder="Search your tasks..." aria-label="Search tasks" />
    </label>
  );
}
