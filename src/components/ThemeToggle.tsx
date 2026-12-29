"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [light, setLight] = useState(false);
  useEffect(() => {
    const update = () =>
      setLight(document.documentElement.classList.contains("light"));
    update();
    window.addEventListener("themechange", update);
    return () => window.removeEventListener("themechange", update);
  }, []);
  const label = light ? "Switch to dark theme" : "Switch to light theme";
  return (
    <button
      className="icon-button theme"
      type="button"
      title={label}
      aria-label={label}
      onClick={() => {
        const next = document.documentElement.classList.toggle("light");
        window.dispatchEvent(new Event("themechange"));
        try {
          localStorage.setItem("theme", next ? "light" : "dark");
        } catch {
          /* Storage is optional in private browsing. */
        }
      }}
    >
      <Sun className="sun" size={19} />
      <Moon className="moon" size={19} />
    </button>
  );
}
