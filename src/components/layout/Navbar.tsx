"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Skills", href: "/skills" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[rgba(9,9,11,0.8)] backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="font-[var(--font-space-grotesk)] text-xl font-bold tracking-tight"
          onClick={() => setIsOpen(false)}
        >
          MG<span className="text-[var(--accent)]">.</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`group relative py-2 text-sm font-medium transition-colors duration-300 ${
                  active
                    ? "text-[var(--foreground)]"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                {item.label}

                {/* Animated Active Underline */}
                {/* Animated Active Underline with Glow */}
<span
  className={`absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-[var(--accent)] transition-all duration-300 ease-out ${
    active
      ? "w-full opacity-100 shadow-[0_0_6px_var(--accent),0_0_14px_var(--accent)]"
      : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100 group-hover:shadow-[0_0_6px_var(--accent)]"
  }`}
/>
              </Link>
            );
          })}
        </nav>

        {/* Desktop Resume Button */}
        <div className="hidden md:block">
          <a
            href="/resume/Mandira_Ghosh_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[var(--border)] px-5 py-2.5 text-sm font-medium transition-all hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
          >
            Resume
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          className="rounded-lg p-2 text-[var(--foreground)] transition-colors hover:bg-[var(--surface)] md:hidden"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-[var(--border)] bg-[var(--background)] md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-5 py-5 sm:px-6">
            {navItems.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                  className={`border-b border-[var(--border)] py-4 text-sm font-medium transition-colors last:border-b-0 ${
                    active
                      ? "border-l-2 border-l-[var(--accent)] pl-3 text-[var(--accent)]"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <a
              href="/resume/Mandira_Ghosh_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 rounded-full border border-[var(--border)] px-5 py-3 text-center text-sm font-medium transition-all hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
            >
              View Resume
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}