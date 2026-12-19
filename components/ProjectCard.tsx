"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { Project } from "../content/profile";
import ArchDiagram from "./ArchDiagram";

export default function ProjectCard({ p, index, defaultOpen = false }: { p: Project; index: number; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45 }}
      className="card overflow-hidden"
    >
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} data-cursor={open ? "collapse" : "view arch ↗"} className="group block w-full p-5 text-left sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="label mb-2 text-muted">
              <span className="text-magenta">{String(index + 1).padStart(2, "0")}</span> {p.year && `· ${p.year}`}
            </p>
            <h3 className="flex flex-wrap items-center gap-3 text-2xl font-bold sm:text-3xl">
              {p.name}
              {p.highlight && (
                <span className="rounded-md border-2 border-ink bg-yellow-tint text-ink px-2 py-0.5 font-mono text-xs font-bold shadow-hard">🏅 {p.highlight}</span>
              )}
            </h3>
            <p className="mt-2 text-muted">{p.tagline}</p>
          </div>
          <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg border-2 border-ink font-mono text-xl font-bold shadow-hard transition-all group-hover:-translate-y-0.5 ${open ? "rotate-45 bg-magenta-tint text-magenta" : "bg-blue-tint text-blue"}`}>
            +
          </span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <span key={s} className="chip bg-bg">{s}</span>
          ))}
        </div>
        {!open && <p className="mt-4 font-mono text-xs text-blue">▸ click to inspect architecture</p>}
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="border-t-2 border-dashed border-ink bg-bg px-4 py-6 sm:px-7">
              <p className="label mb-4 text-muted">// architecture.svg</p>
              <ArchDiagram diagram={p.diagram} />
            </div>
            <div className="grid gap-6 border-t-2 border-ink p-5 sm:p-7 md:grid-cols-[1fr_auto]">
              <ul className="space-y-2.5">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-2.5 leading-relaxed text-muted">
                    <span className="font-mono font-bold text-blue">$</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="h-fit max-w-[220px] rotate-2 rounded-lg border-2 border-ink bg-yellow-tint text-ink px-3 py-2 font-mono text-xs font-bold shadow-hard">
                {p.meme}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
