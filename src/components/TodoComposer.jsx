import { useState } from "react";

function TodoComposer({ onAddTodo }) {
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [category, setCategory] = useState("Work");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [pinned, setPinned] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    onAddTodo({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: trimmed,
      notes: notes.trim(),
      category,
      priority: priority.toLowerCase(),
      dueDate,
      pinned,
      completed: false,
      createdAt: new Date().toISOString(),
    });

    setTitle("");
    setNotes("");
    setDueDate("");
    setPinned(false);
  };

  return (
    <form className="panel composer" onSubmit={handleSubmit}>
      <div className="composer-main">
        <input
          type="text"
          className="input title-input"
          placeholder="Add a new task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit" className="btn primary">
          + Add Task
        </button>
      </div>

      <textarea
        className="input notes-input"
        rows={2}
        placeholder="Optional context, checklist, or next step..."
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />

      <div className="composer-meta">
        <label className="field">
          <span>Category</span>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="Work">Work</option>
            <option value="Study">Study</option>
            <option value="Finance">Finance</option>
            <option value="Personal">Personal</option>
          </select>
        </label>

        <label className="field">
          <span>Priority</span>
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </label>

        <label className="field">
          <span>Due Date</span>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </label>

        <label className="check-field">
          <input
            type="checkbox"
            checked={pinned}
            onChange={(e) => setPinned(e.target.checked)}
          />
          <span>Pin task</span>
        </label>
      </div>
    </form>
  );
}

export default TodoComposer;