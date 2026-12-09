import React from 'react';
import TaskItem from './TaskItem';

const TaskList = ({
  tasks,
  filter,
  setFilter,
  search,
  setSearch,
  toggleComplete,
  editTask,
  deleteTask,
  clearCompleted,
}) => {
  const filteredTasks = tasks.filter((task) => {
    const matchesStatus =
      filter === 'completed'
        ? task.completed
        : filter === 'pending'
        ? !task.completed
        : true;

    const matchesQuery = task.text
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    return matchesStatus && matchesQuery;
  });

  const hasCompleted = tasks.some((t) => t.completed);

  return (
    <div>
      <input
        type="text"
        className="search-box"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="filter-row">
        <div className="filter-container">
          <button
            type="button"
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            type="button"
            className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
            onClick={() => setFilter('pending')}
          >
            Pending
          </button>
          <button
            type="button"
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>

        {hasCompleted && (
          <button
            type="button"
            onClick={clearCompleted}
            className="clear-btn"
          >
            Clear Done
          </button>
        )}
      </div>

      <ul className="task-list">
        {filteredTasks.length === 0 ? (
          <p className="empty-msg">No tasks match here.</p>
        ) : (
          filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              toggleComplete={toggleComplete}
              editTask={editTask}
              deleteTask={deleteTask}
            />
          ))
        )}
      </ul>
    </div>
  );
};

export default TaskList;