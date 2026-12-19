"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Dot + lagging ring cursor (desktop only).
 * - Over links/buttons the ring grows and fills with a soft tint.
 * - Elements with data-cursor="label" show a small context pill.
 * - Elements with data-cursor-mode="arrow" switch to an archery crosshair.
 * Disabled on touch devices and when the user prefers reduced motion.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [arrowMode, setArrowMode] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 350, damping: 30, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 350, damping: 30, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return;
    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (!t?.closest) return;
      const arrow = t.closest('[data-cursor-mode="arrow"]');
      const labelled = t.closest<HTMLElement>("[data-cursor]");
      const interactive = t.closest('a, button, [role="button"], [cmdk-item], label, summary');
      setArrowMode(!!arrow);
      setLabel(labelled?.dataset.cursor ?? null);
      setHovering(!!interactive || !!labelled);
    };
    const leave = () => setVisible(false);
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    document.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]" aria-hidden style={{ opacity: visible ? 1 : 0, transition: "opacity .2s" }}>
      {arrowMode ? (
        /* archery crosshair */
        <motion.div style={{ x, y }} className="absolute left-0 top-0">
          <div className="-translate-x-1/2 -translate-y-1/2">
          <motion.svg
            width="44" height="44" viewBox="0 0 44 44"
            animate={{ scale: pressed ? 0.8 : 1, rotate: pressed ? 45 : 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 20 }}
          >
            <circle cx="22" cy="22" r="14" fill="none" stroke="var(--magenta)" strokeWidth="1.5" />
            <circle cx="22" cy="22" r="2.5" fill="var(--magenta)" />
            <path d="M22 2v10M22 32v10M2 22h10M32 22h10" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" />
          </motion.svg>
          </div>
        </motion.div>
      ) : (
        <>
          {/* lagging ring */}
          <motion.div style={{ x: rx, y: ry }} className="absolute left-0 top-0">
            <div className="-translate-x-1/2 -translate-y-1/2">
            <motion.div
              className="rounded-full border border-ink"
              animate={{
                width: hovering ? 46 : 30,
                height: hovering ? 46 : 30,
                backgroundColor: hovering ? "var(--blue-tint)" : "rgba(0,0,0,0)",
                opacity: hovering ? 0.85 : 0.6,
                scale: pressed ? 0.85 : 1,
              }}
              transition={{ type: "spring", stiffness: 400, damping: 28 }}
            />
            </div>
          </motion.div>
          {/* precise dot */}
          <motion.div style={{ x, y }} className="absolute left-0 top-0">
            <div className="-translate-x-1/2 -translate-y-1/2">
              <motion.div className="rounded-full bg-magenta" animate={{ width: hovering ? 5 : 7, height: hovering ? 5 : 7 }} />
            </div>
          </motion.div>
        </>
      )}

      {/* context label */}
      <motion.div style={{ x: rx, y: ry }} className="absolute left-0 top-0">
        <AnimatePresence>
          {label && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.8, x: 18, y: 14 }}
              animate={{ opacity: 1, scale: 1, x: 26, y: 18 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.15 }}
              className="absolute whitespace-nowrap rounded-full border border-ink bg-card px-2.5 py-0.5 font-mono text-[11px] font-semibold text-ink shadow-hard"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
