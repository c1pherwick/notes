"use client";

import { Printer } from "lucide-react";

export function PrintButton({
  label = "Print / Save as PDF",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors hover:bg-muted ${className}`}
    >
      <Printer className="h-4 w-4" /> {label}
    </button>
  );
}
