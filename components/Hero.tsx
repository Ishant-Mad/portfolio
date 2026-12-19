"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";
import { profile } from "../content/profile";
import { memes } from "../content/memes";
import ArchDiagram from "./ArchDiagram";
import MemeSticker from "./MemeSticker";

const badgeTone = { blue: "bg-blue-tint text-blue", magenta: "bg-magenta-tint text-magenta", yellow: "bg-yellow-tint text-ink" } as const;

const meAsASystem = {
  nodes: [
    { id: "c", label: "Curiosity", sub: "input", tone: "ink" as const },
    { id: "b", label: "Build", sub: "process", tone: "blue" as const },
    { id: "s", label: "Ship", sub: "deploy", tone: "magenta" as const },
    { id: "t", label: "Chai ☕", sub: "repeat", tone: "yellow" as const },
  ],
  edges: [["c", "b"], ["b", "s"], ["s", "t"]] as [string, string][],
};

export default function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % profile.taglines.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="top" className="relative mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 md:pb-24 md:pt-36">
      <div className="grid items-center gap-12 md:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="label mb-5 inline-flex items-center gap-2 rounded-md border-2 border-ink bg-card px-2.5 py-1">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#22c55e]" /> system online · open to chai
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m <span className="relative whitespace-nowrap text-blue">Ishant<svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden><motion.path d="M2 9 Q 50 2 100 7 T 198 5" fill="none" stroke="var(--magenta)" strokeWidth="4" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.6, duration: 0.8 }} /></svg></span>
            <br />
            <span className="mt-2 inline-flex h-[1.1em] items-baseline overflow-hidden font-mono text-3xl font-semibold sm:text-4xl lg:text-5xl">
              <span className="text-muted">~/</span>
              <AnimatePresence mode="wait">
                <motion.span key={i} initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} transition={{ duration: 0.3 }} className="text-magenta">
                  {profile.taglines[i]}
                </motion.span>
              </AnimatePresence>
              <span className="caret ml-1 text-ink">_</span>
            </span>
          </motion.h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
            {profile.intro}
          </motion.p>

          <div className="mt-7 flex flex-wrap gap-2.5">
            {profile.badges.map((b, k) => (
              <motion.span
                key={b.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 + k * 0.1 }}
                className={`${badgeTone[b.tone]} rounded-md border-2 border-ink px-3 py-1.5 font-mono text-xs font-bold shadow-hard`}
              >
                {b.label}
              </motion.span>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#chai" data-cursor="chai? ☕" className="btn bg-yellow-tint text-ink">Let&apos;s grab chai ☕</a>
            <a href="#projects" data-cursor="scroll ↓" className="btn bg-card">See the systems →</a>
          </div>
        </div>

        <motion.div initial={{ opacity: 0, rotate: 6, scale: 0.9 }} animate={{ opacity: 1, rotate: 2, scale: 1 }} transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.2 }} className="relative mx-auto w-full max-w-[340px]">
          <div className="absolute -inset-3 -z-10 rotate-[-6deg] rounded-2xl border-2 border-ink bg-yellow-tint" />
          <div className="absolute -inset-3 -z-20 rotate-[4deg] rounded-2xl border-2 border-ink bg-blue-tint" />
          <div className="overflow-hidden rounded-2xl border-2 border-ink bg-card shadow-hard-lg">
            <div className="flex items-center gap-1.5 border-b-2 border-ink px-3 py-2">
              <span className="h-2.5 w-2.5 rounded-full border border-ink bg-magenta" />
              <span className="h-2.5 w-2.5 rounded-full border border-ink bg-yellow" />
              <span className="h-2.5 w-2.5 rounded-full border border-ink bg-blue" />
              <span className="ml-2 font-mono text-[11px] text-muted">ishant.jpeg — 200 OK</span>
            </div>
            <Image src="/me.jpeg" alt="Ishant Madaan" width={1254} height={1254} priority className="aspect-square w-full object-cover" />
          </div>
          <MemeSticker top={memes.hero.top} bottom={memes.hero.bottom} rotate={-6} className="absolute -bottom-8 -left-6 sm:-left-12" />
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="card mt-20 p-5 sm:p-6">
        <p className="label mb-4 text-muted">// me as a system</p>
        <ArchDiagram diagram={meAsASystem} compact />
      </motion.div>
    </section>
  );
}
