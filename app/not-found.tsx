import Link from "next/link";
import { memes } from "../content/memes";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-4">
      <div className="card max-w-md p-8 text-center">
        <p className="font-mono text-7xl font-bold text-magenta">404</p>
        <p className="mt-4 text-xl font-bold">{memes.notFound}</p>
        <p className="mt-2 font-mono text-sm text-muted">GET /this-page → upstream busy sipping</p>
        <Link href="/" className="btn mt-6 bg-yellow-tint text-ink">cd ~ (take me home)</Link>
      </div>
    </main>
  );
}
