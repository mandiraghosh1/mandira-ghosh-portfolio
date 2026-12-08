import Link from "next/link";
import { ArrowUpRight, Code2, Layers3, Rocket } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import Container from "@/components/ui/Container";

const highlights = [
  {
    icon: Code2,
    title: "Frontend Development",
    description:
      "Building responsive and maintainable interfaces with React.js, Next.js and modern frontend technologies.",
  },
  {
    icon: Layers3,
    title: "Scalable UI",
    description:
      "Creating reusable component architectures with a focus on clean code, usability and consistency.",
  },
  {
    icon: Rocket,
    title: "Product Focus",
    description:
      "Working closely with product and design teams to turn requirements into practical user experiences.",
  },
];

export default function AboutPreview() {
  return (
    <section
      id="about-preview"
      className="border-t border-[var(--border)] py-24 sm:py-28 lg:py-32"
    >
      <Container>
        {/* Section Heading */}
        <FadeIn>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
                About Me
              </p>

              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                Turning ideas into thoughtful digital experiences.
              </h2>
            </div>

            <div>
              <p className="text-base leading-7 text-[var(--muted-foreground)] sm:text-lg sm:leading-8">
                I&apos;m Mandira Ghosh, a Frontend Developer with 5+ years of
                professional experience building web applications and digital
                products. My frontend journey has evolved from traditional web
                development into modern React.js and Next.js development.
              </p>

              <p className="mt-5 text-base leading-7 text-[var(--muted-foreground)] sm:text-lg sm:leading-8">
                I enjoy building responsive interfaces, reusable components and
                scalable frontend experiences while keeping performance,
                usability and maintainability in mind.
              </p>

              <Link
                href="/about"
                className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--accent)]"
              >
                More about me
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>
        </FadeIn>

        {/* Highlight Cards */}
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <FadeIn key={item.title} delay={index * 0.1}>
                <div className="group h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(255,107,74,0.4)] hover:bg-[var(--surface-hover)] sm:p-7">
                  <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--accent)] transition-colors group-hover:border-[var(--accent)]">
                    <Icon size={21} />
                  </div>

                  <h3 className="text-xl font-semibold">{item.title}</h3>

                  <p className="mt-3 text-sm leading-6 text-[var(--muted-foreground)]">
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
