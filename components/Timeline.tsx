"use client";

import { motion } from "framer-motion";
import { experience } from "../content/profile";

const tone = {
  blue: "bg-blue-tint text-ink",
  magenta: "bg-magenta-tint text-ink",
  yellow: "bg-yellow-tint text-ink",
  ink: "bg-card text-ink",
} as const;

export default function Timeline() {
  return (
    <ol className="relative space-y-8 border-l-2 border-dashed border-ink pl-6 md:pl-10">
      {experience.map((e, i) => (
        <motion.li
          key={e.org}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, delay: i * 0.05 }}
          className="relative"
        >
          {/* node on the line */}
          <span className={`absolute -left-[35px] top-5 h-4 w-4 rounded-sm border-2 border-ink md:-left-[51px] ${tone[e.tone]}`} />
          <div className="card card-hover overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink px-4 py-2.5 sm:px-5">
              <span className="font-mono text-xs text-muted">
                service://<span className="font-bold text-ink">{e.org.toLowerCase().replace(/\s+/g, "-")}</span>
              </span>
              <span className={`rounded border-2 border-ink px-2 py-0.5 font-mono text-[10px] font-bold ${tone[e.tone]}`}>{e.status}</span>
            </div>
            <div className="p-4 sm:p-6">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <h3 className="text-2xl font-bold">{e.org}</h3>
                <span className="font-mono text-sm text-muted">{e.period} · {e.location}</span>
              </div>
              <p className="mt-1 font-semibold text-blue">{e.role}</p>
              <ul className="mt-4 space-y-2">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-2.5 leading-relaxed text-muted">
                    <span className="mt-0.5 font-mono font-bold text-magenta">→</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {e.tags.map((t) => (
                    <span key={t} className="chip bg-bg">{t}</span>
                  ))}
                </div>
                <span className="max-w-xs -rotate-1 rounded-md border-2 border-ink bg-yellow-tint text-ink px-2.5 py-1.5 font-mono text-[11px] font-semibold shadow-hard">{e.meme}</span>
              </div>
            </div>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
