import React, { useState } from 'react';

const TaskItem = ({ task, toggleComplete, editTask, deleteTask }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draftText, setDraftText] = useState(task.text);
  const [draftPriority, setDraftPriority] = useState(task.priority || 'medium');

  const handleSave = () => {
    if (!draftText.trim()) return;
    editTask(task.id, draftText.trim(), draftPriority);
    setIsEditing(false);
  };

  const priorityLabel = task.priority || 'medium';

  return (
    <li
      className={`task-item ${task.completed ? 'completed' : ''} prio-${priorityLabel}`}
    >
      {isEditing ? (
        <div className="edit-task-row">
          <input
            type="text"
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
            className="edit-task-input"
          />
          <select
            value={draftPriority}
            onChange={(e) => setDraftPriority(e.target.value)}
            className="edit-prio-select"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <button type="button" onClick={handleSave} className="save-task-btn">
            Save
          </button>
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="cancel-task-btn"
          >
            Cancel
          </button>
        </div>
      ) : (
        <>
          <div className="task-content" onClick={() => toggleComplete(task.id)}>
            <span className="check-icon">{task.completed ? '✔' : '○'}</span>
            <div className="task-info">
              <span className="task-text">{task.text}</span>
              <div className="task-meta">
                <span className={`prio-tag ${priorityLabel}`}>{priorityLabel}</span>
                {task.dueDate && (
                  <span className="due-text">Due: {task.dueDate}</span>
                )}
              </div>
            </div>
          </div>

          <div className="task-actions">
            <button
              type="button"
              className="edit-btn"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
            <button
              type="button"
              className="delete-btn"
              onClick={() => deleteTask(task.id)}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  );
};

export default TaskItem;