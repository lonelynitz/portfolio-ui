"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { useRef } from "react";
import { buttonVariants } from "@/components/ui/button";
import { LinkedinIcon } from "@/components/site/icons";
import { MotionLink } from "@/components/site/motion-link";
import { AuroraBackground } from "@/components/site/aurora-background";
import { RotatingText } from "@/components/site/rotating-text";
import { TechShowcase } from "@/components/site/tech-showcase";
import { cn } from "@/lib/utils";

const ROLES = [
  "Full Stack Developer",
  "MERN Stack Engineer",
  "Next.js Developer",
  "API & Database Specialist",
];

const SOCIALS = [
  {
    href: "https://www.linkedin.com/in/vasanth-murugesan-m",
    label: "LinkedIn",
    icon: LinkedinIcon,
  },
  { href: "mailto:vasanthmurugesan47@gmail.com", label: "Email", icon: Mail },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pt-28 pb-16"
    >
      <AuroraBackground />
      <TechShowcase containerRef={sectionRef} />

      <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          Available for new opportunities
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="gradient-text text-balance text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl"
        >
          Vasanth Murugesan
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-4 text-xl font-medium tracking-tight sm:text-2xl"
        >
          <RotatingText words={ROLES} />
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-6 max-w-2xl text-balance text-lg text-muted-foreground sm:text-xl"
        >
          Building production{" "}
          <span className="text-foreground">MERN</span> and{" "}
          <span className="text-foreground">Next.js</span> applications for
          2.7+ years — strong in{" "}
          <span className="text-foreground">TypeScript</span>, REST API
          design, and PostgreSQL performance, with hands-on experience in
          Redis, RBAC, JWT auth, and Docker deployments.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <MotionLink
            href="#projects"
            className={cn(buttonVariants({ size: "lg" }), "cursor-pointer rounded-full gap-1.5")}
          >
            View my work <ArrowUpRight className="h-4 w-4" />
          </MotionLink>
          <MotionLink
            href="#contact"
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "cursor-pointer rounded-full"
            )}
          >
            Get in touch
          </MotionLink>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-12 flex items-center gap-4"
        >
          {SOCIALS.map(({ href, label, icon: Icon }) => (
            <MotionLink
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              whileHover={{ scale: 1.1, rotate: 6 }}
              whileTap={{ scale: 0.92 }}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors duration-200 hover:border-primary/50 hover:text-foreground cursor-pointer"
            >
              <Icon className="h-5 w-5" />
            </MotionLink>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground cursor-pointer"
      >
        <ArrowDown className="h-4 w-4" />
      </motion.a>
    </section>
  );
}
