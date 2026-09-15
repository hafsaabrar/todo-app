import React from 'react';

const TaskItem = ({ task, toggleComplete, deleteTask }) => {
  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content" onClick={() => toggleComplete(task.id)}>
        <span className="check-icon">{task.completed ? '✔' : '○'}</span>
        <span className="task-text">{task.text}</span>
      </div>
      <button className="delete-btn" onClick={() => deleteTask(task.id)}>
        Delete
      </button>
    </li>
  );
};

export default TaskItem;