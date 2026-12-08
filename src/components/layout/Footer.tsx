import Link from "next/link";
import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)]">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="font-[var(--font-space-grotesk)] text-xl font-bold"
            >
              Mandira<span className="text-[var(--accent)]">.</span>
            </Link>

            <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--muted-foreground)]">
              Frontend Developer specializing in React.js, Next.js and modern
              web development.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/mandiraghosh1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-full border border-[var(--border)] px-4 py-3 text-sm text-[var(--muted-foreground)] transition-all hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/mandira-ghosh-21bb9a221/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-[var(--border)] px-4 py-3 text-sm text-[var(--muted-foreground)] transition-all hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              LinkedIn
            </a>
            <a
              href="mailto:ghoshmandira127@gmail.com"
              aria-label="Email"
              className="rounded-full border border-[var(--border)] p-3 text-[var(--muted-foreground)] transition-all hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-[var(--border)] pt-6">
          <p className="text-sm text-[var(--muted-foreground)]">
            © {new Date().getFullYear()} Mandira Ghosh. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
