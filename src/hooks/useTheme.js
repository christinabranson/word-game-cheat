import { useCallback, useEffect, useState } from "react";
import { STORAGE_KEYS } from "../config";

const getInitialTheme = () => {
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "dark" || attr === "light") return attr;
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

export const useTheme = () => {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      try {
        // Only persist an explicit choice; otherwise keep following the OS.
        localStorage.setItem(STORAGE_KEYS.theme, next);
      } catch (e) {
        /* ignore */
      }
      return next;
    });
  }, []);

  return { theme, toggleTheme };
};
