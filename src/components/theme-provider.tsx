"use client";

import * as React from "react";

export type Theme = "dark" | "light" | "system";

type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

const ThemeContext = React.createContext<ThemeContextValue | undefined>(
  undefined
);

function applyTheme(theme: Theme) {
  const resolvedTheme =
    theme === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : theme;
  const root = document.documentElement;

  root.classList.remove("dark", "light");
  root.classList.add(resolvedTheme);
  root.style.colorScheme = resolvedTheme;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setCurrentTheme] = React.useState<Theme>("dark");

  const setTheme = React.useCallback((nextTheme: Theme) => {
    localStorage.setItem("theme", nextTheme);
    setCurrentTheme(nextTheme);
    applyTheme(nextTheme);
  }, []);

  React.useEffect(() => {
    const storedTheme = localStorage.getItem("theme") as Theme | null;
    const initialTheme = storedTheme ?? "dark";

    setCurrentTheme(initialTheme);
    applyTheme(initialTheme);

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== "theme") return;

      const nextTheme = (event.newValue ?? "dark") as Theme;
      setCurrentTheme(nextTheme);
      applyTheme(nextTheme);
    };

    window.addEventListener("storage", handleStorage);
    const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
    const handleColorSchemeChange = () => {
      if (localStorage.getItem("theme") === "system") applyTheme("system");
    };

    colorScheme.addEventListener("change", handleColorSchemeChange);
    return () => {
      window.removeEventListener("storage", handleStorage);
      colorScheme.removeEventListener("change", handleColorSchemeChange);
    };
  }, []);

  const value = React.useMemo(() => ({ theme, setTheme }), [theme, setTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = React.useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }

  return context;
}
