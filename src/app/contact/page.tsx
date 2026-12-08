
"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  CheckCircle2,
} from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "ghoshmandira127@gmail.com",
    href: "mailto:ghoshmandira127@gmail.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Navi Mumbai, Maharashtra, India",
    href: null,
  },
  {
    icon: MessageCircle,
    label: "Availability",
    value: "Open to opportunities, Immediate joiner",
    href: null,
  },
];



export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const recipient = "ghoshmandira127@gmail.com";

  const gmailUrl = new URL("https://mail.google.com/mail/");
  gmailUrl.searchParams.set("view", "cm");
  gmailUrl.searchParams.set("fs", "1");
  gmailUrl.searchParams.set("to", recipient);
  gmailUrl.searchParams.set("su", formData.subject);
  gmailUrl.searchParams.set(
    "body",
    `Hi Mandira,

${formData.message}

From: ${formData.name}
Email: ${formData.email}`
  );

  window.open(gmailUrl.toString(), "_blank", "noopener,noreferrer");
};


  return (
    <main className="relative overflow-hidden">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[var(--accent)]/10 blur-[120px]" />
      <div className="pointer-events-none absolute left-0 top-[45%] h-72 w-72 rounded-full bg-[var(--accent)]/5 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:py-28">

        {/* Hero section */}
        <FadeIn>
          <section className="mb-16 max-w-3xl">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-4 py-2 text-sm font-medium text-[var(--accent)]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--accent)]" />
              Let&apos;s connect
            </span>

            <h1 className="font-[var(--font-space-grotesk)] text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl">
              Have a project in mind?
              <span className="mt-2 block text-[var(--accent)]">
                Let&apos;s talk.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--muted-foreground)] sm:text-lg">
              Whether you&apos;re looking for a frontend developer, have an
              interesting project, or simply want to connect, I&apos;d love to
              hear from you. Let&apos;s create something meaningful together.
            </p>
          </section>
        </FadeIn>

        {/* Contact content */}
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">

          {/* Left: Contact information */}
          <FadeIn>
            <div className="h-full rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 hover:shadow-xl sm:p-9">

              <div className="mb-8">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                  Get in touch
                </span>

                <h2 className="mt-3 font-[var(--font-space-grotesk)] text-2xl font-bold text-[var(--foreground)]">
                  Let&apos;s start a conversation
                </h2>

                <p className="mt-3 text-sm leading-7 text-[var(--muted-foreground)]">
                  I&apos;m always interested in discussing new opportunities,
                  creative ideas, and exciting projects.
                </p>
              </div>

              <div className="space-y-6">
                {contactDetails.map((item) => {
                  const Icon = item.icon;

                  const content = (
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--accent)]/20 bg-[var(--accent-soft)] text-[var(--accent)] transition-colors duration-300 group-hover:bg-[var(--accent)] group-hover:text-white">
                        <Icon size={20} />
                      </div>

                      <div>
                        <p className="text-sm text-[var(--muted-foreground)]">
                          {item.label}
                        </p>
                        <p className="mt-1 break-all text-sm font-medium text-[var(--foreground)]">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );

                  return item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      className="group block"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={item.label} className="group">
                      {content}
                    </div>
                  );
                })}
              </div>

              <div className="my-9 h-px bg-[var(--border)]" />

              <div>
                <p className="mb-4 text-sm font-medium text-[var(--foreground)]">
                  Find me on
                </p>

                <div className="flex gap-3">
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
              </div>
            </div>
          </FadeIn>

          {/* Right: Contact form */}
          <FadeIn>
            <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 transition-all duration-300 hover:border-[var(--accent)]/30 hover:shadow-xl sm:p-9">

              <div className="mb-8">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                  Send a message
                </span>

                <h2 className="mt-3 font-[var(--font-space-grotesk)] text-2xl font-bold text-[var(--foreground)]">
                  Tell me about your idea
                </h2>

                <p className="mt-3 text-sm leading-7 text-[var(--muted-foreground)]">
                  Fill out the form below and I&apos;ll get back to you as soon as
                  possible.
                </p>
              </div>

              {submitted ? (
                <div className="flex min-h-[350px] flex-col items-center justify-center text-center">
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                    <CheckCircle2 size={32} />
                  </div>

                  <h3 className="text-xl font-bold text-[var(--foreground)]">
                    Your email draft is ready!
                  </h3>

                  <p className="mt-3 max-w-sm text-sm leading-7 text-[var(--muted-foreground)]">
                    Your email application should open with your message.
                    Please send it from there.
                  </p>

                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        subject: "",
                        message: "",
                      });
                    }}
                    className="mt-6 text-sm font-semibold text-[var(--accent)] hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-medium text-[var(--foreground)]"
                      >
                        Your name
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="John Doe"
                        className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition-all placeholder:text-[var(--muted-foreground)]/60 focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/10"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-medium text-[var(--foreground)]"
                      >
                        Email address
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="john@example.com"
                        className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition-all placeholder:text-[var(--muted-foreground)]/60 focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/10"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-2 block text-sm font-medium text-[var(--foreground)]"
                    >
                      Subject
                    </label>
                    <input
                      id="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      placeholder="Let's discuss a project"
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition-all placeholder:text-[var(--muted-foreground)]/60 focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-medium text-[var(--foreground)]"
                    >
                      Your message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Tell me a little about what you have in mind..."
                      className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition-all placeholder:text-[var(--muted-foreground)]/60 focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/10"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[var(--accent)] px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[var(--accent)]/20"
                  >
                    Send message
                    <Send
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>

                  <p className="text-center text-xs text-[var(--muted-foreground)]">
                    This form opens your default email application to send
                    the message.
                  </p>
                </form>
              )}
            </div>
          </FadeIn>
        </div>

        {/* Bottom CTA */}
        <FadeIn>
          <section className="mt-16 rounded-3xl border border-[var(--accent)]/20 bg-[var(--accent-soft)]/40 p-8 text-center sm:p-12">
            <h2 className="font-[var(--font-space-grotesk)] text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
              Good things start with a conversation.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[var(--muted-foreground)]">
              Have an opportunity or an idea you&apos;d like to discuss?
              Don&apos;t hesitate to reach out.
            </p>

            <a
              href="mailto:YOUR_EMAIL@example.com"
              className="mt-7 inline-flex items-center gap-2 font-semibold text-[var(--accent)] transition-all hover:gap-3"
            >
              Say hello
              <ArrowUpRight size={18} />
            </a>
          </section>
        </FadeIn>
      </div>
    </main>
  );
}

   
