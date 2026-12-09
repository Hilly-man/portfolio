"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FileText, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navItems, type SectionId } from "@/data/navigation";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

interface NavbarProps {
  /** "home" uses in-page anchors and tracks the active section. */
  variant?: "home" | "page";
}

export function Navbar({ variant = "home" }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<SectionId>("home");
  const onHome = variant === "home";

  const hrefFor = (id: SectionId) => {
    if (onHome) return `#${id}`;
    return id === "projects" ? "/projects" : `/#${id}`;
  };

  // Scroll state + active section tracking
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      if (!onHome) return;
      const threshold = window.innerHeight * 0.35;
      let current: SectionId = "home";
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= threshold) current = item.id;
      }
      // Bottom of page: highlight the last section
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = navItems[navItems.length - 1].id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onHome]);

  // Lock scroll and close on Escape while the mobile menu is open
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
        scrolled || open
          ? "border-b border-line bg-bg/80 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <nav aria-label="Primary" className="container-page flex h-[4.5rem] items-center justify-between gap-6">
        <Link
          href={onHome ? "#home" : "/"}
          className="group flex items-center gap-3"
          aria-label={`${profile.name} — home`}
          onClick={() => setOpen(false)}
        >
          <span className="relative block h-9 w-9 overflow-hidden rounded-full ring-1 ring-line-strong transition-[box-shadow] duration-300 group-hover:ring-accent-ink">
            <Image src={profile.avatar.src} alt="" fill sizes="36px" className="object-cover" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="whitespace-nowrap text-[0.95rem] font-medium tracking-tight">{profile.name}</span>
            <span className="mt-1 hidden whitespace-nowrap font-mono text-[0.62rem] uppercase tracking-[0.16em] text-fg-subtle sm:block">
              Engineer · Builder
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 xl:flex">
          {navItems.map((item) => {
            const isActive = onHome && active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={hrefFor(item.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-sm transition-colors",
                    isActive ? "text-fg" : "text-fg-muted hover:text-fg",
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-surface"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/resume"
            className="group hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-accent px-4 py-2.5 text-sm font-medium text-accent-contrast transition-colors hover:bg-fg hover:text-bg sm:inline-flex"
          >
            <FileText size={15} aria-hidden="true" />
            Resume
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 4.5rem)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-y-auto border-t border-line bg-bg xl:hidden"
          >
            <ul className="container-page flex flex-col py-6">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.04 }}
                  className="border-b border-line"
                >
                  <a
                    href={hrefFor(item.id)}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 py-4 text-3xl font-medium tracking-tight"
                  >
                    <span className="font-mono text-xs text-fg-subtle">0{i + 1}</span>
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="container-page pb-10">
              <Link
                href="/resume"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-contrast"
              >
                <FileText size={15} aria-hidden="true" /> Resume
              </Link>
              <p className="eyebrow mt-8">{profile.location}</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
