import { useEffect, useState } from "react";

const readSaved = () => {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
};

export default function useTheme() {
  const [theme, setTheme] = useState(() => readSaved() || "light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Storage can be blocked (private mode); the theme still applies for this visit.
    }
  }, [theme]);

  const toggle = () => setTheme((t) => (t === "light" ? "dark" : "light"));
  return [theme, toggle];
}
