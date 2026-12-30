function FilterToolbar({
  search,
  onSearchChange,
  status,
  onStatusChange,
  category,
  onCategoryChange,
  categories,
  sortBy,
  onSortChange,
}) {
  return (
    <section className="panel toolbar" aria-label="Task filters">
      <input
        type="search"
        className="input"
        placeholder="Search tasks or notes..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <div className="toolbar-row">
        <div className="segmented" role="group" aria-label="Status filter">
          {["all", "active", "completed"].map((tab) => (
            <button
              key={tab}
              type="button"
              className={`seg-btn ${status === tab ? "active" : ""}`}
              onClick={() => onStatusChange(tab)}
            >
              {tab === "all" ? "All" : tab === "active" ? "Active" : "Completed"}
            </button>
          ))}
        </div>

        <div className="toolbar-selects">
          <select value={category} onChange={(e) => onCategoryChange(e.target.value)}>
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
            <option value="newest">Sort: Newest</option>
            <option value="priority">Sort: Priority</option>
            <option value="dueDate">Sort: Due Date</option>
          </select>
        </div>
      </div>
    </section>
  );
}

export default FilterToolbar;