"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "motion/react";
import { Check, Copy, Send } from "lucide-react";
import { animateRevealSection } from "@/animations/scrollAnimations";
import { ColorIcon, TechLogo } from "@/components/TechLogo";
import { profileData } from "@/data/profile";

interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string; // honeypot
}

export function Contact() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [copied, setCopied] = useState(false);
  const [submitState, setSubmitState] = useState<{
    status: "idle" | "submitting" | "sent" | "fallback" | "error";
    message?: string;
    mailtoUrl?: string;
  }>({ status: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>();

  useEffect(() => {
    if (!sectionRef.current) return;
    return animateRevealSection(sectionRef.current);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  const onSubmit = async (data: ContactFormValues) => {
    setSubmitState({ status: "submitting" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        setSubmitState({
          status: "error",
          message:
            result.error || "Unable to send your message. Please try again.",
        });
        return;
      }

      if (result.delivered) {
        setSubmitState({
          status: "sent",
          message: "Message sent successfully. Thank you for reaching out!",
        });
        reset();
      } else {
        const mailtoUrl = `mailto:${profileData.email}?subject=${encodeURIComponent(
          data.subject
        )}&body=${encodeURIComponent(
          `From: ${data.name} (${data.email})\n\n${data.message}`
        )}`;
        setSubmitState({
          status: "fallback",
          message:
            result.message ||
            "Automated email delivery is not configured on this environment. You can send directly via your email client below.",
          mailtoUrl,
        });
      }
    } catch {
      setSubmitState({
        status: "error",
        message: "Network error while sending message. Please try again.",
      });
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="bg-stone-soft/45 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: direct channels */}
          <div className="lg:col-span-5">
            <p
              data-reveal
              className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent"
            >
              05 / Contact
            </p>
            <h2
              data-reveal
              className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
            >
              Let&apos;s build reliable software together.
            </h2>
            <p
              data-reveal
              className="mt-4 text-base leading-relaxed text-ink-muted"
            >
              Open to SDET, QA Automation Engineer, and Software Testing roles
              or collaboration opportunities. Feel free to send a note or
              connect directly.
            </p>

            <div data-reveal className="mt-8 space-y-4">
              <div className="flex items-center justify-between rounded-xl border border-border-hairline bg-surface p-4">
                <a
                  href={`mailto:${profileData.email}`}
                  className="flex items-center gap-3 text-sm font-medium text-ink hover:text-accent"
                >
                  <TechLogo name="Gmail" size={17} />
                  {profileData.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 rounded-md border border-border-hairline bg-paper px-2.5 py-1 font-mono text-[11px] text-ink-muted transition-colors hover:text-ink"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-accent" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={`tel:+91${profileData.phone}`}
                className="flex items-center gap-3 rounded-xl border border-border-hairline bg-surface p-4 text-sm font-medium text-ink transition-colors hover:border-ink/30"
              >
                <ColorIcon name="phone" size={17} />
                +91 {profileData.phone}
              </a>

              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-border-hairline bg-surface p-4 text-sm font-medium text-ink transition-colors hover:border-ink/30"
              >
                <TechLogo name="LinkedIn" size={17} />
                {profileData.linkedinDisplay}
              </a>

              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-border-hairline bg-surface p-4 text-sm font-medium text-ink transition-colors hover:border-ink/30"
              >
                <TechLogo name="GitHub" size={17} />
                {profileData.githubDisplay}
              </a>
            </div>
          </div>

          {/* Right column: validated contact form */}
          <div data-reveal className="lg:col-span-7">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="flex h-full flex-col rounded-2xl border border-border-hairline bg-surface p-6 sm:p-8"
            >
              {/* Honeypot field */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
                {...register("website")}
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    aria-invalid={errors.name ? "true" : "false"}
                    {...register("name", {
                      required: "Please enter your name.",
                      minLength: {
                        value: 2,
                        message: "Name must be at least 2 characters.",
                      },
                    })}
                    className="mt-2 w-full rounded-xl border border-border-hairline bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@company.com"
                    aria-invalid={errors.email ? "true" : "false"}
                    {...register("email", {
                      required: "Please enter your email address.",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Please enter a valid email address.",
                      },
                    })}
                    className="mt-2 w-full rounded-xl border border-border-hairline bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-ink"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="SDET opportunity or QA collaboration"
                  aria-invalid={errors.subject ? "true" : "false"}
                  {...register("subject", {
                    required: "Please provide a subject.",
                    minLength: {
                      value: 3,
                      message: "Subject must be at least 3 characters.",
                    },
                  })}
                  className="mt-2 w-full rounded-xl border border-border-hairline bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
                />
                {errors.subject && (
                  <p role="alert" className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                    {errors.subject.message}
                  </p>
                )}
              </div>

              <div className="mt-5 flex flex-1 flex-col">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-ink"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Tell me about your team, project, or role..."
                  aria-invalid={errors.message ? "true" : "false"}
                  {...register("message", {
                    required: "Please enter a message.",
                    minLength: {
                      value: 10,
                      message: "Message must be at least 10 characters.",
                    },
                  })}
                  className="mt-2 min-h-[130px] w-full flex-1 resize-y rounded-xl border border-border-hairline bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={submitState.status === "submitting"}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-ink/90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {submitState.status === "submitting"
                    ? "Sending..."
                    : "Send Message"}
                </button>

                <span className="font-mono text-xs text-ink-muted">
                  Direct reply to {profileData.email}
                </span>
              </div>

              {submitState.status !== "idle" &&
                submitState.status !== "submitting" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-5 rounded-xl border p-4 text-sm ${submitState.status === "sent"
                      ? "border-accent/30 bg-accent-soft text-accent"
                      : submitState.status === "fallback"
                        ? "border-border-hairline bg-paper text-ink"
                        : "border-red-300 bg-red-50 text-red-800 dark:border-red-800/60 dark:bg-red-950/40 dark:text-red-300"
                      }`}
                    role="status"
                  >
                    <p>{submitState.message}</p>
                    {submitState.mailtoUrl && (
                      <a
                        href={submitState.mailtoUrl}
                        className="mt-2 inline-flex items-center gap-1.5 font-medium text-accent underline underline-offset-4"
                      >
                        <TechLogo name="Gmail" size={15} />
                        Open pre-filled email in mail app
                      </a>
                    )}
                  </motion.div>
                )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
