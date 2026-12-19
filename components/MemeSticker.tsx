"use client";

import { motion } from "framer-motion";

/** Small yellow "sticker" meme card. Text-based on purpose: no copyrighted images. */
export default function MemeSticker({
  top,
  bottom,
  rotate = -3,
  className = "",
}: {
  top: string;
  bottom: string;
  rotate?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotate: rotate * 3 }}
      whileInView={{ opacity: 1, scale: 1, rotate }}
      whileHover={{ rotate: 0, scale: 1.04 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className={`relative max-w-xs rounded-lg border-2 border-ink bg-yellow-tint text-ink px-4 py-3 shadow-hard ${className}`}
    >
      <span className="absolute -top-3 left-4 rounded border-2 border-ink bg-card px-1.5 font-mono text-[10px] font-bold uppercase text-ink">
        meme.txt
      </span>
      <p className="font-mono text-xs opacity-80">{top}</p>
      <p className="mt-1 text-sm font-bold leading-snug">{bottom}</p>
    </motion.div>
  );
}
