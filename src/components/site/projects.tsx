"use client";

import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/site/fade-in";
import { TiltCard } from "@/components/site/tilt-card";

const PROJECTS = [
  {
    title: "ERP Management System",
    subtitle: "Internal Tool — Joseph Engineering Service (VerBronnen)",
    description:
      "An internal ERP platform for user, role, department, and reporting management, replacing manual workflows across teams. Built REST APIs with Node.js, Express, and Prisma over PostgreSQL with role-based access control. Improved frontend performance with React Query caching and enforced type-safe forms with Zod.",
    tags: ["Next.js", "Node.js", "Prisma", "PostgreSQL", "RBAC", "Zod"],
    gradient: "from-blue-500/30 via-indigo-500/20 to-transparent",
  },
  {
    title: "Grow App",
    subtitle: "Internal Employee Platform — FR8 Logistics",
    description:
      "Built and scaled an internal logistics platform using Next.js, React, PostgreSQL, and GraphQL to streamline operations. Optimized SQL queries to cut query costs by 75% and prevent crashes under load, built a real-time chat app with Frappe + Python, and adopted Effect-TS for type-safe error handling.",
    tags: ["Next.js", "GraphQL", "PostgreSQL", "Tailwind CSS", "Effect-TS"],
    gradient: "from-purple-500/30 via-fuchsia-500/20 to-transparent",
  },
];

export function Projects() {
  return (
    <section id="projects" className="px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <FadeIn>
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Selected work
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Projects I&apos;m proud of
          </h2>
        </FadeIn>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <FadeIn key={project.title} delay={0.05 * i}>
              <TiltCard
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card/40 p-6"
              >
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                />
                <div className="relative flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium uppercase tracking-wide text-primary">
                      {project.subtitle}
                    </p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 group-hover:border-primary/50 group-hover:text-foreground group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="relative mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="rounded-full border-border/80 px-3 py-1 text-xs font-normal text-muted-foreground"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </TiltCard>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
