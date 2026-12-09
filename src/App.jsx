import React, { useState, useEffect } from 'react';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('todo-tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('todo-dark-mode');
    return savedTheme ? JSON.parse(savedTheme) : false;
  });

  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    localStorage.setItem('todo-tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('todo-dark-mode', JSON.stringify(darkMode));
  }, [darkMode]);

  const addTask = (text, priority = 'medium', dueDate = '') => {
    const newTask = {
      id: Date.now(),
      text,
      priority,
      dueDate,
      completed: false,
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const toggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const editTask = (id, updatedText, updatedPriority) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, text: updatedText, priority: updatedPriority }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.completed));
  };

  const pendingCount = tasks.filter((t) => !t.completed).length;

  return (
    <div className={`todo-screen ${darkMode ? 'dark' : ''}`}>
      <div className="app-container">
        <div className="app-header">
          <div className="title-group">
            <h2 className="app-title">Task Manager</h2>
            <span className="pending-badge">{pendingCount} left</span>
          </div>

          <button
            type="button"
            className="theme-toggle-btn"
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label="Toggle Dark Mode"
          >
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>

        <TaskInput addTask={addTask} />

        <TaskList
          tasks={tasks}
          filter={filter}
          setFilter={setFilter}
          search={search}
          setSearch={setSearch}
          toggleComplete={toggleComplete}
          editTask={editTask}
          deleteTask={deleteTask}
          clearCompleted={clearCompleted}
        />
      </div>
    </div>
  );
}

export default App;