"use client";

import { motion } from "framer-motion";

const particles = [
  { top: "12%", left: "20%", size: 6 },
  { top: "22%", left: "75%", size: 8 },
  { top: "35%", left: "60%", size: 5 },
  { top: "48%", left: "15%", size: 7 },
  { top: "60%", left: "45%", size: 6 },
  { top: "70%", left: "80%", size: 9 },
  { top: "18%", left: "42%", size: 5 },
  { top: "78%", left: "30%", size: 7 },
  { top: "50%", left: "90%", size: 6 },
  { top: "82%", left: "65%", size: 8 },
  { top: "30%", left: "8%", size: 5 },
  { top: "88%", left: "50%", size: 7 },
];

export default function HeroParticles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((particle, i) => (
       <motion.div
  key={i}

  animate={{
    y: [-30, 30, -30],
    opacity: [0.3, 1, 0.3],
  }}

  transition={{
    duration: 4 + i,
    repeat: Infinity,
  }}

  className="
  absolute
  rounded-full
  bg-violet-500/70
  "

  style={{
    top: particle.top,
    left: particle.left,
    width: particle.size,
    height: particle.size,
  }}
/>
      ))}
    </div>
  );
}
