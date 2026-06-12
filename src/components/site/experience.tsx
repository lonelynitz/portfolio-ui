import { Award, Cloud, Code2, TestTube2 } from "lucide-react";
import { FadeIn } from "@/components/site/fade-in";
import { TiltCard } from "@/components/site/tilt-card";

const EXPERIENCE = [
  {
    role: "Web Developer",
    company: "Joseph Engineering Service (VerBronnen)",
    period: "Nov 2025 — Mar 2026",
    description:
      "Built an internal ERP platform for user, role, department, and reporting management with RBAC-secured REST APIs (Node.js, Express, Prisma, PostgreSQL), React Query caching, and Zod-validated forms. Owned staging and production deployments.",
  },
  {
    role: "Web Developer",
    company: "FR8 Logistics",
    period: "Jun 2024 — Oct 2025",
    description:
      "Built and scaled the 'Grow App' internal logistics platform with Next.js, React, PostgreSQL, and GraphQL. Reduced query costs by 75%, built a real-time chat app with Frappe + Python, standardized UI with Tailwind CSS, and adopted Effect-TS for type-safe error handling.",
  },
  {
    role: "Software Developer Intern",
    company: "FR8 Logistics",
    period: "Sep 2023 — May 2024 · 9 months",
    description:
      "Contributed to full-stack development with React.js, Next.js, Express.js, and PostgreSQL. Collaborated in Agile sprints, managing issue tracking and code merges via GitLab, and helped debug and test for code quality.",
  },
];

const FOCUS_AREAS = [
  {
    icon: Code2,
    title: "Frontend & Full Stack",
    description:
      "React, Next.js, Remix, Redux, and TypeScript for building fast, type-safe interfaces end-to-end.",
  },
  {
    icon: Cloud,
    title: "APIs & Databases",
    description:
      "Node.js, Express, GraphQL, Prisma, PostgreSQL, MongoDB, MySQL, and Redis caching for scalable data layers.",
  },
  {
    icon: TestTube2,
    title: "Testing & Quality",
    description:
      "Jest, Playwright, and Cypress for confident releases, plus Zod and Effect-TS for type-safe validation.",
  },
  {
    icon: Award,
    title: "DevOps & Cloud",
    description:
      "Docker, GitLab CI/CD, and AWS (EC2, S3, Lambda) for reliable deployments — backed by AWS Cloud Practitioner and Docker Fundamentals certifications.",
  },
];

const EDUCATION = [
  {
    title: "B.Sc. Computer Science",
    place: "Sri Ramakrishna College of Arts & Science, Coimbatore",
    period: "2020 — 2023",
  },
  {
    title: "HSC & SSLC",
    place: "St. Mary's Matriculation Higher Secondary School, Salem",
    period: "",
  },
];

const CERTIFICATIONS = [
  {
    title: "Docker Fundamentals",
    place: "KodeKloud",
    period: "2026",
  },
  {
    title: "AWS Cloud Practitioner Essentials",
    place: "AWS",
    period: "2026",
  },
];

export function Experience() {
  return (
    <section id="skills" className="px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <FadeIn>
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Experience
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Where I&apos;ve worked
          </h2>
        </FadeIn>

        <div className="mt-12 space-y-6">
          {EXPERIENCE.map((item, i) => (
            <FadeIn key={item.role + item.period} delay={0.05 * i}>
              <div className="flex flex-col gap-2 border-b border-border pb-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <div className="sm:basis-1/3">
                  <h3 className="text-lg font-semibold">{item.role}</h3>
                  <p className="text-sm text-primary">{item.company}</p>
                </div>
                <p className="shrink-0 text-sm text-muted-foreground sm:order-3 sm:text-right">
                  {item.period}
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground sm:order-2 sm:basis-1/2">
                  {item.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2}>
          <h3 className="mt-20 text-2xl font-semibold tracking-tight">
            What I focus on
          </h3>
        </FadeIn>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {FOCUS_AREAS.map((area, i) => (
            <FadeIn key={area.title} delay={0.05 * i}>
              <TiltCard
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="relative flex h-full gap-4 overflow-hidden rounded-2xl border border-border bg-card/40 p-6"
              >
                <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <area.icon className="h-5 w-5" />
                </div>
                <div className="relative">
                  <h4 className="font-semibold">{area.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {area.description}
                  </p>
                </div>
              </TiltCard>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2}>
          <h3 className="mt-20 text-2xl font-semibold tracking-tight">
            Education &amp; Certifications
          </h3>
        </FadeIn>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[...EDUCATION, ...CERTIFICATIONS].map((item, i) => (
            <FadeIn key={item.title} delay={0.05 * i}>
              <TiltCard
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="relative flex h-full flex-col justify-between gap-2 overflow-hidden rounded-2xl border border-border bg-card/40 p-6"
              >
                <div className="relative">
                  <h4 className="font-semibold">{item.title}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">{item.place}</p>
                </div>
                {item.period && (
                  <p className="relative text-xs text-primary">{item.period}</p>
                )}
              </TiltCard>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
