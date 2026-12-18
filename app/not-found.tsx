import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="squircle mx-auto max-w-xl rounded-[32px] bg-[var(--bg-muted)] p-8 text-center sm:p-12">
      <p className="font-code text-xs uppercase tracking-wider text-[var(--accent-text)]">
        404
      </p>
      <h1 className="type-section mt-2 text-[var(--ink-primary)]">
        Page not found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
        The page you requested does not exist or may have moved.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-[var(--accent-solid)] px-7 text-sm font-medium text-[var(--accent-solid-ink)] transition-colors hover:bg-[var(--accent-solid-hover)]"
      >
        <span>Return home</span>
        <ArrowRightIcon size={16} />
      </Link>
    </section>
  );
}
