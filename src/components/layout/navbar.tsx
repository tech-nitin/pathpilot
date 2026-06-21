"use client";

import Link from "next/link";
import { Compass } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050816]/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <Compass className="h-6 w-6 text-violet-400" />

          <h1 className="text-xl font-bold">PathPilot</h1>
        </div>

        <nav className="hidden gap-8 md:flex">
          <Link
            href="#how-it-works"
            className="
text-gray-400

transition-colors

duration-300

hover:text-violet-400
"
          >
            How It Works
          </Link>
        </nav>

        <a
          href="https://digitalheroesco.com"
          target="_blank"
          className="rounded-xl border border-violet-500/40 px-4 py-2 text-sm font-medium transition hover:scale-105"
        >
          Built for Digital Heroes
        </a>
      </div>
    </header>
  );
}
