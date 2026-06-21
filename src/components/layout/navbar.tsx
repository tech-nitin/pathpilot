"use client";

import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050816]/70 backdrop-blur-xl">

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        {/* Logo */}

        <div className="flex items-center gap-3">

          <Image
            src="/logo.png"
            alt="PathPilot Logo"
            width={36}
            height={36}
            priority
            className="object-contain"
          />

          <h1 className="text-xl font-bold">
            PathPilot
          </h1>

        </div>

        {/* Navigation */}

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

          <Link
            href="#evaluator"
            className="
            text-gray-400
            transition-colors
            duration-300
            hover:text-violet-400
            "
          >
            Evaluate
          </Link>

          <Link
            href="#footer"
            className="
            text-gray-400
            transition-colors
            duration-300
            hover:text-violet-400
            "
          >
            Contact
          </Link>

        </nav>

        {/* Right Button */}

        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noopener noreferrer"
          className="
          rounded-xl
          border
          border-violet-500/40
          px-4
          py-2
          text-sm
          font-medium
          transition
          hover:scale-105
          "
        >
          Built for Digital Heroes
        </a>

      </div>

    </header>
  );
}