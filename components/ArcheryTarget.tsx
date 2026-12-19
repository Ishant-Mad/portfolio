"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

// target geometry (SVG units)
const CX = 150;
const CY = 165;
const R = 120;
// World Archery face colours map neatly onto our palette: white, black, blue, red(magenta), gold(yellow)
const rings = [
  { r: 1.0, fill: "#ffffff" },
  { r: 0.8, fill: "#1a1a1a" },
  { r: 0.6, fill: "var(--blue)" },
  { r: 0.4, fill: "var(--magenta)" },
  { r: 0.2, fill: "var(--yellow)" },
];

type Arrow = { id: number; x: number; y: number; score: string };

const opening: Arrow[] = [
  { id: -1, x: CX + 4, y: CY - 3, score: "X" },
  { id: -2, x: CX - 11, y: CY + 8, score: "10" },
  { id: -3, x: CX + 14, y: CY + 12, score: "10" },
];

function scoreFor(x: number, y: number): string {
  const d = Math.hypot(x - CX, y - CY) / R;
  if (d > 1) return "M";
  if (d < 0.05) return "X";
  return String(10 - Math.floor(d * 10));
}

function ArrowShape({ a, delay = 0 }: { a: Arrow; delay?: number }) {
  // shaft sticks out up-right from the impact point
  const dx = 70, dy = -45;
  return (
    <motion.g
      initial={{ x: 260, y: -170, opacity: 0 }}
      animate={{ x: 0, y: 0, opacity: 1 }}
      transition={{ delay, duration: 0.35, ease: [0.2, 0.9, 0.3, 1] }}
    >
      <motion.g animate={{ rotate: [0, -2, 1.5, 0] }} transition={{ delay: delay + 0.35, duration: 0.4 }} style={{ originX: `${a.x}px`, originY: `${a.y}px` }}>
        <line x1={a.x} y1={a.y} x2={a.x + dx} y2={a.y + dy} stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
        {/* fletching */}
        <path d={`M${a.x + dx - 14} ${a.y + dy + 9} l14 -9 l-4 -12 z`} fill="var(--magenta)" stroke="var(--ink)" strokeWidth="1" />
        <path d={`M${a.x + dx - 14} ${a.y + dy + 9} l14 -9 l7 10 z`} fill="var(--blue)" stroke="var(--ink)" strokeWidth="1" />
        <circle cx={a.x} cy={a.y} r="3" fill="var(--ink)" />
      </motion.g>
    </motion.g>
  );
}

export default function ArcheryTarget() {
  const wrap = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const inView = useInView(wrap, { once: true, amount: 0.5 });
  const [shots, setShots] = useState<Arrow[]>([]);
  const [last, setLast] = useState<string | null>(null);

  const shoot = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM()!.inverse());
    // a little human wobble ;)
    const x = p.x + (Math.random() - 0.5) * 10;
    const y = p.y + (Math.random() - 0.5) * 10;
    const score = scoreFor(x, y);
    setShots((s) => [...s.slice(-5), { id: Date.now(), x, y, score }]);
    setLast(score);
  };

  const total = shots.reduce((t, s) => t + (s.score === "X" ? 10 : s.score === "M" ? 0 : Number(s.score)), 0);

  return (
    <div ref={wrap} className="flex flex-col items-center">
      <div className="relative">
        <svg
          ref={svgRef}
          viewBox="0 0 300 300"
          className="w-[280px] cursor-crosshair touch-manipulation select-none sm:w-[320px]"
          onClick={shoot}
          data-cursor-mode="arrow"
          data-cursor="shoot 🎯"
          role="img"
          aria-label="Archery target. Click to shoot an arrow."
        >
          {/* stand */}
          <path d={`M${CX - 60} ${CY + R + 30} L${CX} ${CY} L${CX + 60} ${CY + R + 30}`} stroke="var(--ink)" strokeWidth="5" fill="none" strokeLinecap="round" />
          {rings.map((ring) => (
            <circle key={ring.r} cx={CX} cy={CY} r={R * ring.r} fill={ring.fill} stroke="var(--ink)" strokeWidth="1.5" />
          ))}
          {rings.map((ring) => (
            <circle key={`m${ring.r}`} cx={CX} cy={CY} r={R * ring.r - R * 0.1} fill="none" stroke={ring.r === 0.8 ? "#555" : "rgba(0,0,0,.25)"} strokeWidth="0.75" />
          ))}
          <circle cx={CX} cy={CY} r={R * 0.05} fill="none" stroke="rgba(0,0,0,.4)" strokeWidth="0.75" />
          {inView && opening.map((a, i) => <ArrowShape key={a.id} a={a} delay={0.2 + i * 0.35} />)}
          {shots.map((a) => <ArrowShape key={a.id} a={a} />)}
        </svg>

        <AnimatePresence mode="wait">
          {last && (
            <motion.span
              key={shots.length}
              initial={{ scale: 0.4, opacity: 0, rotate: -20 }}
              animate={{ scale: 1, opacity: 1, rotate: 8 }}
              exit={{ opacity: 0 }}
              className={`absolute right-0 top-2 rounded-md border-2 border-ink px-2.5 py-1 font-mono text-sm font-bold shadow-hard ${last === "M" ? "bg-card text-ink" : "bg-yellow-tint text-ink"}`}
            >
              {last === "X" ? "X — bullseye! 🎯" : last === "M" ? "miss 💀 skill issue" : `${last} pts`}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <p className="mt-3 text-center font-mono text-xs text-muted">
        {shots.length === 0 ? "👆 tap the target to take a shot" : `your score: ${total} / ${shots.length * 10} · Ishant's: 30 / 30 😌`}
      </p>
    </div>
  );
}
