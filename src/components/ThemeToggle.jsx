import { useState } from "react";
import { motion as Motion, useAnimate, useReducedMotion } from "framer-motion";
import { motionSettings } from "../lib/motion";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === "light" ? "light" : "dark");
  const [scope, animate] = useAnimate();
  const reduced = useReducedMotion();
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#2B3431" : "#E9E3D8");
    try { localStorage.setItem("strange-codes-theme", next); } catch { /* Theme remains usable when storage is unavailable. */ }
    setTheme(next);
    if (!reduced) {
      animate(scope.current, { scaleX: 1.09, scaleY: 0.9 }, { duration: motionSettings.quick / 2 })
        .then(() => animate(scope.current, { scaleX: 1, scaleY: 1 }, motionSettings.spring));
    }
  };

  return <Motion.button ref={scope} type="button" className="theme-toggle" aria-label="Light theme" aria-pressed={theme === "light"} onClick={toggle}>
    <span aria-hidden="true">Light</span><span className="sr-only"> theme</span>
  </Motion.button>;
}
