"use client";

import { Command } from "cmdk";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { profile, sections } from "../content/profile";
import { memes } from "../content/memes";
import { usePalette } from "./Providers";

export default function CommandPalette() {
  const { open, setOpen } = usePalette();
  const { resolvedTheme, setTheme } = useTheme();
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!open) setSearch("");
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open, setOpen]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const run = (fn: () => void) => {
    setOpen(false);
    setTimeout(fn, 60);
  };
  const go = (id: string) => run(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }));
  const ext = (url: string) => run(() => window.open(url, "_blank", "noopener,noreferrer"));

  const hire = () =>
    run(() => {
      const colors = ["#2f5bff", "#ff2e88", "#ffd23f"];
      confetti({ particleCount: 140, spread: 80, origin: { y: 0.6 }, colors });
      setTimeout(() => confetti({ particleCount: 80, angle: 60, spread: 60, origin: { x: 0 }, colors }), 200);
      setTimeout(() => confetti({ particleCount: 80, angle: 120, spread: 60, origin: { x: 1 }, colors }), 350);
      setToast(memes.hire);
    });

  const item =
    "flex cursor-pointer items-center justify-between gap-3 rounded-md px-3 py-2.5 font-mono text-sm aria-disabled:opacity-50";

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-start justify-center bg-black/40 px-3 pt-[12vh] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ y: -20, scale: 0.97 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: -20, scale: 0.97 }}
              className="w-full max-w-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <Command label="Command palette" className="overflow-hidden rounded-xl border-2 border-ink bg-card shadow-hard-lg">
                <div className="flex items-center gap-2 border-b-2 border-ink px-4">
                  <span className="font-mono font-bold text-magenta">❯</span>
                  <Command.Input
                    autoFocus
                    value={search}
                    onValueChange={setSearch}
                    placeholder="type a command… (try 'sudo hire ishant')"
                    className="w-full bg-transparent py-3.5 font-mono text-sm text-ink placeholder:text-muted"
                  />
                  <kbd className="chip !px-1.5 !py-0 text-[10px]">esc</kbd>
                </div>
                <Command.List className="max-h-[55vh] overflow-y-auto p-2">
                  <Command.Empty className="px-3 py-6 text-center font-mono text-sm text-muted">
                    command not found: {search} 🤷 (try “chai”)
                  </Command.Empty>

                  <Command.Group heading="Navigate" className="[&_[cmdk-group-heading]]:label [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-muted">
                    <Command.Item className={item} onSelect={() => go("top")}>cd ~ <span className="text-muted">home</span></Command.Item>
                    {sections.map((s) => (
                      <Command.Item key={s.id} value={`go ${s.label} ${s.id}`} className={item} onSelect={() => go(s.id)}>
                        cd ./{s.id} <span className="text-muted">{s.label}</span>
                      </Command.Item>
                    ))}
                  </Command.Group>

                  <Command.Group heading="Actions" className="[&_[cmdk-group-heading]]:label [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-muted">
                    <Command.Item className={item} value="toggle theme dark light mode" onSelect={() => run(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))}>
                      toggle --theme <span className="text-muted">{resolvedTheme === "dark" ? "☀️ light" : "🌙 dark"}</span>
                    </Command.Item>
                    <Command.Item className={item} value="download resume cv" onSelect={() => run(() => { const a = document.createElement("a"); a.href = profile.resume; a.download = "Ishant_Madaan_Resume.pdf"; a.click(); })}>
                      wget resume.pdf <span className="text-muted">download</span>
                    </Command.Item>
                    <Command.Item className={item} value="copy email contact" onSelect={() => run(() => { navigator.clipboard?.writeText(profile.email); setToast(`copied ${profile.email} 📋`); })}>
                      copy --email <span className="text-muted">clipboard</span>
                    </Command.Item>
                    <Command.Item className={item} value="chai talk contact meet" onSelect={() => go("chai")}>
                      chai <span className="text-muted">let&apos;s talk ☕</span>
                    </Command.Item>
                  </Command.Group>

                  <Command.Group heading="Socials" className="[&_[cmdk-group-heading]]:label [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-muted">
                    <Command.Item className={item} value="open linkedin" onSelect={() => ext(profile.socials.linkedin)}>open linkedin <span className="text-muted">↗</span></Command.Item>
                    <Command.Item className={item} value="open github code" onSelect={() => ext(profile.socials.github)}>open github <span className="text-muted">↗</span></Command.Item>
                    <Command.Item className={item} value="open instagram self.ishant community" onSelect={() => ext(profile.socials.instagram)}>open instagram <span className="text-muted">{profile.socials.instagramHandle} ↗</span></Command.Item>
                  </Command.Group>

                  <Command.Group heading="Secret 🤫" className="[&_[cmdk-group-heading]]:label [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-muted">
                    <Command.Item className={item} value="sudo hire ishant" onSelect={hire}>sudo hire ishant <span className="text-muted">🎉</span></Command.Item>
                    <Command.Item className={item} value="archery shoot arrow bow" onSelect={() => go("archery")}>shoot --arrow <span className="text-muted">🏹 try the target</span></Command.Item>
                    <Command.Item className={item} value="rm -rf /" onSelect={() => run(() => setToast(memes.rmrf))}>rm -rf / <span className="text-muted">don&apos;t.</span></Command.Item>
                  </Command.Group>
                </Command.List>
                <div className="flex justify-between border-t-2 border-ink px-4 py-2 font-mono text-[10px] text-muted">
                  <span>↑↓ navigate · ↵ run</span>
                  <span>prefer clicking? the navbar works too 😉</span>
                </div>
              </Command>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            className="fixed inset-x-0 bottom-20 z-[70] mx-auto w-[90vw] max-w-md rounded-lg border-2 border-ink bg-yellow-tint text-ink px-4 py-3 text-center font-mono text-sm font-bold shadow-hard md:bottom-6"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
