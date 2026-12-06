import React from 'react';
import styles from './TodoForm.module.css';

export default function TodoForm() {
  return (
    <section className={styles.formCard} aria-labelledby="form-title">
      <div className={styles.formHeading}>
        <div>
          <h2 id="form-title">Add a task</h2>
          <p>Put it on the list while it’s on your mind.</p>
        </div>
      </div>
      <form className={styles.form}>
        <label className={styles.field}>
          <span>What needs doing?</span>
          <input type="text" placeholder="Write a task" />
        </label>
        <label className={styles.field}>
          <span>Details <small>OPTIONAL</small></span>
          <textarea placeholder="Add a note" rows="3" />
        </label>
        <div className={styles.formBottom}>
          <label className={`${styles.field} ${styles.priorityField}`}>
            <span>Priority</span>
            <select defaultValue="Medium">
              <option>Medium</option>
              <option>Low</option>
              <option>High</option>
            </select>
          </label>
          <button type="button" className={styles.addButton}>
            <span aria-hidden="true">+</span>
            Add task
          </button>
        </div>
      </form>
    </section>
  );
}
