function Topbar({ remainingCount, onClearCompleted, hasCompleted }) {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Workspace</p>
        <h1 className="title">Todo Studio</h1>
        <p className="subtitle">
          {remainingCount} active {remainingCount === 1 ? "task" : "tasks"} remaining
        </p>
      </div>

      {hasCompleted && (
        <div className="topbar-actions">
          <button type="button" className="btn ghost" onClick={onClearCompleted}>
            Clear Completed
          </button>
        </div>
      )}
    </header>
  );
}

export default Topbar;