"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

import HeroVisual from "./hero-visual";
import HeroParticles from "./hero-particles";

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden">
      <HeroParticles />

      {/* Background glow */}

      <div className="absolute inset-0 -z-10">
        <div
          className="
          absolute
          top-20
          left-20
          h-72
          w-72
          rounded-full
          bg-violet-600/20
          blur-[120px]
          "
        />

        <div
          className="
          absolute
          bottom-0
          right-0
          h-72
          w-72
          rounded-full
          bg-blue-600/20
          blur-[120px]
          "
        />
      </div>

      <div
        className="
        mx-auto
        grid
        min-h-[90vh] lg:min-h-[80vh]
        max-w-7xl
        items-center
        gap-28
        px-6
        lg:grid-cols-[1.2fr_1fr]
        "
      >
        {/* Left */}

        <div className="max-w-3xl">
          <motion.div
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
            }}
          >
            <div
              className="
              mb-6
              flex
              w-fit
              items-center
              gap-2
              rounded-full
              border
              border-violet-500/30
              bg-violet-500/10
              px-4
              py-2
              "
            >
              <Sparkles
                className="
                h-4
                w-4
                text-violet-400
                "
              />

              <span
                className="
                text-sm
                text-violet-300
                "
              >
                Smart Career Decisions
              </span>
            </div>

            <h1
              className="
              text-4xl sm:text-5xl md:text-7xl
              font-bold
              leading-tight
              "
            >
              Evaluate
              <span
                className="
                bg-gradient-to-r
                from-violet-400
                to-blue-400
                bg-clip-text
                text-transparent
                "
              >
                {" "}
                Internships{" "}
              </span>
              Better.
            </h1>

            <p
              className="
              mt-6
              max-w-2xl
              text-base sm:text-lg
              text-gray-400
              "
            >
              Stop guessing your career decisions. PathPilot helps students
              evaluate opportunities using data-driven scoring and actionable
              recommendations.
            </p>

            <div className="mt-10">
              <a
                href="#evaluator"
                className="
                inline-flex
                items-center
                gap-2
                rounded-xl
                bg-violet-600
                px-6
                py-3
                font-medium

                transition-all
                duration-300

                hover:scale-105
                hover:bg-violet-700

                hover:shadow-[0_0_30px_rgba(139,92,246,0.35)]
                "
              >
                Start Evaluating
                <ArrowRight size={18} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right */}

        <HeroVisual />
      </div>
    </section>
  );
}
