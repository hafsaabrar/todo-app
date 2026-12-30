function Footer({ totalCount, completedCount, onChangeView }) {
  return (
    <footer className="site-footer">
      <div className="footer-left">
        <strong>Todo Studio</strong>
        <span>•</span>
        <span>
          {completedCount}/{totalCount} completed
        </span>
        <span>•</span>
        <span>Local storage sync active</span>
      </div>

      <div className="footer-links">
        <button type="button" className="footer-btn" onClick={() => onChangeView("board")}>
          All Tasks
        </button>
        <button type="button" className="footer-btn" onClick={() => onChangeView("focus")}>
          Pinned
        </button>
      </div>
    </footer>
  );
}

export default Footer;