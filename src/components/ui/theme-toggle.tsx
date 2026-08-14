"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/theme-context";

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      className="inline-flex min-h-12 items-center gap-2 rounded-md border border-black/10 bg-white px-3 text-sm font-semibold text-ink transition hover:border-black/30 dark:border-white/15 dark:bg-night dark:text-moon"
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      aria-pressed={isDark}
    >
      {isDark ? <Sun className="h-4 w-4 text-dark-gold" /> : <Moon className="h-4 w-4" />}
      {compact ? null : <span>{isDark ? "Light" : "Dark"}</span>}
    </button>
  );
}
