"use client";

import { useEffect, useState, type FormEvent } from "react";
import { profile } from "@/data/profile";
import { CloseIcon, PhotoIcon, SendIcon, SocialIcon } from "@/components/Icons";

export function SiteFooter() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [daisyOpen, setDaisyOpen] = useState(false);

  const contactEmail =
    profile.socials.find((social) => social.label === "Email")?.url ??
    "mailto:work.ibnumardini@gmail.com";

  useEffect(() => {
    if (!daisyOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDaisyOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [daisyOpen]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanMessage = message.trim();
    if (!cleanName || !cleanMessage) {
      setStatusMessage("Please fill in both your name and message.");
      return;
    }

    const subject = encodeURIComponent(`Hi from ${cleanName}`);
    const body = encodeURIComponent(cleanMessage);
    setStatusMessage("Opening your email client with the draft message.");
    window.location.href = `${contactEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <footer className="site-container pt-14 pb-12 md:pt-20 md:pb-16">
      <section
        aria-labelledby="ping-heading"
        className="squircle rounded-[32px] bg-[var(--bg-muted)] p-6 sm:p-10 md:p-12"
      >
        <div className="grid gap-8 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <p className="font-code text-xs uppercase tracking-wider text-[var(--ink-tertiary)]">
              Contact
            </p>
            <h2 id="ping-heading" className="type-section mt-2 text-[var(--ink-primary)]">
              Ping Me
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              Questions, collaborations, or just saying hi. I will pong back soon.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 md:col-span-7" noValidate>
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-xs font-medium text-[var(--ink-secondary)]"
              >
                Your name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Jane Doe"
                className="w-full min-h-11 rounded-2xl bg-[var(--bg-card)] px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-tertiary)] transition-colors hover:bg-[var(--bg-hover)]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-medium text-[var(--ink-secondary)]"
              >
                Your message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Tell me what you are building or ask a question."
                className="w-full resize-y rounded-2xl bg-[var(--bg-card)] px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-tertiary)] transition-colors hover:bg-[var(--bg-hover)]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[var(--accent-solid)] px-7 text-sm font-medium text-[var(--accent-solid-ink)] transition-colors duration-200 hover:bg-[var(--accent-solid-hover)] active:scale-[0.98]"
              >
                <span>Send via email</span>
                <SendIcon size={16} />
              </button>
              {statusMessage && (
                <p role="status" className="text-xs text-[var(--ink-secondary)]">
                  {statusMessage}
                </p>
              )}
            </div>
          </form>
        </div>
      </section>

      <div className="mt-8">
        <button
          type="button"
          onClick={() => setDaisyOpen(true)}
          aria-label="Open daisy photo and note"
          className="group squircle relative block h-36 w-full overflow-hidden rounded-[28px] bg-[var(--bg-muted)] text-left sm:h-44"
        >
          <img
            src="/images/daisy.jpg"
            alt="A field of white daisies"
            width={1200}
            height={320}
            loading="lazy"
            className="h-full w-full object-cover object-center saturate-[0.78] transition-all duration-500 group-hover:scale-[1.03] group-hover:saturate-100"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#071417]/88 via-[#071417]/55 to-[#071417]/20 transition-opacity duration-300 group-hover:from-[#071417]/82"
          />
          <div className="absolute inset-0 flex flex-col justify-between p-5 sm:flex-row sm:items-end sm:justify-between sm:p-7">
            <div className="max-w-md">
              <p className="font-code text-[11px] uppercase tracking-wider text-[#cef0f2]">
                Field note
              </p>
              <p className="font-editorial mt-1 text-2xl leading-tight tracking-[-0.02em] text-[#f1f5f7] sm:text-3xl">
                Daisies don&apos;t need to stand out alone.
              </p>
            </div>
            <span className="inline-flex h-10 w-fit items-center gap-2 rounded-full bg-[#071417]/75 px-4 text-xs font-medium text-[#f1f5f7] backdrop-blur-xs transition-colors duration-200 group-hover:bg-[#cef0f2] group-hover:text-[#071a1e]">
              <PhotoIcon size={14} />
              <span>Read note</span>
            </span>
          </div>
        </button>
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-4 text-sm text-[var(--ink-tertiary)] sm:flex-row">
        <p>
          &copy; {new Date().getFullYear()} {profile.name} ({profile.username})
        </p>
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {profile.socials.map((social) => (
            <a
              key={social.label}
              href={social.url}
              target={social.url.startsWith("mailto:") ? undefined : "_blank"}
              rel={social.url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              aria-label={social.label}
              title={social.label}
              className="inline-flex size-11 items-center justify-center rounded-full bg-[var(--bg-muted)] text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)]"
            >
              <SocialIcon name={social.icon} size={18} />
            </a>
          ))}
        </div>
      </div>

      {daisyOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) setDaisyOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Daisy note"
            className="squircle w-full max-w-lg rounded-[32px] bg-[var(--bg-canvas)] p-6"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <span className="font-code text-xs uppercase tracking-wider text-[var(--accent-text)]">
                Field note
              </span>
              <button
                type="button"
                onClick={() => setDaisyOpen(false)}
                aria-label="Close daisy dialog"
                className="inline-flex size-11 items-center justify-center rounded-full bg-[var(--bg-card)] text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-hover)]"
              >
                <CloseIcon size={18} />
              </button>
            </div>
            <img
              src="/images/daisy.jpg"
              alt="A field of white daisies"
              width={800}
              height={533}
              className="w-full rounded-[20px] object-cover"
            />
            <p className="font-editorial mt-5 text-center text-xl leading-snug text-[var(--ink-primary)] sm:text-2xl">
              Daisies don&apos;t need to stand out alone.
            </p>
            <p className="mt-2 text-center text-sm leading-relaxed text-[var(--ink-secondary)]">
              In their lush little clusters, they complement one another and create a small world
              full of joy.
            </p>
          </div>
        </div>
      )}
    </footer>
  );
}
