"use client";

import { motion, useInView, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { profile } from "../content/profile";

const links = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, tone: "bg-blue-tint text-ink", icon: "✉" },
  { label: "LinkedIn", value: "in/ishant-madaan", href: profile.socials.linkedin, tone: "bg-magenta-tint text-ink", icon: "in" },
  { label: "Instagram", value: profile.socials.instagramHandle, href: profile.socials.instagram, tone: "bg-yellow-tint text-ink", icon: "◎" },
  { label: "GitHub", value: "Ishant-Mad", href: profile.socials.github, tone: "bg-card text-ink", icon: "{ }" },
];

export default function ChaiCup() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const fill = useTransform(scrollYProgress, [0.15, 1], [0, 1]);
  const liquidY = useTransform(fill, [0, 1], [150, 62]);
  const steam = useTransform(fill, [0.85, 1], [0, 1]);
  const [full, setFull] = useState(false);
  const [poured, setPoured] = useState(0);

  useMotionValueEvent(fill, "change", (v) => { if (v >= 0.98) setFull(true); });

  // fallback: if the page can't scroll far enough, serve the chai anyway
  const inView = useInView(ref, { amount: 0.4 });
  useEffect(() => {
    if (!inView || full) return;
    const t = setTimeout(() => setFull(true), 1800);
    return () => clearTimeout(t);
  }, [inView, full]);

  useEffect(() => {
    setPoured(Number(localStorage.getItem("chai-poured") ?? 0));
  }, []);
  const pour = () => {
    const n = poured + 1;
    setPoured(n);
    localStorage.setItem("chai-poured", String(n));
  };

  return (
    <div ref={ref} className="grid items-center gap-12 md:grid-cols-[auto_1fr]">
      {/* the cup sticker */}
      <div className="mx-auto flex flex-col items-center">
        <motion.div animate={full ? { y: -10, rotate: -4 } : { y: 0, rotate: 0 }} transition={{ type: "spring", stiffness: 140, damping: 10 }} className="relative">
          <svg data-cursor="sip ☕" width="200" height="210" viewBox="0 0 200 210" role="img" aria-label="A cup of chai filling up as you scroll">
            <defs>
              <clipPath id="cup">
                <path d="M30 60 H150 L140 170 Q138 185 122 185 H58 Q42 185 40 170 Z" />
              </clipPath>
            </defs>
            {/* steam */}
            <motion.g style={{ opacity: steam }} stroke="var(--muted)" strokeWidth="3" fill="none" strokeLinecap="round">
              {[65, 90, 115].map((x, k) => (
                <motion.path key={x} d={`M${x} 48 q-8 -10 0 -20 q8 -10 0 -20`} animate={{ y: [0, -6, 0], opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity, delay: k * 0.3 }} />
              ))}
            </motion.g>
            {/* liquid */}
            <g clipPath="url(#cup)">
              <rect x="0" y="0" width="200" height="210" fill="var(--card)" />
              <motion.rect x="0" width="200" height="200" fill="#C68B4E" style={{ y: liquidY }} />
              <motion.rect x="0" width="200" height="6" fill="#E3B47C" style={{ y: liquidY }} />
            </g>
            {/* cup outline + handle */}
            <path d="M30 60 H150 L140 170 Q138 185 122 185 H58 Q42 185 40 170 Z" fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
            <path d="M148 80 Q182 80 178 112 Q174 140 142 140" fill="none" stroke="var(--ink)" strokeWidth="3" />
            <rect x="20" y="188" width="150" height="10" rx="5" fill="var(--yellow)" stroke="var(--ink)" strokeWidth="3" />
          </svg>
          <span className="absolute -right-6 top-6 rotate-12 rounded-md border-2 border-ink bg-yellow-tint text-ink px-2 py-1 font-mono text-[10px] font-bold shadow-hard">
            {full ? "ready ☕" : "brewing…"}
          </span>
        </motion.div>

        <button onClick={pour} data-cursor="pour 🫖" className="btn mt-6 bg-card text-xs">
          pour a chai for me 🫖
        </button>
        <p className="mt-2 font-mono text-[11px] text-muted">
          you&apos;ve poured <span className="font-bold text-magenta">{poured}</span> {poured === 1 ? "chai" : "chais"} · owed IRL ✓
        </p>
      </div>

      {/* links float up once the cup is full */}
      <div>
        <p className="text-lg leading-relaxed text-muted">
          I love meeting people who think in systems, obsess over startups, or are just insanely curious about <em>anything</em>. Ping me about an idea, a side project, an internship, or just to argue about Kafka vs. RabbitMQ — the chai is on me.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {links.map((l, k) => (
            <motion.a
              key={l.label}
              data-cursor={l.label === "Email" ? "say hi ✉" : `open ${l.label} ↗`}
              href={l.href}
              target={l.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              animate={full ? { opacity: 1, y: 0 } : { opacity: 0.25, y: 20 }}
              transition={{ delay: full ? k * 0.08 : 0, type: "spring", stiffness: 200, damping: 18 }}
              className={`${l.tone} card card-hover flex items-center gap-3 p-4`}
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md border-2 border-ink bg-bg font-mono text-sm font-bold text-ink">{l.icon}</span>
              <span className="min-w-0">
                <span className="block font-bold">{l.label}</span>
                <span className="block truncate font-mono text-xs opacity-80">{l.value}</span>
              </span>
              <span className="ml-auto font-mono">↗</span>
            </motion.a>
          ))}
        </div>
        {!full && <p className="mt-3 font-mono text-xs text-muted">↓ keep scrolling, chai&apos;s almost ready</p>}
      </div>
    </div>
  );
}
