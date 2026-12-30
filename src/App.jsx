import { useEffect } from "react";
import TodosPage from "./pages/TodosPage";
import { useLocalStorage } from "./hooks/useLocalStorage";

function App() {
  const [theme, setTheme] = useLocalStorage("todo-studio-theme", "light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return <TodosPage theme={theme} onToggleTheme={handleToggleTheme} />;
}

export default App;