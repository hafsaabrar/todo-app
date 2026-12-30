function StatsStrip({ stats }) {
  return (
    <section className="stats-grid" aria-label="Task statistics">
      <div className="stat-card">
        <span className="stat-value">{stats.total}</span>
        <span className="stat-label">Total Tasks</span>
      </div>
      <div className="stat-card">
        <span className="stat-value">{stats.active}</span>
        <span className="stat-label">Active</span>
      </div>
      <div className="stat-card">
        <span className="stat-value">{stats.completed}</span>
        <span className="stat-label">Completed</span>
      </div>
      <div className="stat-card">
        <span className="stat-value">{stats.pinned}</span>
        <span className="stat-label">Pinned</span>
      </div>
    </section>
  );
}

export default StatsStrip;