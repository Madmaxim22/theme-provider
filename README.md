[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-theme--provider-blue)](https://madmaxim22.github.io/theme-provider/)

## О проекте

Этот мини‑проект демонстрирует использование компонента высшего порядка `withTheme` для проброса темы (`light` / `dark`) в дочерние компоненты React.

В примере приложение:
- **хранит текущую тему** в состоянии корневого компонента `App`;
- **переключает тему** по нажатию на кнопку;
- **фокусирует кнопку** после переключения темы с помощью `ref`;
- **оборачивает кнопку** в HOC `withTheme`, который прокидывает проп `theme`.

Посмотреть живую версию можно по ссылке в бейдже выше (GitHub Pages).

## Технологии

- **React** (функциональные компоненты, хуки `useState`, `useCallback`, `useRef`);
- **TypeScript** (строгая типизация пропов и темы);
- **HOC** (`withTheme`) для повторного использования логики работы с темой;
- **CSS** для оформления светлой и тёмной темы.

## Структура

Основные файлы:

- **`src/App.tsx`** – корневой компонент приложения, хранит состояние `theme` и использует `ThemedButtonWithTheme`;
- **`src/hoc/withTheme.tsx`** – реализация HOC `withTheme`, который прокидывает проп `theme` и корректно работает с `ref`;
- **`src/components/ThemedButton.tsx`** – кнопка, принимающая `theme`, `onClick` и `children`;
- **`src/types.ts`** – тип `ThemeType` (например, `"light" | "dark"`).

## Компонент высшего порядка `withTheme`

`withTheme` — это компонент высшего порядка (HOC), который принимает React‑компонент и возвращает новый компонент, прокидывающий проп `theme` во внутренний компонент и корректно передающий `ref`.

Упрощённая сигнатура:

```ts
import type { ThemeType } from "./types";

type ThemeProps = { theme: ThemeType };

function withTheme<P, R = unknown>(
  Component: React.ComponentType<P & ThemeProps & { ref?: React.Ref<R> }>
): React.ForwardRefExoticComponent<P & ThemeProps & React.RefAttributes<R>>;
```

### Пример использования HOC

```tsx
import withTheme from "./hoc/withTheme";
import type { ThemeType } from "./types";

type Theme = ThemeType;

interface ButtonProps {
  theme: Theme;
  onClick: () => void;
  children: React.ReactNode;
}

function Button({ theme, onClick, children }: ButtonProps) {
  return (
    <button className={`themed-button ${theme}`} onClick={onClick}>
      {children}
    </button>
  );
}

const ThemedButton = withTheme<ButtonProps, HTMLButtonElement>(Button);
```

## Использование в `App`

```tsx
import { useState, useCallback, useRef } from "react";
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
```

## Установка и запуск

- **Установка зависимостей**

```bash
npm install
```

- **Запуск dev‑сервера**

```bash
npm start
```

После запуска приложение будет доступно по адресу `http://localhost:3000` (по умолчанию для Create React App / Vite, в зависимости от конфигурации проекта).