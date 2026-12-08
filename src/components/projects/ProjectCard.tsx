
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({
  project,
  index,
}: ProjectCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 hover:shadow-[0_12px_40px_rgba(0,0,0,0.15)]">

      {/* Project Screenshot */}
      <div className="relative aspect-[16/9] overflow-hidden bg-[var(--background)]">

        <Image
          src={`/images/projects/${project.image}`}
          alt={`${project.title} project screenshot`}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Subtle Image Overlay */}
        <div className="absolute inset-0 bg-black/[0.03] transition-colors duration-300 group-hover:bg-black/[0.08]" />

        {/* Project Number */}
        <div className="absolute left-4 top-4">
          <span className="rounded-md border border-white/20 bg-black/60 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-white backdrop-blur-sm">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Project Category */}
        <div className="absolute right-4 top-4">
          <span className="rounded-md border border-white/20 bg-black/60 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-sm">
            {project.category}
          </span>
        </div>

      </div>

      {/* Project Details */}
      <div className="p-6">

        {/* Title and Link */}
        <div className="flex items-start justify-between gap-4">

          <div className="min-w-0">
            <h3 className="text-xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-[var(--accent)]">
              {project.title}
            </h3>
          </div>

          <Link
            href={`/projects/${project.slug}`}
            aria-label={`View ${project.title} project`}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted-foreground)] transition-all duration-300 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white"
          >
            <ArrowUpRight size={18} />
          </Link>

        </div>

        {/* Description */}
        <p className="mt-3 min-h-[48px] text-sm leading-6 text-[var(--muted-foreground)]">
          {project.shortDescription}
        </p>

        {/* Divider */}
        <div className="my-5 h-px bg-[var(--border)]" />

        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-[11px] font-medium text-[var(--muted-foreground)] transition-colors duration-300 group-hover:border-[var(--accent)]/20"
            >
              {technology}
            </span>
          ))}
        </div>

      </div>
    </article>
  );
}
