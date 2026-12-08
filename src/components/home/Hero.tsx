
"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-72px)] items-center overflow-hidden">

      {/* Background Glow */}
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full blur-3xl"
        style={{
          background: "var(--accent-soft)",
        }}
      />

      <div
        className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full blur-3xl"
        style={{
          background: "rgba(255, 107, 74, 0.08)",
        }}
      />

      <div className="mx-auto w-full max-w-7xl px-5 pt-8 pb-16 sm:px-6 sm:pt-10 sm:pb-20 lg:px-8 lg:pt-12 lg:pb-24">

        <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">

          {/* Left Content */}
          <div>
            <FadeIn>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--accent)]" />

                <span className="text-sm text-[var(--muted-foreground)]">
                  Available for new opportunities
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
                Frontend Developer
              </p>
            </FadeIn>

            <FadeIn delay={0.15}>
              <h1 className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                Building modern,
                <span className="block text-[var(--accent)]">
                  scalable web experiences.
                </span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.25}>
              <p className="mt-7 max-w-2xl text-base leading-7 text-[var(--muted-foreground)] sm:text-lg sm:leading-8">
                I’m Mandira Ghosh, a Frontend Developer specializing in
                React.js, Next.js and modern web technologies. I build
                responsive interfaces with a focus on usability, performance and
                maintainable code.
              </p>
            </FadeIn>

            {/* CTA Buttons */}
            <FadeIn delay={0.35}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/projects"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-[#09090b] transition-all hover:scale-[1.02] hover:shadow-lg"
                >
                  View My Work
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>

                <a
                  href="/resume/Mandira_Ghosh_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] px-6 py-3.5 text-sm font-semibold transition-all hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
                >
                  Download Resume
                </a>
              </div>
            </FadeIn>

            {/* Social Links */}
            <FadeIn delay={0.45}>
              <div className="mt-9 flex items-center gap-3">
                <span className="mr-2 text-xs uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
                  Connect
                </span>

                <a
                  href="https://github.com/mandiraghosh1"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="rounded-full border border-[var(--border)] p-2.5 text-[var(--muted-foreground)] transition-all hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  Github
                </a>

                <a
                  href="https://linkedin.com/in/mandira-ghosh-21bb9a221/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-full border border-[var(--border)] p-2.5 text-[var(--muted-foreground)] transition-all hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  Linkedin
                </a>
              </div>
            </FadeIn>
          </div>

          {/* Right Visual */}
          <FadeIn delay={0.2}>
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">

              {/* Outer Frame */}
              <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-3 shadow-2xl">

                {/* Inner Frame */}
                <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[1.5rem] bg-[var(--background)]">

                  {/* Decorative Grid */}
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
                      backgroundSize: "40px 40px",
                    }}
                  />

                  {/* Orange Glow */}
                  <div className="absolute h-64 w-64 rounded-full bg-[var(--accent-soft)] blur-3xl" />

                  {/* Profile Picture with Glowing Circle */}
                  <div className="relative flex h-56 w-56 items-center justify-center rounded-full border-2 border-[var(--accent)]/70 bg-[var(--accent-soft)] p-2 shadow-[0_0_35px_rgba(255,107,74,0.35)] transition-transform duration-500 hover:scale-105 sm:h-64 sm:w-64">

                    {/* Profile Image */}
                    <div className="relative h-full w-full overflow-hidden rounded-full border-0.5 border-[var(--accent)]/40">
                      <Image
                        src="/images/profile/MG_profile.png"
                        alt="Mandira Ghosh - Frontend Developer"
                        fill
                        priority
                        className="object-cover object-[45%_center]"
                        sizes="(max-width: 640px) 224px, 256px"
                      />
                    </div>

                  </div>

                  {/* Floating Experience Badge */}
                  <div className="absolute bottom-6 left-6 rounded-2xl border border-[var(--border)] bg-[rgba(17,17,19,0.9)] px-4 py-3 backdrop-blur-xl">
                    <p className="text-xs text-[var(--muted-foreground)]">
                      Experience
                    </p>
                    <p className="mt-1 font-[var(--font-space-grotesk)] text-lg font-semibold">
                      5+ Years
                    </p>
                  </div>

                  {/* Floating Focus Badge */}
                  <div className="absolute right-6 top-6 rounded-2xl border border-[var(--border)] bg-[rgba(17,17,19,0.9)] px-4 py-3 backdrop-blur-xl">
                    <p className="text-xs text-[var(--muted-foreground)]">
                      Focus
                    </p>
                    <p className="mt-1 font-[var(--font-space-grotesk)] text-lg font-semibold">
                      React + Next.js
                    </p>
                  </div>

                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Scroll Indicator */}
        <FadeIn delay={0.55}>
          <div className="mt-16 flex justify-center lg:mt-20">
            <Link
              href="#about-preview"
              aria-label="Scroll to next section"
              className="group flex flex-col items-center gap-2 text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
            >
              <span className="text-xs uppercase tracking-[0.2em]">
                Explore
              </span>

              <ArrowDown
                size={18}
                className="animate-bounce transition-transform group-hover:text-[var(--accent)]"
              />
            </Link>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
