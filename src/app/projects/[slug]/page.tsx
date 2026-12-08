import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import FadeIn from "@/components/animations/FadeIn";
import { projects } from "@/data/projects";

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;

  const projectIndex = projects.findIndex((project) => project.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = projects[projectIndex];

  const previousProject = projectIndex > 0 ? projects[projectIndex - 1] : null;

  const nextProject =
    projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  return (
    <main>
      {/* Hero */}
      <section className="border-b border-[var(--border)] py-20 sm:py-24 lg:py-28">
        <Container>
          <FadeIn>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-sm text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
            >
              <ArrowLeft
                size={16}
                className="transition-transform group-hover:-translate-x-1"
              />
              Back to Projects
            </Link>
          </FadeIn>

          <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <FadeIn delay={0.1}>
              <div>
                <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
                  {project.category}
                </p>

                <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
                  {project.title}
                </h1>

                <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted-foreground)]">
                  {project.description}
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
                  My Role
                </p>

                <p className="mt-3 text-xl font-semibold">{project.role}</p>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* Project Visual */}
     
<section className="py-16 sm:py-20 lg:py-24">
  <Container>
    <FadeIn>
      <div className="group relative">
        {/* Background glow */}
        <div className="absolute -inset-4 rounded-[2rem] bg-[var(--accent)]/10 opacity-60 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

       {/* Main preview frame */}
<div className="relative mx-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl sm:rounded-3xl">

  {/* Browser toolbar */}
  <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3 sm:px-6 sm:py-4">
    <div className="flex items-center gap-2">
      <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
      <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
      <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
    </div>

    <div className="flex min-w-0 flex-1 justify-center">
      <div className="flex max-w-xs items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-1.5">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-green-400" />
        <span className="truncate text-xs text-[var(--muted-foreground)]">
          {project.title}
        </span>
      </div>
    </div>

    <span className="hidden text-xs font-medium text-[var(--muted-foreground)] sm:block">
      Project Preview
    </span>
  </div>

  {/* Screenshot */}
  <div className="relative mx-auto aspect-[16/10] max-h-[420px] w-full overflow-hidden bg-[var(--background)]">
    <Image
      src={`/images/projects/${project.image}`}
      alt={`${project.title} application preview`}
      fill
      priority
      sizes="(max-width: 768px) 100vw, 1200px"
      className="object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
    />
  </div>
</div>

        {/* Floating project category */}
        <div className="absolute bottom-2 left-5 z-10 sm:left-70">
          <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 shadow-xl backdrop-blur-xl">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            <span className="text-xs font-semibold text-[var(--foreground)] sm:text-sm">
              {project.category}
            </span>
          </div>
        </div>
      </div>

      {/* Caption */}
      <div className="mt-12 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-[var(--foreground)]">
            {project.title}
          </p>
          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
            {project.shortDescription}
          </p>
        </div>

        <span className="text-xs font-medium uppercase tracking-[0.15em] text-[var(--accent)]">
          {project.role}
        </span>
      </div>
    </FadeIn>
  </Container>
</section>

      {/* Project Details */}
      <section className="border-t border-[var(--border)] py-20 sm:py-24">
        <Container>
          <div className="grid gap-16 lg:grid-cols-[1fr_0.65fr]">
            {/* Main Content */}
            <div>
              <FadeIn>
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
                  Overview
                </p>

                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Building the frontend experience
                </h2>

                <p className="mt-6 text-base leading-8 text-[var(--muted-foreground)] sm:text-lg">
                  {project.description}
                </p>
              </FadeIn>

              <FadeIn delay={0.1}>
                <div className="mt-14">
                  <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
                    Key Contributions
                  </p>

                  <ul className="mt-6 space-y-4">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-3 text-base leading-7 text-[var(--muted-foreground)]"
                      >
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />

                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            </div>

            {/* Sidebar */}
            <FadeIn delay={0.15}>
              <aside className="h-fit rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
                  Technologies
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-[var(--border)] px-3 py-2 text-xs font-medium text-[var(--muted-foreground)]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-8 border-t border-[var(--border)] pt-6">
                  <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
                    Category
                  </p>

                  <p className="mt-3 font-semibold">{project.category}</p>
                </div>

                <div className="mt-8 border-t border-[var(--border)] pt-6">
                  <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
                    Role
                  </p>

                  <p className="mt-3 font-semibold">{project.role}</p>
                </div>
              </aside>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* Project Navigation */}
      <section className="border-t border-[var(--border)] py-10">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2">
            {previousProject ? (
              <Link
                href={`/projects/${previousProject.slug}`}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-all hover:border-[var(--accent)]"
              >
                <span className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[var(--muted-foreground)]">
                  <ArrowLeft size={14} />
                  Previous Project
                </span>

                <p className="mt-3 font-semibold">{previousProject.title}</p>
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-left transition-all hover:border-[var(--accent)] sm:text-right"
              >
                <span className="flex items-center justify-end gap-2 text-xs uppercase tracking-[0.15em] text-[var(--muted-foreground)]">
                  Next Project
                  <ArrowRight size={14} />
                </span>

                <p className="mt-3 font-semibold">{nextProject.title}</p>
              </Link>
            )}
          </div>
        </Container>
      </section>
    </main>
  );
}
