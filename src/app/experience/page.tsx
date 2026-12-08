
import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Users,
  Rocket,
  Layers3,
  Gauge,
  GraduationCap,
  CalendarDays,
  MapPin,
  CheckCircle2,
} from "lucide-react";

import FadeIn from "@/components/animations/FadeIn";

const experiences = [
  {
    role: "Consultant Software Developer",
    designation: "Frontend Developer",
    company: "Invenics Services India Pvt. Ltd.",
    location: "Gurgaon, Haryana",
    duration: "Aug 2022 – Sep 2025",
    type: "Professional Experience",
    description:
      "Worked on building scalable, responsive frontend applications, contributing to AI-powered platforms, modern web architectures, and administrative dashboards.",
    technologies: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Remix",
      "Redux",
      "Material UI",
      "Tailwind CSS",
      "REST APIs",
      "Vitest",
      "React Testing Library",
    ],
    projects: [
      {
        name: "ClaimAI – ResearchQX",
        subtitle: "AI-powered R&D Tax Claim Platform",
        icon: Rocket,
        points: [
          "Built responsive frontend interfaces for an AI-powered R&D tax claim platform using React.js, Material UI, and Tailwind CSS.",
          "Created reusable React components and integrated RESTful APIs for automated report-generation workflows powered by specialized AI agents.",
          "Implemented responsive layouts and application features in collaboration with product and design stakeholders.",
          "Wrote and maintained unit tests using Vitest and React Testing Library to improve frontend reliability and maintainability.",
        ],
      },
      {
        name: "Apna AI",
        subtitle: "Multilingual Multi-Agent LLM Chatbot",
        icon: Code2,
        points: [
          "Led frontend development of a multilingual, multi-agent LLM chatbot application using Next.js and React.js.",
          "Designed reusable component architecture for conversational interfaces and multilingual workflows.",
          "Optimized rendering and component behavior to support responsive, low-latency user interactions.",
          "Collaborated with cross-functional teams to develop, enhance, debug, and optimize AI-powered frontend features.",
        ],
      },
      {
        name: "FundsDB",
        subtitle: "Bubble.io to Next.js Migration",
        icon: Layers3,
        points: [
          "Migrated a Bubble.io no-code MVP to a scalable frontend architecture using Next.js and modern React practices.",
          "Developed reusable React/Next.js components and integrated frontend features with backend REST APIs.",
          "Improved frontend performance by 60% through architecture and optimization work.",
          "Improved data-processing accuracy to 99.9% through application and data-handling improvements.",
        ],
      },
      {
        name: "FundsDB Admin Dashboard",
        subtitle: "Administrative Dashboard",
        icon: Gauge,
        points: [
          "Led frontend development of an administrative dashboard using Remix and React-based architecture.",
          "Developed reusable UI components and integrated REST APIs for data retrieval and application workflows.",
          "Supported responsive interface implementation, troubleshooting, and usability improvements.",
        ],
      },
    ],
    leadership: [
      "Mentored interns transitioning into full-time frontend development roles.",
      "Conducted React.js and frontend development training for 40+ freshers.",
      "Led a 5-member frontend team in refactoring and scaling legacy applications.",
      "Contributed to code reviews and frontend architecture decisions.",
    ],
  },
  {
    role: "Web Designer & Developer",
    designation: "",
    company: "M B Technosoft Consultants (P) Ltd.",
    location: "Howrah, West Bengal",
    duration: "Jan 2020 – Aug 2022",
    type: "Early Career Experience",
    description:
      "Started my professional journey by developing responsive websites and application interfaces, building a strong foundation in frontend development and web technologies.",
    technologies: [
      "HTML5",
      "CSS3",
      "Bootstrap",
      "PHP",
      "MySQL",
      "Responsive Design",
      "Bluehost",
    ],
    projects: [],
    points: [
      "Developed responsive web pages and application interfaces using HTML5, CSS3, Bootstrap, PHP, and MySQL.",
      "Implemented layouts for desktop, tablet, and mobile experiences to improve cross-device usability.",
      "Handled website management and deployment-related tasks using Bluehost hosting.",
    ],
  },
];

const highlights = [
  {
    icon: Code2,
    value: "5+ Years",
    label: "Professional Experience",
  },
  {
    icon: Rocket,
    value: "4 Projects",
    label: "Key Product Contributions",
  },
  {
    icon: Users,
    value: "40+",
    label: "Freshers Trained",
  },
  {
    icon: BriefcaseBusiness,
    value: "5 Members",
    label: "Frontend Team Leadership",
  },
];

export default function ExperiencePage() {
  return (
    <main className="relative overflow-hidden">
      {/* Background accents */}
      <div className="pointer-events-none absolute -top-32 right-0 h-80 w-80 rounded-full bg-[var(--accent)]/10 blur-[120px]" />
      <div className="pointer-events-none absolute top-[850px] -left-32 h-80 w-80 rounded-full bg-[var(--accent)]/5 blur-[120px]" />

      <div className="container relative mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:py-28">
        {/* Page heading */}
        <FadeIn>
          <div className="mb-16 max-w-3xl">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-4 py-2 text-sm font-medium text-[var(--accent)]">
              <BriefcaseBusiness size={15} />
              My Professional Journey
            </span>

            <h1 className="mb-6 text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl">
              Experience that builds
              <span className="block text-[var(--accent)]">
                meaningful solutions.
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-8 text-[var(--muted-foreground)] sm:text-lg">
              Over 5 years of experience building responsive web applications,
              developing scalable frontend architectures, and contributing to
              products that solve real-world problems.
            </p>
          </div>
        </FadeIn>

        {/* Career highlights */}
        <FadeIn>
          <section className="mb-20 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 hover:shadow-lg sm:p-6"
                >
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon size={21} />
                  </div>

                  <h3 className="text-xl font-bold text-[var(--foreground)] sm:text-2xl">
                    {item.value}
                  </h3>

                  <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </section>
        </FadeIn>

        {/* Experience timeline */}
        <section>
          <FadeIn>
            <div className="mb-10">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                Career Timeline
              </p>
              <h2 className="text-3xl font-bold text-[var(--foreground)] sm:text-4xl">
                Where I&apos;ve worked
              </h2>
            </div>
          </FadeIn>

          <div className="relative space-y-10 before:absolute before:bottom-8 before:left-[15px] before:top-8 before:w-px before:bg-[var(--border)] sm:before:left-[19px]">
            {experiences.map((experience, index) => (
              <FadeIn key={experience.company}>
                <article className="relative pl-11 sm:pl-14">
                  {/* Timeline marker */}
                  <div className="absolute left-0 top-7 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--accent)]/40 bg-[var(--background)] sm:h-10 sm:w-10">
                    <div className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
                  </div>

                  <div className="group rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 hover:shadow-xl sm:p-8">
                    {/* Company header */}
                    <div className="mb-7 flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
                      <div>
                        <span className="mb-3 inline-flex rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                          {experience.type}
                        </span>

                        <h3 className="text-2xl font-bold text-[var(--foreground)]">
                          {experience.role}
                        </h3>

                        {experience.designation && (
                          <p className="mt-1 text-base font-medium text-[var(--accent)]">
                            {experience.designation}
                          </p>
                        )}

                        <p className="mt-2 text-lg font-medium text-[var(--foreground)]">
                          {experience.company}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-4 text-sm text-[var(--muted-foreground)]">
                          <span className="inline-flex items-center gap-2">
                            <MapPin size={15} />
                            {experience.location}
                          </span>

                          <span className="inline-flex items-center gap-2">
                            <CalendarDays size={15} />
                            {experience.duration}
                          </span>
                        </div>
                      </div>

                      <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--accent)] sm:flex">
                        <BriefcaseBusiness size={22} />
                      </div>
                    </div>

                    <p className="mb-8 max-w-3xl text-sm leading-7 text-[var(--muted-foreground)] sm:text-base">
                      {experience.description}
                    </p>

                    {/* Projects */}
                    {experience.projects.length > 0 && (
                      <div className="mb-8">
                        <h4 className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[var(--foreground)]">
                          <Rocket size={17} className="text-[var(--accent)]" />
                          Key Projects & Contributions
                        </h4>

                        <div className="space-y-5">
                          {experience.projects.map((project) => {
                            const Icon = project.icon;

                            return (
                              <div
                                key={project.name}
                                className="rounded-2xl border border-[var(--border)] bg-[var(--background)]/60 p-5 transition-all duration-300 hover:border-[var(--accent)]/30"
                              >
                                <div className="mb-4 flex items-start gap-3">
                                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                                    <Icon size={19} />
                                  </div>

                                  <div>
                                    <h5 className="font-semibold text-[var(--foreground)]">
                                      {project.name}
                                    </h5>
                                    <p className="mt-1 text-xs text-[var(--muted-foreground)] sm:text-sm">
                                      {project.subtitle}
                                    </p>
                                  </div>
                                </div>

                                <ul className="space-y-3">
                                  {project.points.map((point) => (
                                    <li
                                      key={point}
                                      className="flex gap-3 text-sm leading-6 text-[var(--muted-foreground)]"
                                    >
                                      <CheckCircle2
                                        size={16}
                                        className="mt-1 shrink-0 text-[var(--accent)]"
                                      />
                                      <span>{point}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Earlier role responsibilities */}
                    {experience.points && (
                      <div className="mb-8">
                        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[var(--foreground)]">
                          Key Responsibilities
                        </h4>

                        <ul className="space-y-3">
                          {experience.points.map((point) => (
                            <li
                              key={point}
                              className="flex gap-3 text-sm leading-6 text-[var(--muted-foreground)]"
                            >
                              <CheckCircle2
                                size={16}
                                className="mt-1 shrink-0 text-[var(--accent)]"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Leadership */}
                    {experience.leadership && (
                      <div className="mb-8 rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent-soft)]/40 p-5">
                        <h4 className="mb-4 flex items-center gap-2 font-semibold text-[var(--foreground)]">
                          <Users size={18} className="text-[var(--accent)]" />
                          Leadership & Mentorship
                        </h4>

                        <ul className="space-y-3">
                          {experience.leadership.map((item) => (
                            <li
                              key={item}
                              className="flex gap-3 text-sm leading-6 text-[var(--muted-foreground)]"
                            >
                              <CheckCircle2
                                size={16}
                                className="mt-1 shrink-0 text-[var(--accent)]"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Technologies */}
                    <div className="border-t border-[var(--border)] pt-6">
                      <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
                        Technologies & Tools
                      </h4>

                      <div className="flex flex-wrap gap-2">
                        {experience.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-xs font-medium text-[var(--muted-foreground)] transition-colors duration-200 hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Education and development */}
        <FadeIn>
          <section className="mt-20 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 hover:shadow-lg sm:p-9">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <GraduationCap size={24} />
              </div>

              <div>
                <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[var(--accent)]">
                  Education
                </p>

                <h3 className="text-xl font-bold text-[var(--foreground)]">
                  Bachelor of Technology (B.Tech.)
                </h3>

                <p className="mt-1 text-[var(--muted-foreground)]">
                  Computer Science & Engineering
                </p>

                <p className="mt-3 text-sm text-[var(--muted-foreground)]">
                  Academy of Technology, MAKAUT University · 2019 · West Bengal
                </p>
              </div>
            </div>
          </section>
        </FadeIn>

        {/* CTA */}
        <FadeIn>
          <section className="mt-20 text-center">
            <h2 className="text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
              Let&apos;s build something impactful.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[var(--muted-foreground)] sm:text-base">
              I&apos;m always interested in meaningful frontend challenges,
              collaborative teams, and opportunities to build better digital
              experiences.
            </p>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              Get in touch
              <ArrowUpRight size={18} />
            </Link>
          </section>
        </FadeIn>
      </div>
    </main>
  );
}
