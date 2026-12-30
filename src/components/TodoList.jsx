import { useState } from "react";

const PRIORITY_WEIGHT = { high: 3, medium: 2, low: 1 };

function TodoList({ todos, onToggle, onTogglePin, onEdit, onDelete }) {
  const [editingId, setEditingId] = useState(null);
  const [draftTitle, setDraftTitle] = useState("");
  const [draftNotes, setDraftNotes] = useState("");

  if (todos.length === 0) {
    return (
      <div className="panel empty-state">
        <h3>No tasks match this view</h3>
        <p>Add a new task above or switch filters to see your board.</p>
      </div>
    );
  }

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setDraftTitle(todo.title);
    setDraftNotes(todo.notes || "");
  };

  const saveEdit = (id) => {
    const trimmed = draftTitle.trim();
    if (!trimmed) return;
    onEdit(id, { title: trimmed, notes: draftNotes.trim() });
    setEditingId(null);
  };

  return (
    <ul className="todo-list">
      {todos.map((todo) => {
        const isEditing = editingId === todo.id;
        const weight = PRIORITY_WEIGHT[todo.priority] || 2;

        return (
          <li
            key={todo.id}
            className={`todo-card ${todo.pinned ? "is-pinned" : ""} ${
              todo.completed ? "is-done" : ""
            }`}
          >
            <div className="todo-left">
              <input
                type="checkbox"
                className="todo-checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
                aria-label={`Mark "${todo.title}" as completed`}
              />

              {isEditing ? (
                <div className="edit-box">
                  <input
                    type="text"
                    className="input"
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                  />
                  <textarea
                    className="input notes-input"
                    rows={2}
                    value={draftNotes}
                    onChange={(e) => setDraftNotes(e.target.value)}
                  />
                  <div className="edit-actions">
                    <button
                      type="button"
                      className="btn primary sm"
                      onClick={() => saveEdit(todo.id)}
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      className="btn ghost sm"
                      onClick={() => setEditingId(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="todo-content">
                  <div className="todo-title-row">
                    <h3 className="todo-title">{todo.title}</h3>
                    <span className={`badge priority-${todo.priority}`}>
                      {todo.priority}
                    </span>
                    <span className="badge">{todo.category}</span>
                    {todo.pinned && <span className="badge">Pinned</span>}
                  </div>

                  {todo.notes && <p className="todo-notes">{todo.notes}</p>}

                  <div className="todo-meta">
                    {todo.dueDate && <span>Due: {todo.dueDate}</span>}
                    <span>Weight: {weight}</span>
                  </div>
                </div>
              )}
            </div>

            {!isEditing && (
              <div className="todo-actions">
                <button
                  type="button"
                  className="btn ghost sm"
                  onClick={() => onTogglePin(todo.id)}
                >
                  {todo.pinned ? "Unpin" : "Pin"}
                </button>
                <button
                  type="button"
                  className="btn ghost sm"
                  onClick={() => startEdit(todo)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn danger sm"
                  onClick={() => onDelete(todo.id)}
                >
                  Delete
                </button>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default TodoList;