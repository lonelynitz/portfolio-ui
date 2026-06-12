"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Braces, Cpu, Database, GitBranch, Server, Terminal } from "lucide-react";
import { type LucideIcon } from "lucide-react";
import { type RefObject } from "react";

const CODE_LINES: { indent: number; content: { t: string; c?: string }[] }[] = [
  {
    indent: 0,
    content: [
      { t: "const", c: "text-pink-400" },
      { t: " developer = {" },
    ],
  },
  {
    indent: 1,
    content: [
      { t: "name", c: "text-sky-300" },
      { t: ": " },
      { t: "'Vasanth Murugesan'", c: "text-emerald-400" },
      { t: "," },
    ],
  },
  {
    indent: 1,
    content: [
      { t: "role", c: "text-sky-300" },
      { t: ": " },
      { t: "'Full Stack Developer'", c: "text-emerald-400" },
      { t: "," },
    ],
  },
  {
    indent: 1,
    content: [
      { t: "stack", c: "text-sky-300" },
      { t: ": [" },
      { t: "'Next.js'", c: "text-emerald-400" },
      { t: ", " },
      { t: "'Node.js'", c: "text-emerald-400" },
      { t: ", " },
      { t: "'PostgreSQL'", c: "text-emerald-400" },
      { t: "]," },
    ],
  },
  {
    indent: 1,
    content: [
      { t: "available", c: "text-sky-300" },
      { t: ": " },
      { t: "true", c: "text-orange-400" },
    ],
  },
  { indent: 0, content: [{ t: "};" }] },
];

const TECH_ICONS: {
  icon: LucideIcon;
  className: string;
  depthFactor: number;
  floatDelay: number;
}[] = [
  { icon: Braces, className: "top-[2%] left-[6%]", depthFactor: 1.4, floatDelay: 0 },
  { icon: Database, className: "top-[16%] right-[2%]", depthFactor: 0.8, floatDelay: 0.4 },
  { icon: Server, className: "bottom-[16%] left-[0%]", depthFactor: 1.1, floatDelay: 0.8 },
  { icon: GitBranch, className: "bottom-[4%] right-[10%]", depthFactor: 0.6, floatDelay: 1.2 },
  { icon: Cpu, className: "top-[44%] left-[-6%]", depthFactor: 1.6, floatDelay: 1.6 },
  { icon: Terminal, className: "top-[40%] right-[-6%]", depthFactor: 1.0, floatDelay: 0.2 },
];

function FloatingIcon({
  icon: Icon,
  className,
  depthFactor,
  floatDelay,
  scrollYProgress,
  reduceMotion,
}: {
  icon: LucideIcon;
  className: string;
  depthFactor: number;
  floatDelay: number;
  scrollYProgress: MotionValue<number>;
  reduceMotion: boolean;
}) {
  const y = useTransform(scrollYProgress, [0, 1], [0, -160 * depthFactor]);

  return (
    <motion.div style={{ y: reduceMotion ? 0 : y }} className={`absolute ${className}`}>
      <motion.div
        animate={
          reduceMotion
            ? undefined
            : { y: [0, -14, 0], rotate: [0, 6, -6, 0] }
        }
        transition={{
          duration: 5 + floatDelay,
          repeat: Infinity,
          ease: "easeInOut",
          delay: floatDelay,
        }}
        className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-primary shadow-lg shadow-black/30 backdrop-blur-md"
      >
        <Icon className="h-5 w-5" />
      </motion.div>
    </motion.div>
  );
}

export function TechShowcase({
  containerRef,
}: {
  containerRef: RefObject<HTMLElement | null>;
}) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, -6]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="pointer-events-none absolute right-[-2rem] top-1/2 hidden h-[26rem] w-[26rem] -translate-y-1/2 lg:block xl:right-8">
      <motion.div
        style={{
          y: shouldReduceMotion ? 0 : y,
          rotate: shouldReduceMotion ? 0 : rotate,
          opacity,
        }}
        className="relative h-full w-full"
      >
        {TECH_ICONS.map((item) => (
          <FloatingIcon
            key={item.className}
            icon={item.icon}
            className={item.className}
            depthFactor={item.depthFactor}
            floatDelay={item.floatDelay}
            scrollYProgress={scrollYProgress}
            reduceMotion={!!shouldReduceMotion}
          />
        ))}

        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: -6 }}
          animate={{
            opacity: 1,
            scale: 1,
            rotate: -6,
            y: shouldReduceMotion ? 0 : [0, -14, 0],
          }}
          transition={{
            opacity: { duration: 0.8, delay: 0.4 },
            scale: { duration: 0.8, delay: 0.4 },
            y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
          }}
          style={{ transformStyle: "preserve-3d", transformPerspective: 1000 }}
          className="absolute left-1/2 top-1/2 w-80 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl shadow-black/40 backdrop-blur-xl"
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent" />
          <div className="pointer-events-none absolute -inset-1 bg-gradient-to-tr from-primary/20 via-transparent to-purple-500/20 opacity-60 blur-xl" />

          <div className="relative flex items-center gap-1.5 border-b border-white/10 bg-white/5 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
            <span className="ml-2 text-xs text-white/40">portfolio.tsx</span>
          </div>
          <div className="relative space-y-1.5 p-4 font-mono text-[11px] leading-relaxed">
            {CODE_LINES.map((line, i) => (
              <div key={i} style={{ paddingLeft: `${line.indent}rem` }}>
                {line.content.map((seg, j) => (
                  <span key={j} className={seg.c ?? "text-white/70"}>
                    {seg.t}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
