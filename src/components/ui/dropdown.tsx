"use client";

import { useEffect, useRef, useState } from "react";
import { MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

export function Dropdown({
  children,
  align = "right",
  label = "Actions",
}: {
  children: (close: () => void) => React.ReactNode;
  align?: "left" | "right";
  label?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: PointerEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDoc); document.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "md-btn-icon",
          open && "bg-[var(--md-secondary-container)] text-[var(--md-on-secondary-container)]",
        )}
        style={{ width: 36, height: 36 }}
      >
        <MoreHorizontal className="h-4 w-4" />
      </button>
      {open && (
        <div
          role="menu"
          className={cn(
            "absolute top-full z-50 mt-1 min-w-48 overflow-hidden rounded-[var(--md-shape-small)] py-1 md-anim-scale",
            align === "right" ? "right-0" : "left-0",
          )}
          style={{
            background: "var(--md-surface-container)",
            boxShadow: "var(--md-elevation-2)",
            border: "1px solid var(--md-outline-variant)",
          }}
        >
          {children(() => setOpen(false))}
        </div>
      )}
    </div>
  );
}

export function DropdownItem({
  icon,
  label,
  onClick,
  danger = false,
}: {
  icon?: React.ReactNode;
  label: string;
  onClick: (e: React.MouseEvent) => void;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm font-medium transition-colors md-state-layer",
        danger
          ? "text-[var(--md-error)] hover:bg-[var(--md-error-container)]"
          : "text-[var(--md-on-surface)] hover:bg-[var(--md-surface-container-high)]",
      )}
    >
      {icon && <span className="flex h-5 w-5 items-center justify-center shrink-0">{icon}</span>}
      {label}
    </button>
  );
}
