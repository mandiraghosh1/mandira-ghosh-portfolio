
      
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Layers3,
  Gauge,
  Users,
  BriefcaseBusiness,
  GraduationCap,
  Award,
  Workflow,
} from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";

const highlights = [
  {
    value: "5+",
    label: "Years of Experience",
  },
  {
    value: "60%",
    label: "Performance Improvement",
  },
  {
    value: "40+",
    label: "Developers Trained",
  },
  {
    value: "5",
    label: "Team Members Led",
  },
];

const skills = [
  {
    icon: <Code2 size={21} />,
    title: "Languages",
    description: "Core programming technologies",
    items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "PHP"],
  },
  {
    icon: <Layers3 size={21} />,
    title: "Frontend & Frameworks",
    description: "Building modern web applications",
    items: ["React.js", "Next.js", "Remix", "React Router", "TanStack Router"],
  },
  {
    icon: <Workflow size={21} />,
    title: "State & Data Management",
    description: "Managing application data and workflows",
    items: ["Redux", "TanStack Query", "REST APIs", "Async Data Handling"],
  },
  {
    icon: <Gauge size={21} />,
    title: "UI & Styling",
    description: "Creating responsive user interfaces",
    items: [
      "Tailwind CSS",
      "Material UI",
      "Bootstrap",
      "Shadcn/ui",
      "Responsive Design",
    ],
  },
  {
    icon: <Code2 size={21} />,
    title: "Testing & Quality",
    description: "Writing reliable and maintainable code",
    items: ["Vitest", "Jest", "React Testing Library", "Unit Testing"],
  },
  {
    icon: <Workflow size={21} />,
    title: "Tools & Platforms",
    description: "Development and collaboration tools",
    items: [
      "Git",
      "Azure DevOps",
      "Vercel",
      "Figma",
      "Bubble.io",
      "Claude Code",
      "GitHub Copilot",
    ],
  },
];

const experiences = [
  {
    role: "Consultant Software Developer – Frontend Developer",
    company: "Invenics Services India Pvt. Ltd.",
    location: "Gurgaon, Haryana",
    duration: "Aug 2022 – Sep 2025",
    current: false,
    projects: [
      "Built responsive frontend interfaces for ClaimAI – ResearchQX, an AI-powered R&D tax claim platform using React.js, Material UI and Tailwind CSS.",
      "Led frontend development of Apna AI, a multilingual, multi-agent LLM chatbot application using Next.js and React.js.",
      "Migrated FundsDB from a Bubble.io no-code MVP to a scalable Next.js frontend architecture.",
      "Improved frontend performance by 60% and data-processing accuracy to 99.9% through application and architecture improvements.",
      "Led frontend development of FundsDB Admin Dashboard using Remix and React-based architecture.",
      "Mentored interns, trained 40+ freshers and led a 5-member frontend team.",
    ],
  },
  {
    role: "Web Designer & Developer",
    company: "M B Technosoft Consultants (P) Ltd.",
    location: "Howrah, West Bengal",
    duration: "Jan 2020 – Aug 2022",
    current: false,
    projects: [
      "Developed responsive web pages and application interfaces using HTML5, CSS3, Bootstrap, PHP and MySQL.",
      "Implemented responsive layouts for desktop, tablet and mobile experiences.",
      "Handled website management and deployment-related tasks using Bluehost hosting.",
    ],
  },
];

const certifications = [
  {
    title: "React – The Complete Guide 2024",
    provider: "Udemy",
    date: "September 2024",
    description: "Including Next.js and Redux",
  },
  {
    title: "Claude Code – The Practical Guide",
    provider: "Udemy",
    date: "August 2026",
    description: "AI-assisted development",
  },
];

export default function AboutPage() {
  return (
   
    <main className="relative overflow-hidden">

      {/* Background Glow */}
      <div
        className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full blur-3xl"
        style={{ background: "var(--accent-soft)" }}
      />

      <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8">

        {/* ================================= */}
        {/* ABOUT INTRODUCTION */}
        {/* ================================= */}

        <section className="relative">
          <FadeIn>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              <span className="text-sm text-[var(--muted-foreground)]">
                Get to know me
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
              About Me
            </p>

            <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Turning ideas into
              <span className="text-[var(--accent)]">
                {" "}meaningful digital experiences.
              </span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16">

              <div className="space-y-5 text-base leading-8 text-[var(--muted-foreground)]">
                <p>
                  Hi, I&apos;m <span className="font-semibold text-[var(--foreground)]">Mandira Ghosh</span>,
                  a Frontend Developer with 5+ years of experience building
                  responsive, scalable and user-friendly web applications.
                </p>

                <p>
                  My expertise lies in React.js, Next.js, JavaScript and
                  TypeScript. I enjoy creating reusable component architectures,
                  developing intuitive user interfaces, integrating REST APIs
                  and optimizing application performance.
                </p>

                <p>
                  Throughout my professional journey, I have worked on diverse
                  projects, including AI-powered applications, multilingual
                  chatbot platforms, administrative dashboards and application
                  migrations from Bubble.io to Next.js.
                </p>

                <p>
                  Beyond writing code, I have experience mentoring developers,
                  conducting technical training, collaborating with
                  cross-functional teams and contributing to frontend
                  architecture decisions.
                </p>

                <p>
                  I believe great frontend development is about more than
                  making things look good. It is about building experiences
                  that are accessible, performant, maintainable and enjoyable
                  to use.
                </p>
              </div>

              {/* Professional Snapshot */}
              
              <div className="h-fit rounded-2xl border border-[var(--accent)]/40 bg-[var(--surface)] p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 hover:shadow-lg">
                <h3 className="text-lg font-semibold">
                  A little more about me
                </h3>

                <div className="mt-6 space-y-5">

                  <div>
                    <p className="text-xs uppercase tracking-wider text-[var(--muted-foreground)]">
                      Primary Focus
                    </p>
                    <p className="mt-1 font-medium">
                      Frontend Development
                    </p>
                  </div>

                  <div className="h-px bg-[var(--border)]" />

                  <div>
                    <p className="text-xs uppercase tracking-wider text-[var(--muted-foreground)]">
                      Core Technologies
                    </p>
                    <p className="mt-1 font-medium">
                      React.js & Next.js
                    </p>
                  </div>

                  <div className="h-px bg-[var(--border)]" />

                  <div>
                    <p className="text-xs uppercase tracking-wider text-[var(--muted-foreground)]">
                      Development Approach
                    </p>
                    <p className="mt-1 font-medium">
                      Clean, Scalable & Reusable Code
                    </p>
                  </div>

                  <div className="h-px bg-[var(--border)]" />

                  <div>
                    <p className="text-xs uppercase tracking-wider text-[var(--muted-foreground)]">
                      Education
                    </p>
                    <p className="mt-1 font-medium">
                      B.Tech – Computer Science
                    </p>
                  </div>

                </div>
              </div>
             

            </div>
          </FadeIn>
        </section>

        {/* ================================= */}
        {/* CAREER HIGHLIGHTS */}
        {/* ================================= */}

        <section className="mt-24 sm:mt-28">
          <FadeIn>
            <div className="mb-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
                By The Numbers
              </p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Career Highlights
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--muted-foreground)]">
                A few milestones and achievements from my professional journey.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {highlights.map((item, index) => (
              <FadeIn key={item.label} delay={index * 0.08}>
                <div className="group h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 sm:p-7">
                  <p className="font-[var(--font-space-grotesk)] text-4xl font-bold text-[var(--accent)] sm:text-5xl">
                    {item.value}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-[var(--muted-foreground)]">
                    {item.label}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* ================================= */}
        {/* TECHNICAL EXPERTISE */}
        {/* ================================= */}

        <section className="mt-24 sm:mt-28">
          <FadeIn>
            <div className="mb-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
                What I Work With
              </p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Technical Expertise
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--muted-foreground)]">
                Technologies and tools I use to build modern and scalable
                frontend applications.
              </p>
            </div>
          </FadeIn>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill, index) => (
              <FadeIn key={skill.title} delay={index * 0.07}>
                <div className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40">

                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--accent)]/20 bg-[var(--accent-soft)] text-[var(--accent)]">
                    {skill.icon}
                  </div>

                  <h3 className="text-lg font-semibold">
                    {skill.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-[var(--muted-foreground)]">
                    {skill.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-xs text-[var(--muted-foreground)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* ================================= */}
        {/* PROFESSIONAL EXPERIENCE */}
        {/* ================================= */}

        <section className="mt-24 sm:mt-28">
          <FadeIn>
            <div className="mb-12">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
                My Journey
              </p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Professional Experience
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--muted-foreground)]">
                My professional journey, the teams I&apos;ve worked with and
                the applications I&apos;ve helped build.
              </p>
            </div>
          </FadeIn>

          <div className="relative space-y-8 border-l border-[var(--border)] pl-6 sm:pl-10">

            {experiences.map((experience, index) => (
              <FadeIn key={experience.company} delay={index * 0.15}>
                <div className="relative">

                  {/* Timeline Dot */}
                  <div className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-[var(--accent)] bg-[var(--background)] sm:-left-[47px]" />

                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:border-[var(--accent)]/40 sm:p-8">

                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">

                      <div>
                        <h3 className="text-xl font-semibold">
                          {experience.role}
                        </h3>

                        <p className="mt-2 font-medium text-[var(--accent)]">
                          {experience.company}
                        </p>

                        <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                          {experience.location}
                        </p>
                      </div>

                      <span className="w-fit shrink-0 rounded-full border border-[var(--border)] bg-[var(--background)] px-4 py-2 text-xs font-medium text-[var(--muted-foreground)]">
                        {experience.duration}
                      </span>

                    </div>

                    <div className="my-6 h-px bg-[var(--border)]" />

                    <h4 className="mb-4 text-sm font-semibold">
                      Key Contributions
                    </h4>

                    <ul className="space-y-3">
                      {experience.projects.map((project) => (
                        <li
                          key={project}
                          className="flex gap-3 text-sm leading-7 text-[var(--muted-foreground)]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                          <span>{project}</span>
                        </li>
                      ))}
                    </ul>

                  </div>
                </div>
              </FadeIn>
            ))}

          </div>
        </section>

        {/* ================================= */}
        {/* EDUCATION & CERTIFICATIONS */}
        {/* ================================= */}

        <section className="mt-24 sm:mt-28">
          <FadeIn>
            <div className="mb-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
                Learning & Growth
              </p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Education & Certifications
              </h2>
            </div>
          </FadeIn>

          <div className="grid gap-5 lg:grid-cols-2">

            {/* Education */}
            <FadeIn>
              <div className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">

                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <GraduationCap size={24} />
                </div>

                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  Education
                </p>

                <h3 className="text-xl font-semibold">
                  Bachelor of Technology
                </h3>

                <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                  Computer Science & Engineering
                </p>

                <div className="my-5 h-px bg-[var(--border)]" />

                <p className="text-sm font-medium">
                  Academy of Technology
                </p>

                <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                  MAKAUT University · 2019 · West Bengal, India
                </p>

              </div>
            </FadeIn>

            {/* Certifications */}
            <FadeIn delay={0.1}>
              <div className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">

                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Award size={24} />
                </div>

                <p className="mb-5 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  Certifications
                </p>

                <div className="space-y-5">
                  {certifications.map((cert) => (
                    <div key={cert.title}>
                      <h3 className="text-base font-semibold">
                        {cert.title}
                      </h3>

                      <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                        {cert.provider} · {cert.date}
                      </p>

                      <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                        {cert.description}
                      </p>
                    </div>
                  ))}
                </div>

              </div>
            </FadeIn>

          </div>
        </section>

        {/* ================================= */}
        {/* CLOSING CTA */}
        {/* ================================= */}

        <section className="mt-24 sm:mt-28">
          <FadeIn>
            <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-6 py-12 text-center sm:px-12 sm:py-16">

              <div
                className="pointer-events-none absolute left-1/2 top-0 h-48 w-48 -translate-x-1/2 rounded-full blur-3xl"
                style={{ background: "var(--accent-soft)" }}
              />

              <div className="relative">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
                  What&apos;s Next?
                </p>

                <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
                  Let&apos;s build something
                  <span className="text-[var(--accent)]">
                    {" "}meaningful together.
                  </span>
                </h2>

                <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[var(--muted-foreground)]">
                  I&apos;m always interested in connecting with people,
                  exploring new opportunities and working on challenging
                  frontend projects.
                </p>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link
                    href="/projects"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-[#09090b] transition-all hover:scale-[1.03]"
                  >
                    Explore My Projects
                    <ArrowUpRight size={17} />
                  </Link>

                  <a
                    href="mailto:ghoshmandira127@gmail.com"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] px-6 py-3.5 text-sm font-semibold transition-all hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
                  >
                    Get In Touch
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>
        </section>

      </div>
    </main>
  );
}

   
