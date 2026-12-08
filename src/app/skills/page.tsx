
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Database,
  Gauge,
  GitBranch,
  Layers3,
  Lightbulb,
  MessageSquareCode,
  Palette,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
  Target,
  TestTube2,
  Users,
  Workflow,
  Wrench,
} from "lucide-react";

import FadeIn from "@/components/animations/FadeIn";

const highlights = [
  {
    value: "5+",
    label: "Years of frontend experience",
    description: "Building and maintaining web applications.",
    icon: BriefcaseBusiness,
  },
  {
    value: "60%",
    label: "Performance improvement",
    description: "Achieved on the FundsDB project.",
    icon: Gauge,
  },
  {
    value: "40+",
    label: "Freshers trained",
    description: "React.js and frontend development training.",
    icon: Users,
  },
  {
    value: "5",
    label: "Member frontend team led",
    description: "Contributing to refactoring and scaling applications.",
    icon: GitBranch,
  },
];

const professionalStrengths = [
  {
    icon: Layers3,
    title: "Scalable Frontend Architecture",
    description:
      "Building reusable React components, structured applications and maintainable frontend architectures that support long-term growth.",
    tag: "Architecture",
  },
  {
    icon: BrainCircuit,
    title: "AI-Powered Applications",
    description:
      "Hands-on experience developing AI/LLM-powered products, including multilingual conversational interfaces and multi-agent workflows.",
    tag: "AI & LLM",
  },
  {
    icon: Rocket,
    title: "Performance Optimization",
    description:
      "Improving application performance, optimizing rendering and creating responsive interfaces for better user experiences.",
    tag: "Optimization",
  },
  {
    icon: Workflow,
    title: "Application Migration",
    description:
      "Experience migrating a Bubble.io MVP to a scalable Next.js architecture using reusable components and REST API integration.",
    tag: "Modernization",
  },
  {
    icon: ShieldCheck,
    title: "Code Quality & Testing",
    description:
      "Writing and maintaining unit tests, debugging application issues and following practices that improve frontend reliability.",
    tag: "Quality",
  },
  {
    icon: Users,
    title: "Leadership & Collaboration",
    description:
      "Leading frontend development activities, mentoring developers, conducting training and collaborating with cross-functional teams.",
    tag: "Leadership",
  },
];

const skillCategories = [
  {
    title: "Languages",
    description: "Core languages for frontend and web development.",
    icon: Code2,
    skills: [
      "JavaScript (ES6+)",
      "TypeScript",
      "HTML5",
      "CSS3",
      "PHP",
    ],
    featured: true,
  },
  {
    title: "Frontend & Frameworks",
    description: "Building modern, scalable and interactive applications.",
    icon: Layers3,
    skills: [
      "React.js",
      "Next.js",
      "Remix",
      "React Router DOM",
      "TanStack Router",
    ],
    featured: true,
  },
  {
    title: "State & Data Management",
    description: "Managing application state and asynchronous data.",
    icon: Database,
    skills: [
      "Redux",
      "TanStack Query",
      "RESTful APIs",
      "Async Data Handling",
    ],
    featured: true,
  },
  {
    title: "UI & Styling",
    description: "Creating responsive and consistent user interfaces.",
    icon: Palette,
    skills: [
      "Tailwind CSS",
      "Material UI",
      "Bootstrap",
      "Shadcn/ui",
      "Responsive Web Design",
    ],
    featured: true,
  },
  {
    title: "React Development",
    description: "Component-driven development and maintainable code.",
    icon: MessageSquareCode,
    skills: [
      "React Hooks",
      "Functional Components",
      "Reusable Components",
      "Component Architecture",
      "State Management",
      "Cross-browser Compatibility",
    ],
    featured: false,
  },
  {
    title: "Testing",
    description: "Improving reliability through frontend testing.",
    icon: TestTube2,
    skills: [
      "Vitest",
      "Jest",
      "React Testing Library",
      "Unit Testing",
    ],
    featured: false,
  },
  {
    title: "Backend & Databases",
    description: "Working with backend technologies and data basics.",
    icon: Server,
    skills: [
      "Node.js (Basic)",
      "MySQL",
      "Firebase",
    ],
    featured: false,
  },
  {
    title: "Tools & Platforms",
    description: "Tools used throughout the development workflow.",
    icon: Wrench,
    skills: [
      "Git",
      "Azure DevOps",
      "Vercel",
      "Figma",
      "Bubble.io",
    ],
    featured: false,
  },
  {
    title: "AI-Assisted Development",
    description: "Using AI tools to support development productivity.",
    icon: BrainCircuit,
    skills: [
      "Claude Code",
      "GitHub Copilot",
      "ChatGPT",
      "Gemini",
    ],
    featured: false,
  },
  {
    title: "Development Practices",
    description: "Structured development and team collaboration.",
    icon: Workflow,
    skills: [
      "Agile / Scrum",
      "Code Reviews",
      "Debugging",
      "Version Control",
      "SDLC",
    ],
    featured: false,
  },
];

const engineeringPrinciples = [
  {
    number: "01",
    title: "Think in Components",
    description:
      "Build reusable, modular and maintainable interfaces instead of repeating code.",
  },
  {
    number: "02",
    title: "Focus on Performance",
    description:
      "Keep applications responsive, efficient and optimized for real-world users.",
  },
  {
    number: "03",
    title: "Build with Quality",
    description:
      "Prioritize clean code, testing, debugging and long-term maintainability.",
  },
  {
    number: "04",
    title: "Collaborate & Improve",
    description:
      "Share knowledge, support teammates and continuously improve development practices.",
  },
];

export default function SkillsPage() {
  return (
    <main className="relative overflow-hidden">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[var(--accent)]/10 blur-[120px]" />

      <div className="pointer-events-none absolute left-0 top-[40%] h-72 w-72 rounded-full bg-[var(--accent)]/5 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:py-28">

        {/* Hero */}
        <FadeIn>
          <section className="mb-20 max-w-3xl">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-4 py-2 text-sm font-medium text-[var(--accent)]">
              <Code2 size={15} />
              Skills & Professional Expertise
            </span>

            <h1 className="font-[var(--font-space-grotesk)] text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl">
              More than just
              <span className="mt-2 block text-[var(--accent)]">
                writing code.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--muted-foreground)] sm:text-lg">
              I&apos;m a frontend developer with 5+ years of experience
              building responsive and scalable web applications.
              I combine modern frontend technologies, problem-solving
              and a product-focused mindset to create meaningful
              digital experiences.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-4 py-2 text-sm font-medium text-[var(--accent)]">
                React.js
              </span>
              <span className="rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-4 py-2 text-sm font-medium text-[var(--accent)]">
                Next.js
              </span>
              <span className="rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-4 py-2 text-sm font-medium text-[var(--accent)]">
                TypeScript
              </span>
              <span className="rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-4 py-2 text-sm font-medium text-[var(--accent)]">
                AI-Powered Products
              </span>
            </div>
          </section>
        </FadeIn>

        {/* Career impact */}
        <section className="mb-20">
          <FadeIn>
            <div className="mb-8">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                Career Impact
              </span>

              <h2 className="mt-3 font-[var(--font-space-grotesk)] text-3xl font-bold text-[var(--foreground)] sm:text-4xl">
                Results that speak for themselves.
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--muted-foreground)]">
                Beyond technologies, I believe the value of development
                is reflected in the impact it creates.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <FadeIn key={item.label}>
                  <div className="group h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:shadow-xl sm:p-6">
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] transition-all duration-300 group-hover:bg-[var(--accent)] group-hover:text-white">
                      <Icon size={21} />
                    </div>

                    <h3 className="font-[var(--font-space-grotesk)] text-3xl font-bold text-[var(--foreground)]">
                      {item.value}
                    </h3>

                    <p className="mt-2 text-sm font-semibold text-[var(--foreground)]">
                      {item.label}
                    </p>

                    <p className="mt-2 text-xs leading-6 text-[var(--muted-foreground)]">
                      {item.description}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </section>

        {/* Professional edge */}
        <section className="mb-20">
          <FadeIn>
            <div className="mb-9">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                My Professional Edge
              </span>

              <h2 className="mt-3 font-[var(--font-space-grotesk)] text-3xl font-bold text-[var(--foreground)] sm:text-4xl">
                What I bring to the table.
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted-foreground)]">
                A combination of hands-on development experience,
                technical problem-solving and the ability to contribute
                beyond individual coding tasks.
              </p>
            </div>
          </FadeIn>

          <div className="grid gap-5 md:grid-cols-2">
            {professionalStrengths.map((item) => {
              const Icon = item.icon;

              return (
                <FadeIn key={item.title}>
                  <div className="group h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:shadow-xl sm:p-7">
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--accent)]/20 bg-[var(--accent-soft)] text-[var(--accent)] transition-all duration-300 group-hover:scale-105 group-hover:bg-[var(--accent)] group-hover:text-white">
                        <Icon size={22} />
                      </div>

                      <span className="rounded-full border border-[var(--border)] px-3 py-1 text-xs font-medium text-[var(--muted-foreground)]">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="font-[var(--font-space-grotesk)] text-xl font-semibold text-[var(--foreground)]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[var(--muted-foreground)]">
                      {item.description}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </section>

        {/* Technical stack */}
        <section className="mb-20">
          <FadeIn>
            <div className="mb-9">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                Technical Stack
              </span>

              <h2 className="mt-3 font-[var(--font-space-grotesk)] text-3xl font-bold text-[var(--foreground)] sm:text-4xl">
                Technologies I work with.
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted-foreground)]">
                My technical toolkit covers frontend frameworks,
                application architecture, UI development, testing
                and modern development tools.
              </p>
            </div>
          </FadeIn>

          <div className="grid gap-5 md:grid-cols-2">
            {skillCategories.map((category) => {
              const Icon = category.icon;

              return (
                <FadeIn key={category.title}>
                  <div
                    className={`group h-full rounded-2xl border bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7 ${
                      category.featured
                        ? "border-[var(--accent)]/30 hover:border-[var(--accent)]/60"
                        : "border-[var(--border)] hover:border-[var(--accent)]/40"
                    }`}
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--accent)]/20 bg-[var(--accent-soft)] text-[var(--accent)] transition-all duration-300 group-hover:bg-[var(--accent)] group-hover:text-white">
                        <Icon size={22} />
                      </div>

                      {category.featured && (
                        <span className="rounded-full border border-[var(--accent)]/20 bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent)]">
                          Core Skills
                        </span>
                      )}
                    </div>

                    <h3 className="font-[var(--font-space-grotesk)] text-xl font-semibold text-[var(--foreground)]">
                      {category.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
                      {category.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-xs font-medium text-[var(--foreground)] transition-all duration-300 hover:border-[var(--accent)]/40 hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] sm:text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </section>

        {/* Engineering mindset */}
        <section className="mb-20">
          <FadeIn>
            <div className="mb-9">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                Engineering Mindset
              </span>

              <h2 className="mt-3 font-[var(--font-space-grotesk)] text-3xl font-bold text-[var(--foreground)] sm:text-4xl">
                How I approach development.
              </h2>
            </div>
          </FadeIn>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {engineeringPrinciples.map((item) => (
              <FadeIn key={item.number}>
                <div className="group h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 hover:shadow-lg">
                  <span className="font-[var(--font-space-grotesk)] text-2xl font-bold text-[var(--accent)]/50">
                    {item.number}
                  </span>

                  <h3 className="mt-5 text-lg font-semibold text-[var(--foreground)]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[var(--muted-foreground)]">
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* CTA */}
        <FadeIn>
          <section className="rounded-3xl border border-[var(--accent)]/20 bg-[var(--accent-soft)]/40 p-8 text-center sm:p-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
              <Lightbulb size={26} />
            </div>

            <h2 className="mt-6 font-[var(--font-space-grotesk)] text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
              Let&apos;s build something impactful.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[var(--muted-foreground)]">
              I&apos;m always interested in challenging projects,
              innovative ideas and opportunities to create
              better digital experiences.
            </p>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[var(--accent)]/20"
            >
              Let&apos;s connect
              <ArrowUpRight size={17} />
            </Link>
          </section>
        </FadeIn>

      </div>
    </main>
  );
}
