"use client";

import { ThemeProvider } from "next-themes";
import CustomCursor from "./CustomCursor";
import { createContext, useCallback, useContext, useEffect, useState } from "react";

type PaletteCtx = { open: boolean; setOpen: (v: boolean) => void; toggle: () => void };
const PaletteContext = createContext<PaletteCtx>({ open: false, setOpen: () => {}, toggle: () => {} });
export const usePalette = () => useContext(PaletteContext);

export default function Providers({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const toggle = useCallback(() => setOpen((o) => !o), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggle();
      }
    };
    window.addEventListener("keydown", onKey);
    // easter egg for devs who open DevTools
    console.log(
      "%c☕ Hey, fellow dev!%c\nYou opened DevTools on a portfolio. That's exactly the curiosity I like.\nLet's talk over chai → ishantmadaan123@gmail.com\nPS: try Ctrl/⌘+K and type 'sudo hire ishant'",
      "font-size:20px;font-weight:bold;color:#2f5bff",
      "font-size:13px;color:#ff2e88"
    );
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle]);

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <PaletteContext.Provider value={{ open, setOpen, toggle }}>
        {children}
        <CustomCursor />
      </PaletteContext.Provider>
    </ThemeProvider>
  );
}
