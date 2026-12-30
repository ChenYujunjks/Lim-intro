"use client";

import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="shrink-0 rounded-lg border border-card-border px-3 py-1 text-sm transition hover:bg-[#a7f3d0] hover:text-zinc-900 dark:hover:bg-[#34d399]/30 dark:hover:text-white"
    >
      <span className="dark:hidden">🌙 Dark</span>
      <span className="hidden dark:inline">💡 Light</span>
    </button>
  );
}
