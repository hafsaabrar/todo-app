import { useMemo, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Topbar from "../components/Topbar";
import StatsStrip from "../components/StatsStrip";
import TodoComposer from "../components/TodoComposer";
import FilterToolbar from "../components/FilterToolbar";
import TodoList from "../components/TodoList";
import { useLocalStorage } from "../hooks/useLocalStorage";

const PRIORITY_RANK = { high: 3, medium: 2, low: 1 };

function TodosPage({ theme, onToggleTheme }) {
  const [todos, setTodos] = useLocalStorage("todo-studio-items-v2", []);
  const [activeView, setActiveView] = useState("board");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const composerRef = useRef(null);

  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((t) => t.completed).length;
    const pinned = todos.filter((t) => t.pinned).length;
    return { total, active: total - completed, completed, pinned };
  }, [todos]);

  const categories = useMemo(() => {
    const set = new Set(todos.map((t) => t.category).filter(Boolean));
    return Array.from(set);
  }, [todos]);

  const visibleTodos = useMemo(() => {
    const q = search.trim().toLowerCase();

    const filtered = todos.filter((todo) => {
      if (activeView === "focus" && !todo.pinned) return false;
      if (status === "active" && todo.completed) return false;
      if (status === "completed" && !todo.completed) return false;
      if (category !== "all" && todo.category !== category) return false;
      if (!q) return true;
      return (
        todo.title.toLowerCase().includes(q) ||
        (todo.notes || "").toLowerCase().includes(q) ||
        todo.category.toLowerCase().includes(q)
      );
    });

    return [...filtered].sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;

      if (sortBy === "priority") {
        return (PRIORITY_RANK[b.priority] || 0) - (PRIORITY_RANK[a.priority] || 0);
      }
      if (sortBy === "dueDate") {
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      }
      return b.createdAt.localeCompare(a.createdAt);
    });
  }, [todos, activeView, search, status, category, sortBy]);

  const handleChangeView = (view) => {
    setActiveView(view);
    if (view === "focus") {
      setStatus("all");
      setCategory("all");
    }
  };

  const handleFocusComposer = () => {
    setActiveView("board");
    requestAnimationFrame(() => {
      composerRef.current?.querySelector("input")?.focus();
      composerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  };

  const handleResetStorage = () => {
    setTodos([]);
    setSearch("");
    setStatus("all");
    setCategory("all");
    setActiveView("board");
  };

  const handleAddTodo = (newTodo) => {
    setTodos((prev) => [newTodo, ...prev]);
  };

  const handleToggle = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleTogglePin = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, pinned: !t.pinned } : t))
    );
  };

  const handleEdit = (id, patch) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...patch } : t))
    );
  };

  const handleDelete = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const handleClearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  };

  return (
    <div className="app-shell">
      <Navbar
        theme={theme}
        onToggleTheme={onToggleTheme}
        activeView={activeView}
        onChangeView={handleChangeView}
        onFocusComposer={handleFocusComposer}
        onResetStorage={handleResetStorage}
      />

      <div className="page-shell">
        <Topbar
          remainingCount={stats.active}
          hasCompleted={stats.completed > 0}
          onClearCompleted={handleClearCompleted}
        />

        <StatsStrip stats={stats} />

        <main className="workspace-stack">
          <div ref={composerRef}>
            <TodoComposer onAddTodo={handleAddTodo} />
          </div>

          <FilterToolbar
            search={search}
            onSearchChange={setSearch}
            status={status}
            onStatusChange={setStatus}
            category={category}
            onCategoryChange={setCategory}
            categories={categories}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />

          {activeView === "focus" && (
            <div className="focus-strip" role="status">
              <span className="focus-strip-text">
                Pinned Focus · {visibleTodos.length}{" "}
                {visibleTodos.length === 1 ? "task" : "tasks"}
              </span>
              <button
                type="button"
                className="link-reset"
                onClick={() => handleChangeView("board")}
              >
                View all
              </button>
            </div>
          )}

          <TodoList
            todos={visibleTodos}
            onToggle={handleToggle}
            onTogglePin={handleTogglePin}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </main>
      </div>

      <Footer
        totalCount={stats.total}
        completedCount={stats.completed}
        onChangeView={handleChangeView}
      />
    </div>
  );
}

export default TodosPage;