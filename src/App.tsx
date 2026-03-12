import { useState, useCallback, useRef } from "react";
import "./App.css";
import type { ThemeType } from "./types";
import ThemedButton from "./components/ThemedButton";
import withTheme from "./hoc/withTheme";

const ThemedButtonWithTheme = withTheme(ThemedButton);

function App() {
  const [theme, setTheme] = useState<ThemeType>("light");
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
    buttonRef.current?.focus();
  }, []);


  return (
    <div className={`app-container ${theme}`}>
      <ThemedButtonWithTheme ref={buttonRef} theme={theme} onClick={toggleTheme}>
        Переключить тему
      </ThemedButtonWithTheme>
      <h1>Theme Provider</h1>
      <p>Текущая тема: {theme}</p>
    </div>
  );
}

export default App;
