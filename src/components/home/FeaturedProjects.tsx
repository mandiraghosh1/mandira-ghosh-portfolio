import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import Container from "@/components/ui/Container";
import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";

export default function FeaturedProjects() {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <section className="border-t border-[var(--border)] py-24 sm:py-28 lg:py-32">
      <Container>
        {/* Section Header */}
        <FadeIn>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
                Selected Work
              </p>

              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                Projects that solve real problems.
              </h2>

              <p className="mt-5 text-base leading-7 text-[var(--muted-foreground)] sm:text-lg">
                A selection of products and applications I&apos;ve worked on
                across AI, web applications and administrative platforms.
              </p>
            </div>

            <Link
              href="/projects"
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold transition-colors hover:text-[var(--accent)]"
            >
              View all projects
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </FadeIn>

        {/* Project Grid */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <FadeIn key={project.slug} delay={index * 0.1}>
              <ProjectCard project={project} index={index} />
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
