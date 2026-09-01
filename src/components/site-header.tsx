"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { GraduationCap, Menu, X, Home, Info, MessageCircle, ShieldCheck, Layers, Search, ArrowRight, Sparkles, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

function ThemeToggleSite() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("site-theme");
    const isDark = saved === "dark";
    setDark(isDark);
    if (isDark) document.documentElement.setAttribute("data-theme", "dark");
  }, []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    localStorage.setItem("site-theme", next ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
  };
  return (
    <button onClick={toggle} className="md-btn-icon" style={{ width: 40, height: 40 }} title={dark ? "Switch to light" : "Switch to dark"}>
      <span className="md-tip-bottom" data-tip={dark ? "Light mode" : "Dark mode"}>
        <SunMoon dark={dark} />
      </span>
    </button>
  );
}

function SunMoon({ dark }: { dark: boolean }) {
  return (
    <span
      style={{
        width: 22, height: 22, borderRadius: "50%", display: "inline-flex",
        alignItems: "center", justifyContent: "center",
        background: dark ? "var(--md-on-surface)" : "var(--md-tertiary-container)",
        color: dark ? "var(--md-surface)" : "var(--md-on-tertiary-container)",
        fontSize: 13, fontWeight: 700,
      }}
    >{dark ? "☾" : "☀"}</span>
  );
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  const navLinks = [
    { href: "/", label: "Home", icon: Home },
    { href: "/classes", label: "Classes", icon: Layers },
    { href: "/about", label: "About", icon: Info },
    { href: "/contact", label: "Contact", icon: MessageCircle },
  ];

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setMobileOpen(false); setSearchOpen(false); }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    setQuery("");
    if (q) router.push(`/classes?q=${encodeURIComponent(q)}`);
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 transition-all duration-300",
          scrolled
            ? "border-b border-[var(--md-outline-variant)] bg-[var(--md-surface)]/85 backdrop-blur-xl shadow-[var(--md-elevation-2)]"
            : "border-b border-transparent bg-[var(--md-surface)]"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2.5">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-[var(--md-shape-medium)] transition-transform group-hover:scale-105"
              style={{ background: "linear-gradient(135deg, var(--md-primary-container), var(--md-tertiary-container))", boxShadow: "var(--md-elevation-1)" }}
            >
              <GraduationCap className="h-5 w-5" style={{ color: "var(--md-primary)" }} />
            </div>
            <span className="flex flex-col leading-none">
              <span className="md-title-medium tracking-tight" style={{ color: "var(--md-on-surface)" }}>NEB Notes</span>
              <span className="md-label-small mt-0.5" style={{ color: "var(--md-on-surface-variant)" }}>Plus 2 · Nepal</span>
            </span>
          </Link>

          {/* Center nav (desktop) */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map(({ href, label, icon: Icon }) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all",
                    active
                      ? "bg-[var(--md-secondary-container)] text-[var(--md-on-secondary-container)]"
                      : "text-[var(--md-on-surface-variant)] hover:bg-[rgba(26,115,232,0.08)]"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                  {active && (
                    <span
                      className="absolute -bottom-[9px] left-1/2 h-1 w-4 -translate-x-1/2 rounded-full"
                      style={{ background: "var(--md-primary)" }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setSearchOpen(true)}
              className="hidden items-center gap-2 rounded-full border px-3 py-2 text-sm text-[var(--md-on-surface-variant)] transition-colors hover:bg-[var(--md-surface-container)] sm:flex"
              style={{ borderColor: "var(--md-outline)" }}
            >
              <Search className="h-4 w-4" />
              <span>Search</span>
              <kbd style={{ fontSize: 11, border: "1px solid var(--md-outline)", borderRadius: 4, padding: "0 4px", color: "var(--md-on-surface-variant)" }}>⌘K</kbd>
            </button>
            <ThemeToggleSite />
            <Link href="/classes" className="hidden md-btn md-btn-filled md-btn-icon-auto md:inline-flex" style={{ boxShadow: "var(--md-elevation-1)" }}>
              Explore <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className="md-btn-icon lg:hidden"
              style={{ width: 44, height: 44 }}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Search dialog */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-24">
          <button
            type="button"
            aria-label="Close search"
            onClick={() => setSearchOpen(false)}
            className="absolute inset-0 bg-black/30 backdrop-blur-sm md-anim-fade"
          />
          <div className="relative w-full max-w-xl rounded-2xl md-card md-card-elevated md-anim-scale" style={{ boxShadow: "var(--md-elevation-3)" }}>
            <form onSubmit={submitSearch} className="flex items-center gap-3 border-b px-5 py-4" style={{ borderColor: "var(--md-outline-variant)" }}>
              <Search className="h-5 w-5" style={{ color: "var(--md-primary)" }} />
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search classes, subjects, chapters..."
                className="w-full bg-transparent text-base outline-none"
                style={{ color: "var(--md-on-surface)" }}
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-full p-1 hover:bg-[var(--md-surface-container)]"
                aria-label="Close"
              >
                <X className="h-5 w-5" style={{ color: "var(--md-on-surface-variant)" }} />
              </button>
            </form>
            <div className="flex flex-wrap items-center gap-2 px-5 py-3">
              <span className="md-label-medium" style={{ color: "var(--md-on-surface-variant)" }}>Try:</span>
              {["Physics", "Class 12", "Maths", "English"].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => { setQuery(t); }}
                  className="md-chip"
                >{t}</button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-black/32 backdrop-blur-sm md-anim-fade"
          />
          <div className="absolute inset-y-0 left-0 flex w-80 flex-col md-anim-slide" style={{ background: "var(--md-surface-container-low)", boxShadow: "var(--md-elevation-3)" }}>
            <div className="flex h-20 items-center justify-between px-5" style={{ background: "linear-gradient(135deg, var(--md-primary-container), var(--md-tertiary-container))", borderBottom: "1px solid var(--md-outline-variant)" }}>
              <Link href="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
                <div className="flex h-10 w-10 items-center justify-center rounded-[var(--md-shape-medium)]" style={{ background: "var(--md-surface)" }}>
                  <GraduationCap className="h-5 w-5" style={{ color: "var(--md-primary)" }} />
                </div>
                <span className="flex flex-col leading-none">
                  <span className="md-title-medium" style={{ color: "var(--md-on-surface)" }}>NEB Notes</span>
                  <span className="md-label-small" style={{ color: "var(--md-on-surface-variant)" }}>Plus 2 · Nepal</span>
                </span>
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
                className="md-btn-icon"
                style={{ width: 40, height: 40 }}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="px-4 py-4">
              <button
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center gap-2 rounded-full border px-4 py-2.5 text-sm text-[var(--md-on-surface-variant)] hover:bg-[var(--md-surface)]"
                style={{ borderColor: "var(--md-outline)" }}
              >
                <Search className="h-4 w-4" /> Search...
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-1 py-1">
              <div className="md-nav-drawer-section-label">Navigation</div>
              {navLinks.map(({ href, label, icon: Icon }) => {
                const active = isActive(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className={cn("md-nav-drawer-item", active && "active")}
                  >
                    <span className="md-nav-drawer-item-icon">
                      <Icon className={cn("h-5 w-5", active ? "text-[var(--md-primary)]" : "")} />
                    </span>
                    {label}
                    {active && <ChevronRight className="ml-auto h-4 w-4 text-[var(--md-primary)]" />}
                  </Link>
                );
              })}

              <div className="md-divider md-divider-inset my-3" />

              <div className="md-nav-drawer-section-label">Legal</div>
              <Link
                href="/privacy"
                onClick={() => setMobileOpen(false)}
                className={cn("md-nav-drawer-item", pathname === "/privacy" && "active")}
              >
                <span className="md-nav-drawer-item-icon">
                  <ShieldCheck className={cn("h-5 w-5", pathname === "/privacy" ? "text-[var(--md-primary)]" : "")} />
                </span>
                Privacy Policy
              </Link>
            </nav>

            <div className="flex items-center gap-2 border-t px-5 py-4" style={{ borderColor: "var(--md-outline-variant)" }}>
              <span className="flex items-center gap-1.5 md-label-medium" style={{ color: "var(--md-primary)" }}>
                <Sparkles className="h-4 w-4" /> Free for all NEB students
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
