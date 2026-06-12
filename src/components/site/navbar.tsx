"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { MotionLink } from "@/components/site/motion-link";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <div
        className={cn(
          "mx-auto flex max-w-4xl items-center justify-between rounded-full border border-border px-4 py-2.5 transition-colors duration-300",
          scrolled
            ? "bg-background/80 backdrop-blur-md shadow-lg shadow-black/20"
            : "bg-background/40 backdrop-blur-sm"
        )}
      >
        <a
          href="#top"
          className="font-heading text-sm font-semibold tracking-tight text-foreground cursor-pointer"
        >
          Vasanth<span className="text-primary">.</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <MotionLink
              key={link.href}
              href={link.href}
              whileHover={{ y: -1 }}
              whileTap={{ y: 0, scale: 0.97 }}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground hover:bg-secondary cursor-pointer"
            >
              {link.label}
            </MotionLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <MotionLink
            href="#contact"
            className={cn(buttonVariants({ size: "sm" }), "cursor-pointer rounded-full")}
          >
            Let&apos;s talk
          </MotionLink>
        </div>

        <motion.button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          className="flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors duration-200 hover:bg-secondary cursor-pointer md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </motion.button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 flex max-w-4xl flex-col gap-1 rounded-2xl border border-border bg-background/95 p-3 backdrop-blur-md md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <MotionLink
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                whileTap={{ scale: 0.98 }}
                className="rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground hover:bg-secondary cursor-pointer"
              >
                {link.label}
              </MotionLink>
            ))}
            <MotionLink
              href="#contact"
              onClick={() => setOpen(false)}
              whileTap={{ scale: 0.98 }}
              className="mt-1 rounded-xl bg-primary px-4 py-3 text-center text-sm font-medium text-primary-foreground cursor-pointer"
            >
              Let&apos;s talk
            </MotionLink>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
