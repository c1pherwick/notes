"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import {
  BookOpen, ChevronDown, ChevronRight, LayoutDashboard, Menu, Plus, X,
  MessageSquare, BarChart3, RefreshCw, Sun, Moon, ExternalLink,
} from "lucide-react";
import { useAdmin } from "@/app/admin/_components/admin-provider";

/* ── Persistent localStorage hook ── */
function usePersist<T>(key: string, init: T): [T, (v: T) => void] {
  const [val, setVal] = useState<T>(() => {
    if (typeof window === "undefined") return init;
    try { const s = localStorage.getItem(key); return s !== null ? JSON.parse(s) : init; } catch { return init; }
  });
  const set = useCallback((v: T) => { setVal(v); try { localStorage.setItem(key, JSON.stringify(v)); } catch {} }, [key]);
  return [val, set];
}

/* ── Theme toggle ── */
function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [spin, setSpin] = useState(false);
  useEffect(() => {
    const s = localStorage.getItem("md-theme");
    const d = s === "dark" || (!s && matchMedia("(prefers-color-scheme:dark)").matches);
    setDark(d);
    document.querySelector("[data-admin]")?.setAttribute("data-theme", d ? "dark" : "light");
    document.documentElement.setAttribute("data-admin-theme", d ? "dark" : "light");
  }, []);
  const toggle = () => {
    setSpin(true);
    setTimeout(() => setSpin(false), 500);
    const n = !dark;
    setDark(n);
    localStorage.setItem("md-theme", n ? "dark" : "light");
    document.querySelector("[data-admin]")?.setAttribute("data-theme", n ? "dark" : "light");
    document.documentElement.setAttribute("data-admin-theme", n ? "dark" : "light");
  };
  return (
    <button onClick={toggle} className="md-btn-icon" title={dark ? "Light mode" : "Dark mode"} style={{ color: "var(--md-on-surface-variant)" }}>
      <span style={{ display: "inline-flex", transition: "transform 500ms cubic-bezier(0.2,0,0,1)", transform: spin ? "rotate(360deg)" : "none" }}>
        {dark ? <Sun size={20} /> : <Moon size={20} />}
      </span>
    </button>
  );
}

/* ── Nav items ── */
const NAV = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Messages", href: "/admin/contact-messages", icon: MessageSquare },
  { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
];

/* ── Sidebar ── */
function Sidebar({
  pathname, selectedClassId, classes, onNewClass,
  onCloseMobile, classesOpen, setClassesOpen,
}: {
  pathname: string;
  selectedClassId?: string | null;
  classes: { id: string; name: string; count: number }[];
  onNewClass?: () => void;
  onCloseMobile?: () => void;
  classesOpen: boolean;
  setClassesOpen: (v: boolean) => void;
}) {
  return (
    <div className="md-nav-drawer">
      {/* Logo — Expressive */}
      <Link href="/admin" className="sidebar-logo" style={{ textDecoration: "none" }}>
        <div style={{
          width: 44, height: 44, borderRadius: 16,
          background: "linear-gradient(135deg, var(--md-primary-container), var(--md-tertiary-container))",
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          boxShadow: "var(--md-elevation-1)",
        }}>
          <img src="/logo.png" alt="" width={26} height={26} style={{ borderRadius: 8 }} />
        </div>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: "var(--md-on-surface)", letterSpacing: "-0.4px" }}>NEB Notes</div>
          <div style={{ fontSize: 11, fontWeight: 500, color: "var(--md-on-surface-variant)", letterSpacing: 0.3, marginTop: 1 }}>Admin Panel</div>
        </div>
      </Link>

      {/* Nav links — Expressive */}
      <div className="sidebar-nav">
        <div style={{ padding: "12px 20px 8px", fontSize: 10, fontWeight: 700, letterSpacing: "1px", color: "var(--md-outline)", textTransform: "uppercase" }}>Navigation</div>
        {NAV.map(({ label, href, icon: Icon }) => {
          const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className="md-nav-drawer-item"
              onClick={onCloseMobile}
              style={{
                background: active ? "var(--md-secondary-container)" : "transparent",
                color: active ? "var(--md-on-secondary-container)" : "var(--md-on-surface-variant)",
                fontWeight: active ? 600 : 500,
              }}
            >
              <span className="md-nav-drawer-item-icon"><Icon size={20} /></span>
              <span style={{ flex: 1 }}>{label}</span>
              {active && <ChevronRight size={16} style={{ color: "var(--md-on-secondary-container)", opacity: 0.7 }} />}
            </Link>
          );
        })}
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: "var(--md-outline-variant)", margin: "4px 20px" }} />

      {/* Classes — Expressive, scrollable */}
      <div className="sidebar-classes">
        <div className="sidebar-classes-header">
          <button
            onClick={() => setClassesOpen(!classesOpen)}
            style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1px", cursor: "pointer", display: "flex", alignItems: "center", gap: 4, color: "var(--md-outline)", textTransform: "uppercase", background: "none", border: "none", padding: 0 }}
          >
            Classes
            <ChevronDown size={14} style={{ transition: "transform 200ms", transform: classesOpen ? "rotate(0)" : "rotate(-90deg)" }} />
          </button>
          {onNewClass && (
            <button onClick={onNewClass} className="md-btn-icon" style={{ width: 28, height: 28, color: "var(--md-on-surface-variant)" }}>
              <Plus size={16} />
            </button>
          )}
        </div>
        {classesOpen && classes.map((cls) => {
          const active = pathname === `/admin/${cls.id}` || pathname.startsWith(`/admin/${cls.id}/`);
          return (
            <Link
              key={cls.id}
              href={`/admin/${cls.id}`}
              className="md-nav-drawer-item"
              onClick={onCloseMobile}
              style={{
                background: active ? "var(--md-secondary-container)" : "transparent",
                color: active ? "var(--md-on-secondary-container)" : "var(--md-on-surface-variant)",
                fontWeight: active ? 600 : 500,
              }}
            >
              <span className="md-nav-drawer-item-icon"><BookOpen size={18} /></span>
              <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{cls.name}</span>
              {active ? (
                <ChevronRight size={14} style={{ color: "var(--md-on-secondary-container)", opacity: 0.7, flexShrink: 0 }} />
              ) : (
                <span style={{ fontSize: 11, fontWeight: 600, color: "var(--md-outline)", fontVariantNumeric: "tabular-nums", background: "var(--md-surface-container-highest)", padding: "2px 8px", borderRadius: 12 }}>{cls.count}</span>
              )}
            </Link>
          );
        })}
      </div>

      {/* Footer — Expressive */}
      <div className="sidebar-footer">
        <a href="/" target="_blank" style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 500, color: "var(--md-on-surface-variant)", textDecoration: "none", padding: "8px 12px", borderRadius: 12, transition: "all 150ms" }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "var(--md-surface-container-highest)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
        >
          View Site <ExternalLink size={14} />
        </a>
        <ThemeToggle />
      </div>
    </div>
  );
}

/* ── Shell ── */
export function AdminShell({
  children, title, search, setSearch,
  selectedClassId, onNewClass,
}: {
  children: React.ReactNode;
  title: string;
  search: string;
  setSearch: (v: string) => void;
  selectedClassId?: string | null;
  onSelectClass?: (id: string) => void;
  onNewClass?: () => void;
}) {
  const { data, refresh, loading } = useAdmin();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [classesOpen, setClassesOpen] = usePersist("admin-classes-open", true);
  const [refreshing, setRefreshing] = useState(false);
  const pathname = usePathname();

  const classes = data.classes.map((c) => ({
    id: c.id,
    name: c.name,
    count: data.subjects.filter((s) => s.classId === c.id).length,
  }));

  useEffect(() => {
    if (!mobileOpen) return;
    const h = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [mobileOpen]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await refresh();
    setTimeout(() => setRefreshing(false), 600);
  };

  const sp = { pathname, selectedClassId, classes, onNewClass, onCloseMobile: () => setMobileOpen(false), classesOpen, setClassesOpen };

  // Combined loading: refresh button or provider loading
  const isLoading = refreshing || loading;

  return (
    <div data-admin className="admin-shell">
      {/* Loading bar — Expressive */}
      {isLoading && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 9999 }}>
          <div style={{ height: 3, background: "var(--md-primary, #6750a4)", animation: "admin-load-bar 1.5s cubic-bezier(0.4,0,0.2,1) infinite" }} />
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="admin-sidebar hidden lg:block">
        <Sidebar {...sp} />
      </aside>

      {/* Mobile drawer overlay */}
      <div
        className="fixed inset-0 z-[90] lg:hidden"
        style={{ pointerEvents: mobileOpen ? "auto" : "none", visibility: mobileOpen ? "visible" : "hidden" }}
      >
        <div
          className="absolute inset-0"
          style={{ background: "rgba(0,0,0,0.32)", backdropFilter: "blur(4px)", opacity: mobileOpen ? 1 : 0, transition: "opacity 200ms" }}
          onClick={() => setMobileOpen(false)}
        />
        <div className="relative h-full" style={{ width: 288, transition: "transform 250ms cubic-bezier(0.2,0,0,1)", transform: mobileOpen ? "translateX(0)" : "translateX(-100%)" }}>
          <Sidebar {...sp} />
        </div>
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-4 right-4 md-btn-icon"
          style={{ background: "var(--md-surface)", boxShadow: "var(--md-elevation-2)", color: "var(--md-on-surface)", width: 40, height: 40, borderRadius: 20 }}
        >
          <X size={20} />
        </button>
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="md-top-app-bar">
          <button
            onClick={() => setMobileOpen(true)}
            className="md-btn-icon"
            style={{ display: "block", color: "var(--md-on-surface)" }}
          >
            <Menu size={22} />
          </button>
          <div className="md-top-app-bar-title">{title}</div>
          <button onClick={handleRefresh} className="md-btn-icon" title="Refresh" style={{ color: "var(--md-on-surface-variant)" }}>
            <span style={{ display: "inline-flex", transition: "transform 600ms cubic-bezier(0.2,0,0,1)", transform: refreshing ? "rotate(360deg)" : "none" }}>
              <RefreshCw size={20} />
            </span>
          </button>
          <ThemeToggle />
        </header>
        <main className="flex-1 overflow-y-auto" style={{ background: "var(--md-surface)" }}>
          <div style={{ padding: 24, maxWidth: 1400, margin: "0 auto" }} className="md-anim-slide">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
