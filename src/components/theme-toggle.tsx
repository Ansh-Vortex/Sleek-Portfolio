"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

export default function ThemeToggle() {
  const dark = useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains("dark"),
    () => false,
  );

  function toggle() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="fixed bottom-5 right-5 z-50 flex size-11 items-center justify-center rounded-[14px] border border-[rgb(var(--line)/0.12)] bg-[var(--surface)] text-[var(--text-2)] shadow-[0_6px_16px_-6px_rgba(0,0,0,0.25)] transition-colors duration-200 hover:text-[var(--text)]"
    >
      {dark ? (
        <Moon className="size-5" strokeWidth={1.75} />
      ) : (
        <Sun className="size-5" strokeWidth={1.75} />
      )}
    </button>
  );
}
