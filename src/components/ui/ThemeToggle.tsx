"use client";

import { Moon, Sun } from "@/components/icons";

export function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const isDark = root.classList.toggle("dark");

    root.style.colorScheme = isDark ? "dark" : "light";

    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // localStorage can be unavailable in private browsing — the toggle still works.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title="Toggle color theme"
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors duration-300 hover:border-ink/40 hover:bg-surface"
    >
      <Sun className="h-[17px] w-[17px] dark:hidden" />
      <Moon className="hidden h-[17px] w-[17px] dark:block" />
    </button>
  );
}
