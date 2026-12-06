import React from 'react';
import Header from '../../components/Header/Header.jsx';
import TodoForm from '../../components/TodoForm/TodoForm.jsx';
import SearchBar from '../../components/SearchBar/SearchBar.jsx';
import FilterButtons from '../../components/FilterButtons/FilterButtons.jsx';
import TodoCard from '../../components/TodoCard/TodoCard.jsx';
import Stats from '../../components/Stats/Stats.jsx';
import styles from './Home.module.css';

const todos = [
  {
    title: 'Send the draft to Omar',
    description: 'Add the updated numbers before it goes out.',
    due: 'Today',
    priority: 'High',
    tag: 'Work',
  },
  {
    title: 'Book my check-up',
    description: 'Call the clinic when they open.',
    due: 'Today',
    priority: 'Medium',
    tag: 'Personal',
  },
  {
    title: 'Pick up a few groceries',
    description: 'Coffee, tomatoes, and something for lunch.',
    due: 'Tomorrow',
    priority: 'Low',
    tag: 'Errands',
  },
  {
    title: 'Clear off my desk',
    description: 'Put the papers away before the week gets busy.',
    due: 'Done',
    priority: 'Low',
    tag: 'Home',
    completed: true,
  },
];

function NavigationIcon({ name }) {
  const paths = {
    overview: <><rect x="3" y="3" width="5" height="5" rx="1" /><rect x="12" y="3" width="5" height="5" rx="1" /><rect x="3" y="12" width="5" height="5" rx="1" /><rect x="12" y="12" width="5" height="5" rx="1" /></>,
    today: <><rect x="3" y="4.5" width="14" height="12" rx="2" /><path d="M6.5 2.5v4m7-4v4M3 8h14" /></>,
    upcoming: <><circle cx="10" cy="10" r="7" /><path d="M10 6v4l2.5 1.5" /></>,
    completed: <><circle cx="10" cy="10" r="7" /><path d="m6.5 10 2.2 2.2 4.8-4.8" /></>,
  };

  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {paths[name]}
      </g>
    </svg>
  );
}

const taskGroups = [
  { id: 'today-tasks', label: 'Today', due: 'Today' },
  { id: 'upcoming-tasks', label: 'Coming up', due: 'Tomorrow' },
  { id: 'completed-tasks', label: 'Completed', due: 'Done' },
];

export default function Home({ theme, onToggleTheme }) {
  const completedCount = todos.filter((todo) => todo.completed).length;
  const openCount = todos.length - completedCount;
  const todayCount = todos.filter((todo) => todo.due === 'Today').length;
  const taskGroupsWithTodos = taskGroups.map((group) => ({
    ...group,
    todos: todos.filter((todo) => todo.due === group.due),
  }));
  const dateLabel = new Intl.DateTimeFormat(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(new Date());

  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#main-content">Skip to content</a>
      <Header theme={theme} onToggleTheme={onToggleTheme} />
      <main className={styles.main} id="main-content" tabIndex="-1">
        <div className={styles.workspace}>
          <aside className={styles.sidePanel}>
            <div className={styles.navSection}>
              <p className={styles.navLabel}>WORKSPACE</p>
              <nav className={styles.navigation} aria-label="Task views">
                <a className={styles.navLink} href="#overview" aria-current="page">
                  <NavigationIcon name="overview" />
                  <span>Overview</span>
                </a>
                <a className={styles.navLink} href="#today-tasks">
                  <NavigationIcon name="today" />
                  <span>Today</span>
                  <span className={styles.navCount}>{todayCount}</span>
                </a>
                <a className={styles.navLink} href="#upcoming-tasks">
                  <NavigationIcon name="upcoming" />
                  <span>Coming up</span>
                  <span className={styles.navCount}>1</span>
                </a>
                <a className={styles.navLink} href="#completed-tasks">
                  <NavigationIcon name="completed" />
                  <span>Completed</span>
                  <span className={styles.navCount}>{completedCount}</span>
                </a>
              </nav>
            </div>

            <section className={styles.progressCard} aria-label="Daily progress">
              <div className={styles.progressHeading}>
                <span className={styles.progressIcon} aria-hidden="true">
                  <svg viewBox="0 0 20 20" fill="none">
                    <path d="M4 13.5 8 9.5l2.5 2.5L16 6.5M12 6.5h4v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>Today’s progress</span>
              </div>
              <div className={styles.progressNumber}>
                <strong>{completedCount}<span> / {todos.length}</span></strong>
                <span>done</span>
              </div>
              <div
                className={styles.progressTrack}
                role="progressbar"
                aria-label="Tasks completed today"
                aria-valuenow={Math.round((completedCount / todos.length) * 100)}
                aria-valuemin="0"
                aria-valuemax="100"
              >
                <span style={{ width: `${(completedCount / todos.length) * 100}%` }} />
              </div>
              <p>{openCount} {openCount === 1 ? 'task' : 'tasks'} left on your list.</p>
            </section>
          </aside>

          <div className={styles.dashboard} id="overview">
            <section className={styles.welcome}>
              <div>
                <p className={styles.eyebrow}>{dateLabel}</p>
                <h1>My day<span>.</span></h1>
                <p className={styles.subtitle}>A clear view of what’s next.</p>
              </div>
              <div className={styles.dateCard} aria-hidden="true">
                <span>{new Intl.DateTimeFormat(undefined, { weekday: 'short' }).format(new Date())}</span>
                <strong>{new Date().getDate()}</strong>
              </div>
            </section>

            <Stats
              openCount={openCount}
              todayCount={todayCount}
              completedCount={completedCount}
            />

            <div className={styles.contentGrid}>
              <section className={styles.tasks} aria-labelledby="tasks-heading">
                <div className={styles.tasksHeading}>
                  <div>
                    <h2 id="tasks-heading">Your tasks <span>{todos.length}</span></h2>
                    <p>Pick up where you left off.</p>
                  </div>
                  <span className={styles.taskDate}>{dateLabel}</span>
                </div>

                <div className={styles.toolbar}>
                  <SearchBar />
                  <FilterButtons />
                </div>

                <div className={styles.taskGroups}>
                  {taskGroupsWithTodos.map((group) => (
                    <section
                      className={styles.taskGroup}
                      id={group.id}
                      key={group.id}
                      aria-labelledby={`${group.id}-heading`}
                    >
                      <div className={styles.groupHeading}>
                        <h3 id={`${group.id}-heading`}>{group.label}</h3>
                        <span>{group.todos.length}</span>
                      </div>
                      <div className={styles.list}>
                        {group.todos.map((todo) => <TodoCard key={todo.title} todo={todo} />)}
                      </div>
                    </section>
                  ))}
                </div>
              </section>

              <aside className={styles.formAside}>
                <TodoForm />
                <div className={styles.asideNote}>
                  <span className={styles.noteIcon} aria-hidden="true">✦</span>
                  <p><strong>One thing at a time.</strong><br />Add the next task when you’re ready.</p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
