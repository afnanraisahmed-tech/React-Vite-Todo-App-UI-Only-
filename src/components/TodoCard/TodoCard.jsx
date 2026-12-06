import React from 'react';
import styles from './TodoCard.module.css';

function ActionIcon({ type }) {
  if (type === 'edit') {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="m12.2 4.2 3.6 3.6M4 16l3.2-.7L16 6.5a1.5 1.5 0 0 0-2.1-2.1l-8.8 8.8L4 16Z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4.5 6h11m-9.5 0 .6 10h5.8L13 6M8 6V4.5h4V6m-3 3v4m2-4v4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function TodoCard({ todo }) {
  return (
    <article className={`${styles.card} ${todo.completed ? styles.completed : ''}`}>
      <button
        className={`${styles.check} ${todo.completed ? styles.checked : ''}`}
        type="button"
        aria-label={todo.completed ? `Mark ${todo.title} active` : `Complete ${todo.title}`}
      >
        {todo.completed && (
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="m3.5 8.2 2.8 2.7 6.2-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>
      <div className={styles.content}>
        <div className={styles.titleRow}>
          <h3>{todo.title}</h3>
          <span className={`${styles.priority} ${styles[todo.priority.toLowerCase()]}`}>
            <span className={styles.priorityDot} />
            {todo.priority}
          </span>
        </div>
        <p>{todo.description}</p>
        <div className={styles.meta}>
          <span className={styles.due}>
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <rect x="2.5" y="3.5" width="11" height="10" rx="2" stroke="currentColor" strokeWidth="1.2" />
              <path d="M5.5 2.5v2m5-2v2m-8 2.5h11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
            {todo.due}
          </span>
          {todo.tag && <span className={styles.tag}>{todo.tag}</span>}
        </div>
      </div>
      <div className={styles.actions}>
        <button type="button" aria-label={`Edit ${todo.title}`}><ActionIcon type="edit" /></button>
        <button type="button" aria-label={`Delete ${todo.title}`}><ActionIcon type="delete" /></button>
      </div>
    </article>
  );
}
