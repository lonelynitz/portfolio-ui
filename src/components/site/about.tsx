import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/site/fade-in";
import { TiltCard } from "@/components/site/tilt-card";

const SKILLS = [
  "React.js",
  "Next.js",
  "Node.js",
  "TypeScript",
  "JavaScript (ES6+)",
  "PostgreSQL",
  "REST APIs",
  "Remix",
  "Redux",
  "Express.js",
  "MongoDB",
  "MySQL",
  "Redis",
  "Tailwind CSS",
  "Prisma",
  "Zod",
  "GraphQL",
  "JWT",
  "Apache Kafka",
  "Jest",
  "Playwright",
  "Cypress",
  "Git",
  "GitLab CI/CD",
  "Docker",
  "AWS (EC2, S3, Lambda)",
];

const STATS = [
  { value: "2.7+", label: "Years experience" },
  { value: "75%", label: "Query cost reduction" },
  { value: "3", label: "Production teams" },
];

export function About() {
  return (
    <section id="about" className="px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <FadeIn>
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            About me
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            I build products that feel as good as they look.
          </h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Full Stack Developer with 2.7 years building production MERN and
            Next.js applications. Strong in TypeScript, REST API design, and
            PostgreSQL optimization — including a 75% reduction in query
            costs at FR8 Logistics. Experienced with Redis caching, RBAC, JWT
            authentication, and Docker-based deployments, and comfortable
            owning features end-to-end across frontend and backend.
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="mt-10 grid grid-cols-3 gap-4 sm:gap-8">
            {STATS.map((stat) => (
              <TiltCard
                key={stat.label}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="relative overflow-hidden rounded-2xl border border-border bg-card/40 p-4 text-center sm:p-6"
              >
                <p className="relative font-heading text-2xl font-semibold sm:text-3xl">
                  {stat.value}
                </p>
                <p className="relative mt-1 text-xs text-muted-foreground sm:text-sm">
                  {stat.label}
                </p>
              </TiltCard>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div className="mt-10">
            <p className="mb-4 text-sm font-medium text-muted-foreground">
              Tech I work with
            </p>
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="rounded-full px-3 py-1 text-sm font-normal"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
