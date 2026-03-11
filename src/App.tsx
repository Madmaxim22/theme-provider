import { useState, useCallback } from "react";
import "./App.css";
import type { ThemeType } from "./types";
import ThemedButton from "./components/ThemedButton";
import withTheme from "./hoc/withTheme";

const ThemedButtonWithTheme = withTheme(ThemedButton);

function App() {
  const [theme, setTheme] = useState<ThemeType>("light");

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);


  return (
    <div className={`app-container ${theme}`}>
      <ThemedButtonWithTheme theme={theme} onClick={toggleTheme}>
        Переключить тему
      </ThemedButtonWithTheme>
      <h1>Theme Provider</h1>
      <p>Текущая тема: {theme}</p>
    </div>
  );
}

export default App;
