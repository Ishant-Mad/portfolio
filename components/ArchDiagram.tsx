"use client";

import { motion } from "framer-motion";
import type { Diagram, DiagramNode } from "../content/profile";

const toneClass: Record<NonNullable<DiagramNode["tone"]>, string> = {
  blue: "bg-blue-tint text-ink",
  magenta: "bg-magenta-tint text-ink",
  yellow: "bg-yellow-tint text-ink",
  ink: "bg-card text-ink",
};

/** Groups nodes into levels (BFS from roots) so fan-out edges render as stacked columns. */
function levels(d: Diagram): DiagramNode[][] {
  const incoming = new Set(d.edges.map(([, to]) => to));
  const depth = new Map<string, number>();
  const queue = d.nodes.filter((n) => !incoming.has(n.id)).map((n) => n.id);
  queue.forEach((id) => depth.set(id, 0));
  while (queue.length) {
    const id = queue.shift()!;
    for (const [from, to] of d.edges) {
      if (from === id && !depth.has(to)) {
        depth.set(to, depth.get(id)! + 1);
        queue.push(to);
      }
    }
  }
  const out: DiagramNode[][] = [];
  d.nodes.forEach((n) => {
    const l = depth.get(n.id) ?? 0;
    (out[l] ??= []).push(n);
  });
  return out;
}

function Connector({ i }: { i: number }) {
  return (
    <div className="flex shrink-0 items-center justify-center" aria-hidden>
      {/* horizontal on md+, vertical on mobile */}
      <svg className="hidden h-6 w-10 md:block" viewBox="0 0 40 24">
        <line x1="0" y1="12" x2="32" y2="12" stroke="var(--ink)" strokeWidth="2" className="flow-line" />
        <path d="M30 6 L38 12 L30 18" fill="none" stroke="var(--ink)" strokeWidth="2" />
        <circle r="3" cy="12" fill="var(--magenta)">
          <animate attributeName="cx" from="0" to="32" dur="1.2s" begin={`${i * 0.2}s`} repeatCount="indefinite" />
        </circle>
      </svg>
      <svg className="h-8 w-6 md:hidden" viewBox="0 0 24 32">
        <line x1="12" y1="0" x2="12" y2="24" stroke="var(--ink)" strokeWidth="2" className="flow-line" />
        <path d="M6 22 L12 30 L18 22" fill="none" stroke="var(--ink)" strokeWidth="2" />
        <circle r="3" cx="12" fill="var(--magenta)">
          <animate attributeName="cy" from="0" to="24" dur="1.2s" begin={`${i * 0.2}s`} repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
}

export default function ArchDiagram({ diagram, compact = false }: { diagram: Diagram; compact?: boolean }) {
  const lv = levels(diagram);
  return (
    <div className="flex flex-col items-stretch md:flex-row md:items-center md:justify-center" role="img" aria-label={`Architecture: ${diagram.nodes.map((n) => n.label).join(" → ")}`}>
      {lv.map((col, li) => (
        <div key={li} className="flex flex-col items-stretch md:flex-row md:items-center">
          {li > 0 && <Connector i={li} />}
          <div className="flex flex-row justify-center gap-2 md:flex-col">
            {col.map((n, ni) => (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: li * 0.12 + ni * 0.05, type: "spring", stiffness: 300, damping: 20 }}
                className={`${toneClass[n.tone ?? "ink"]} flex-1 rounded-lg border-2 border-ink px-3 py-2 text-center shadow-hard md:flex-none ${compact ? "md:min-w-[92px]" : "md:min-w-[112px]"}`}
              >
                <div className="text-sm font-bold leading-tight">{n.label}</div>
                {n.sub && <div className="mt-0.5 font-mono text-[10px] opacity-80">{n.sub}</div>}
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
