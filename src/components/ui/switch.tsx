"use client";

import { cn } from "@/lib/utils";

export function Switch({
  checked,
  onChange,
  label,
  disabled,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
}) {
  return (
    <label className={cn("inline-flex items-center gap-3 cursor-pointer select-none", disabled && "opacity-38 cursor-not-allowed")}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className="relative inline-flex h-8 shrink-0 items-center rounded-full transition-colors"
        style={{
          width: 52,
          background: checked ? "var(--md-primary)" : "var(--md-surface-container-highest)",
          border: checked ? "none" : "2px solid var(--md-outline)",
        }}
      >
        <span
          className="inline-block h-6 w-6 rounded-full shadow transition-transform"
          style={{
            transform: checked ? "translateX(24px)" : "translateX(2px)",
            background: checked ? "var(--md-on-primary)" : "var(--md-outline)",
          }}
        />
      </button>
      {label && <span className="md-body-medium" style={{ color: "var(--md-on-surface)" }}>{label}</span>}
    </label>
  );
}
