"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="grid h-9 w-9 place-items-center rounded-lg border-2 border-ink bg-card shadow-hard transition-all hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none"
    >
      <span className="text-base" aria-hidden>{mounted ? (dark ? "☀️" : "🌙") : "🌙"}</span>
    </button>
  );
}
