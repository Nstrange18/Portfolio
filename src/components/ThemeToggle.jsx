import { useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === "light" ? "light" : "dark");
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#2B3431" : "#E9E3D8");
    try { localStorage.setItem("strange-codes-theme", next); } catch { /* Theme remains usable when storage is unavailable. */ }
    setTheme(next);
  };

  return <button type="button" className="theme-toggle" aria-label="Light theme" aria-pressed={theme === "light"} onClick={toggle}>
    <span aria-hidden="true">Light</span><span className="sr-only"> theme</span>
  </button>;
}
