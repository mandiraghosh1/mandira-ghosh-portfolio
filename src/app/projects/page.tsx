
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Layers3,
  Sparkles,
} from "lucide-react";

import FadeIn from "@/components/animations/FadeIn";
import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Background accents */}
      <div className="pointer-events-none absolute -top-32 right-0 h-80 w-80 rounded-full bg-[var(--accent)]/10 blur-[120px]" />

      <div className="pointer-events-none absolute left-0 top-[650px] h-80 w-80 rounded-full bg-[var(--accent)]/5 blur-[120px]" />

      <div className="container relative mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:py-28">
        {/* Hero */}
        <FadeIn>
          <section className="mb-20 max-w-3xl">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-4 py-2 text-sm font-medium text-[var(--accent)]">
              <Code2 size={15} />
              My Work & Projects
            </span>

            <h1 className="mb-6 text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl">
              Turning ideas into
              <span className="block text-[var(--accent)]">
                digital experiences.
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-8 text-[var(--muted-foreground)] sm:text-lg">
              A collection of projects where I have contributed to building
              responsive interfaces, scalable frontend architectures, and
              modern web applications. Each project reflects my approach to
              writing clean code, solving problems, and creating better user
              experiences.
            </p>
          </section>
        </FadeIn>

        {/* Project highlights */}
        <FadeIn>
          <section className="mb-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 hover:shadow-lg">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <Layers3 size={21} />
              </div>
              <h3 className="text-2xl font-bold text-[var(--foreground)]">
                {featuredProjects.length.toString().padStart(2, "0")}
              </h3>
              <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                Featured Projects
              </p>
            </div>

            <div className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 hover:shadow-lg">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <Code2 size={21} />
              </div>
              <h3 className="text-2xl font-bold text-[var(--foreground)]">
                React & Next.js
              </h3>
              <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                Core Development Stack
              </p>
            </div>

            <div className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 hover:shadow-lg">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <Sparkles size={21} />
              </div>
              <h3 className="text-2xl font-bold text-[var(--foreground)]">
                AI & SaaS
              </h3>
              <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                Modern Product Experiences
              </p>
            </div>
          </section>
        </FadeIn>

        {/* Project cards */}
        <section>
          <FadeIn>
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                  Selected Work
                </p>

                <h2 className="text-3xl font-bold text-[var(--foreground)] sm:text-4xl">
                  Projects I&apos;ve worked on
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--muted-foreground)]">
                  Explore the applications and products I&apos;ve contributed
                  to throughout my frontend development journey.
                </p>
              </div>

              <p className="text-sm text-[var(--muted-foreground)]">
                {featuredProjects.length} Projects
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <FadeIn key={project.slug}>
                <ProjectCard project={project} index={index} />
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Contact CTA */}
        <FadeIn>
          <section className="mt-24 rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-6 py-12 text-center transition-all duration-300 hover:border-[var(--accent)]/40 hover:shadow-lg sm:px-12 sm:py-16">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
              <Sparkles size={23} />
            </div>

            <h2 className="text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
              Have an interesting project in mind?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[var(--muted-foreground)] sm:text-base">
              I&apos;m always excited to collaborate, explore new technologies,
              and build impactful digital experiences. Let&apos;s connect and
              create something great together.
            </p>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              Let&apos;s Talk
              <ArrowUpRight size={18} />
            </Link>
          </section>
        </FadeIn>
      </div>
    </main>
  );
}
