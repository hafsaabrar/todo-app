function Navbar({
  theme,
  onToggleTheme,
  activeView,
  onChangeView,
  onFocusComposer,
  onResetStorage,
}) {
  return (
    <nav className="navbar" aria-label="Primary navigation">
      <div className="navbar-inner">
        <div className="nav-brand">
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-name">Todo Studio</span>
        </div>

        <div className="nav-links" role="tablist" aria-label="Workspace views">
          <button
            type="button"
            role="tab"
            aria-selected={activeView === "board"}
            className={`nav-link ${activeView === "board" ? "active" : ""}`}
            onClick={() => onChangeView("board")}
          >
            Board
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeView === "focus"}
            className={`nav-link ${activeView === "focus" ? "active" : ""}`}
            onClick={() => onChangeView("focus")}
          >
            Pinned Focus
          </button>
          <button type="button" className="nav-link" onClick={onFocusComposer}>
            + New Task
          </button>
        </div>

        <div className="nav-actions">
          <button type="button" className="btn ghost sm" onClick={onResetStorage}>
            Reset Data
          </button>
          <button type="button" className="btn secondary sm" onClick={onToggleTheme}>
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;