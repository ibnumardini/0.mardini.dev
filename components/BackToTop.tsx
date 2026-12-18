"use client";

import { useEffect, useState } from "react";
import { ArrowUpIcon } from "@/components/Icons";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      title="Back to top"
      className="fixed right-5 bottom-5 z-40 inline-flex size-12 items-center justify-center rounded-full bg-[var(--bg-card)] text-[var(--ink-primary)] transition-colors duration-200 hover:bg-[var(--bg-hover)] active:scale-[0.96]"
    >
      <ArrowUpIcon size={18} />
    </button>
  );
}
