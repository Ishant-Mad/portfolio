"use client";

import { motion } from "framer-motion";

export default function Section({
  id,
  index,
  title,
  kicker,
  children,
  aside,
}: {
  id: string;
  index: string;
  title: React.ReactNode;
  kicker?: string;
  children: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <p className="label mb-3 text-blue">
            <span className="text-magenta">{index}</span> / {kicker ?? id}
          </p>
          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{title}</h2>
        </div>
        {aside}
      </motion.div>
      {children}
    </section>
  );
}

export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
