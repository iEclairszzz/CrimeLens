import { useEffect, useState } from "react";

export const THEME_CHANGE_EVENT = "crimelens-theme-change";

export function getTheme() {
  return localStorage.getItem("crimelens-theme") === "light" ? "light" : "dark";
}

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("crimelens-theme", theme);
  window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT, { detail: theme }));
}

export function useTheme() {
  const [theme, setTheme] = useState(getTheme);

  useEffect(() => {
    const updateTheme = (event) => setTheme(event.detail || getTheme());
    window.addEventListener(THEME_CHANGE_EVENT, updateTheme);
    return () => window.removeEventListener(THEME_CHANGE_EVENT, updateTheme);
  }, []);

  return [theme, () => applyTheme(theme === "dark" ? "light" : "dark")];
}
