import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Providers from "../components/Providers";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Ishant Madaan — builder, system design nerd, startup brain",
  description:
    "Portfolio of Ishant Madaan: incoming SDE intern at Razorpay, ex-research intern at IIT Patna, patent holder (RetinoView), startup builder. Let's talk over chai.",
  openGraph: {
    title: "Ishant Madaan",
    description: "Builder · System design nerd · Startup brain · Let's talk over chai ☕",
    images: ["/me.jpeg"],
  },
  icons: { icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>☕</text></svg>" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b12" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${mono.variable}`}>
      <body className="font-display">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
