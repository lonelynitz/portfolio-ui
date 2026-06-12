import { ArrowUpRight, Mail } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { FadeIn } from "@/components/site/fade-in";
import { LinkedinIcon } from "@/components/site/icons";
import { MotionLink } from "@/components/site/motion-link";
import { TiltCard } from "@/components/site/tilt-card";
import { cn } from "@/lib/utils";

const EMAIL = "vasanthmurugesan47@gmail.com";

const SOCIALS = [
  {
    href: "https://www.linkedin.com/in/vasanth-murugesan-m",
    label: "LinkedIn",
    icon: LinkedinIcon,
  },
];

export function Contact() {
  return (
    <section id="contact" className="px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <FadeIn>
          <TiltCard className="relative overflow-hidden rounded-3xl border border-border bg-card/40 px-6 py-16 text-center sm:px-12 sm:py-24">
            <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[100px]" />

            <p className="relative text-sm font-medium uppercase tracking-widest text-primary">
              Get in touch
            </p>
            <h2 className="relative mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
              Let&apos;s build something great together.
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-balance text-muted-foreground">
              I&apos;m currently open to new opportunities and freelance
              projects. Whether you have a question or just want to say hi,
              my inbox is always open.
            </p>

            <div className="relative mt-10 flex flex-wrap items-center justify-center gap-3">
              <MotionLink
                href={`mailto:${EMAIL}`}
                className={cn(buttonVariants({ size: "lg" }), "cursor-pointer rounded-full gap-1.5")}
              >
                Say hello <ArrowUpRight className="h-4 w-4" />
              </MotionLink>
              <MotionLink
                href={`mailto:${EMAIL}`}
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "cursor-pointer rounded-full gap-1.5"
                )}
              >
                <Mail className="h-4 w-4" />
                {EMAIL}
              </MotionLink>
            </div>

            <div className="relative mt-10 flex items-center justify-center gap-4">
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
            </div>
          </TiltCard>
        </FadeIn>
      </div>
    </section>
  );
}
