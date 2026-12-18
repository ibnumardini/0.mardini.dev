"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from "@/components/Icons";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
];

type Theme = "dark" | "light";

export function SiteHeader() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<Theme>("dark");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    setTheme(current);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [drawerOpen]);

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }
  }

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="site-container pt-5 pb-6 md:pt-6 md:pb-8">
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-3 rounded-full pr-2 transition-opacity hover:opacity-85"
        >
          <img
            src="/images/avatar.png"
            alt={profile.name}
            width={36}
            height={36}
            className="size-9 rounded-full object-cover bg-(--bg-card)"
          />
          <span className="font-editorial text-2xl tracking-[-0.03em] text-(--ink-primary) sm:text-[1.65rem]">
            {profile.username}
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full bg-(--bg-muted) p-1.5 md:flex"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium transition-colors duration-200 ${
                    active
                      ? "bg-(--bg-hover) text-(--ink-primary)"
                      : "text-(--ink-secondary) hover:text-(--ink-primary)"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="inline-flex size-11 items-center justify-center rounded-full bg-(--bg-card) text-(--ink-primary) transition-colors duration-200 hover:bg-(--bg-hover) active:scale-[0.97]"
          >
            {theme === "dark" ? <SunIcon size={18} /> : <MoonIcon size={18} />}
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-menu-drawer"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-(--accent-solid) px-5 text-sm font-medium text-(--accent-solid-ink) transition-colors duration-200 hover:bg-(--accent-solid-hover) active:scale-[0.98] md:hidden"
          >
            <MenuIcon size={16} />
            <span>Menu</span>
          </button>
        </div>
      </div>

      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-end bg-black/50 p-4 md:hidden"
          onClick={(event) => {
            if (event.target === event.currentTarget) setDrawerOpen(false);
          }}
        >
          <div
            id="mobile-menu-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="squircle w-full max-w-[21.5rem] rounded-[32px] bg-(--bg-canvas) p-6"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-(--ink-secondary)">
                Menu
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="inline-flex size-11 items-center justify-center rounded-full bg-(--bg-card) text-(--ink-primary) transition-colors hover:bg-(--bg-hover)"
              >
                <CloseIcon size={18} />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="mt-5 flex flex-col gap-2">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-12 items-center justify-between rounded-2xl px-4 text-xl font-medium transition-colors ${
                      active
                        ? "bg-(--bg-hover) text-(--ink-primary)"
                        : "text-(--ink-secondary) hover:bg-(--bg-muted) hover:text-(--ink-primary)"
                    }`}
                  >
                    <span>{link.label}</span>
                    {active && (
                      <span className="font-code text-xs text-(--accent-text)">Active</span>
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-6 flex items-center gap-3 rounded-[20px] bg-(--bg-muted) p-4">
              <img
                src="/images/avatar.png"
                alt={profile.name}
                width={44}
                height={44}
                className="size-11 rounded-full object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-(--ink-primary)">
                  {profile.name}
                </p>
                <p className="truncate text-xs text-(--ink-tertiary)">{profile.location}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
