import React, { useEffect, useState } from 'react';
import Home from './pages/Home/Home.jsx';
import styles from './main.module.css';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('todo-theme') === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      .setAttribute('content', theme === 'dark' ? '#101116' : '#f5f6fa');
  }, [theme]);

  function toggleTheme() {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('todo-theme', nextTheme);
    setTheme(nextTheme);
  }

  return (
    <div className={styles.app} data-theme={theme}>
      <Home theme={theme} onToggleTheme={toggleTheme} />
    </div>
  );
}
