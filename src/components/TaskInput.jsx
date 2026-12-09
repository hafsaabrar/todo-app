import React, { useState } from 'react';

const TaskInput = ({ addTask }) => {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    addTask(text.trim(), priority, dueDate);
    setText('');
    setPriority('medium');
    setDueDate('');
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        type="text"
        className="task-input"
        placeholder="Add a task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div className="form-extras">
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="priority-select"
          aria-label="Task Priority"
        >
          <option value="low">Low Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="high">High Priority</option>
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="date-input"
          aria-label="Due Date"
        />
      </div>

      <button type="submit" className="add-btn">
        Add Task
      </button>
    </form>
  );
};

export default TaskInput;