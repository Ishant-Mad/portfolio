"use client";

import { memes } from "../content/memes";

/** Infinite scrolling strip of one-liner memes, used as a section divider. */
export default function MemeTicker({ reverse = false, tone = "yellow" }: { reverse?: boolean; tone?: "yellow" | "blue" | "magenta" }) {
  const bg = { yellow: "bg-yellow-tint text-ink", blue: "bg-blue-tint text-ink", magenta: "bg-magenta-tint text-ink" }[tone];
  const items = reverse ? [...memes.ticker].reverse() : memes.ticker;
  return (
    <div className={`${bg} relative my-4 overflow-hidden border-y-2 border-ink py-2.5 ${reverse ? "rotate-[0.6deg]" : "-rotate-[0.6deg]"}`} aria-hidden>
      <div className="ticker flex w-max gap-8 whitespace-nowrap font-mono text-sm font-semibold" style={{ animationDirection: reverse ? "reverse" : "normal" }}>
        {[...items, ...items].map((m, i) => (
          <span key={i} className="flex items-center gap-8">
            {m}
            <span className="text-magenta">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
