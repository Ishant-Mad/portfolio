"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { profile, sections } from "../content/profile";
import ThemeToggle from "./ThemeToggle";
import { usePalette } from "./Providers";

export default function Navbar() {
  const [menu, setMenu] = useState(false);
  const [isMac, setIsMac] = useState(true);
  const { setOpen } = usePalette();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  useEffect(() => setIsMac(/Mac|iPhone|iPad/.test(navigator.platform)), []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6">
        <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-xl border-2 border-ink bg-card px-3 py-2 shadow-hard sm:px-4">
          <a href="#top" className="flex items-center gap-2 font-mono text-sm font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-md border-2 border-ink bg-blue-tint text-blue">IM</span>
            <span className="hidden sm:inline">ishant<span className="text-magenta">.dev</span></span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="rounded-md px-3 py-1.5 font-mono text-sm font-semibold transition-colors hover:bg-yellow-tint">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setOpen(true)}
              className="hidden items-center gap-1.5 rounded-lg border-2 border-dashed border-ink px-2.5 py-1.5 font-mono text-xs font-semibold text-muted transition-colors hover:border-solid hover:text-ink md:flex"
              aria-label="Open command palette"
            >
              <kbd>{isMac ? "⌘" : "Ctrl"}</kbd>+<kbd>K</kbd>
            </button>
            <ThemeToggle />
            <a href={profile.resume} download data-cursor="download ↓" className="btn hidden bg-magenta-tint !py-1.5 text-magenta sm:inline-flex">
              Resume ↓
            </a>
            <button
              onClick={() => setMenu((m) => !m)}
              className="grid h-9 w-9 place-items-center rounded-lg border-2 border-ink bg-yellow-tint shadow-hard lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={menu}
            >
              <span className="font-mono text-lg font-bold text-ink">{menu ? "×" : "≡"}</span>
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menu && (
            <motion.ul
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mx-auto mt-2 grid max-w-6xl gap-1 rounded-xl border-2 border-ink bg-card p-2 shadow-hard lg:hidden"
            >
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} onClick={() => setMenu(false)} className="block rounded-md px-3 py-2.5 font-mono font-semibold hover:bg-yellow-tint">
                    {s.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={profile.resume} download className="block rounded-md px-3 py-2.5 font-mono font-semibold text-magenta">
                  Download Resume ↓
                </a>
              </li>
            </motion.ul>
          )}
        </AnimatePresence>
      </header>

      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-magenta" />

      {/* floating palette button for touch devices */}
      <button
        onClick={() => setOpen(true)}
        className="btn fixed bottom-4 right-4 z-40 bg-blue-tint text-blue md:hidden"
        aria-label="Open command palette"
      >
        ⌘ cmd
      </button>
    </>
  );
}
