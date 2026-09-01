"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { GraduationCap, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/classes", label: "Notes" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const active = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className="sticky top-0 z-50 w-full border-b"
      style={{
        background: "var(--md-surface)",
        borderColor: "var(--md-outline-variant)",
      }}
    >
      <div
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-3 no-underline"
        >
          <span
            className="flex h-10 w-10 items-center justify-center rounded-xl"
            style={{
              background: "var(--md-primary-container)",
            }}
          >
            <GraduationCap
              className="h-5 w-5"
              style={{ color: "var(--md-primary)" }}
            />
          </span>

          <div className="flex flex-col">
            <span
              className="text-base font-bold leading-tight"
              style={{ color: "var(--md-on-surface)" }}
            >
              NEB NOTES
            </span>

            <span
              className="text-xs leading-tight"
              style={{ color: "var(--md-on-surface-variant)" }}
            >
              Study. Learn. Grow.
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-semibold transition-all",
                active(link.href)
                  ? "bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]"
                  : "text-[var(--md-on-surface-variant)] hover:bg-[var(--md-surface-container)]"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button ONLY */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-[var(--md-surface-container)] md:hidden"
          style={{
            color: "var(--md-on-surface)",
          }}
        >
          {open ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <div
          className="md:hidden border-t"
          style={{
            background: "var(--md-surface)",
            borderColor: "var(--md-outline-variant)",
          }}
        >
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3 sm:px-6">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                  active(link.href)
                    ? "bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]"
                    : "text-[var(--md-on-surface-variant)] hover:bg-[var(--md-surface-container)]"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
