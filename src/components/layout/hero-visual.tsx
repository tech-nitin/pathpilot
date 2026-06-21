"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  Target,
  BarChart3,
  Sparkles,
} from "lucide-react";

export default function HeroVisual() {
  return (
    <div className="relative hidden lg:flex items-center justify-center">

      {/* Background Glow */}

      <div
        className="
        absolute
        h-[380px]
        w-[380px]
        rounded-full
        bg-violet-600/20
        blur-[120px]
        "
      />

      {/* Ring 1 */}

      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
        absolute
        h-[500px]
        w-[500px]
        rounded-full
        border
        border-violet-500/10
        "
      />

      {/* Ring 2 */}

      <motion.div
        animate={{ rotate: -360 }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
        absolute
        h-[420px]
        w-[420px]
        rounded-full
        border
        border-blue-500/10
        "
      />

      {/* Floating Briefcase */}

      <motion.div
        animate={{ y: [-12, 12, -12] }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        className="absolute left-0 top-10"
      >
        <div className="rounded-2xl bg-violet-500/10 p-4">

          <Briefcase className="text-violet-400" />

        </div>

      </motion.div>

      {/* Floating Analytics */}

      <motion.div
        animate={{ y: [10, -10, 10] }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="absolute right-0 top-28"
      >

        <div className="rounded-2xl bg-blue-500/10 p-4">

          <BarChart3 className="text-blue-400" />

        </div>

      </motion.div>

      {/* Floating Target */}

      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-10 right-10"
      >

        <Target
          size={60}
          className="text-violet-400/80"
        />

      </motion.div>

      {/* Main Card */}

      <motion.div
        animate={{
          y: [-8, 8, -8],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        whileHover={{
          scale: 1.02,
        }}
        className="
        relative
        w-[450px]

        rounded-3xl

        border

        border-violet-500/20

        bg-white/5

        p-8

        backdrop-blur-xl

        shadow-[0_0_50px_rgba(139,92,246,0.15)]
        "
      >

        <div className="mb-8 flex items-center justify-between">

          <p className="text-sm text-gray-400">

            🟢 Live Evaluation Preview

          </p>

          <Sparkles
            className="
            text-violet-400
            "
          />

        </div>

        <div className="flex items-center gap-8">

          {/* Score Circle */}

          <div
            className="
            flex
            h-36
            w-36

            items-center

            justify-center

            rounded-full

            bg-gradient-to-br

            from-violet-500

            to-blue-500

            p-2
            "
          >

            <div
              className="
              flex

              h-full

              w-full

              flex-col

              items-center

              justify-center

              rounded-full

              bg-[#050816]
              "
            >

              <h2 className="text-5xl font-bold">

                84

              </h2>

              <p className="text-gray-400">

                /100

              </p>

            </div>

          </div>

          <div>

            <h3
              className="
              text-2xl

              font-bold

              text-green-400
              "
            >

              Highly Recommended

            </h3>

            <p className="mt-2 text-gray-400">

              Strong overall fit.

            </p>

          </div>

        </div>

        <div className="mt-10 space-y-6">

          <Metric
            title="Learning"
            width="90%"
          />

          <Metric
            title="Interest"
            width="82%"
          />

          <Metric
            title="Stipend"
            width="74%"
          />

        </div>

      </motion.div>

    </div>
  );
}

function Metric({
  title,
  width,
}: {
  title: string;
  width: string;
}) {
  return (
    <div>

      <div className="mb-2 flex justify-between">

        <span>

          {title}

        </span>

      </div>

      <div
        className="
        h-2

        rounded-full

        bg-white/10
        "
      >

        <motion.div
          initial={{
            width: 0,
          }}
          animate={{
            width,
          }}
          transition={{
            duration: 1.2,
          }}
          className="
          h-2

          rounded-full

          bg-gradient-to-r

          from-violet-500

          to-blue-500
          "
        />

      </div>

    </div>
  );
}