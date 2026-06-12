"use client";

import { motion, useReducedMotion } from "framer-motion";

export function AuroraBackground() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute left-1/2 top-0 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 60, -40, 0],
                y: [0, 40, -20, 0],
                scale: [1, 1.1, 0.95, 1],
              }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 h-[24rem] w-[24rem] translate-x-1/3 translate-y-1/3 rounded-full bg-indigo-500/15 blur-[100px]"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, -50, 30, 0],
                y: [0, -30, 20, 0],
                scale: [1, 0.9, 1.05, 1],
              }
        }
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-0 top-1/3 h-[20rem] w-[20rem] -translate-x-1/2 rounded-full bg-violet-500/10 blur-[110px]"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 40, -20, 0],
                y: [0, 30, -30, 0],
              }
        }
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
    </div>
  );
}
