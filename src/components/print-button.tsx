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
      className={`md-btn md-btn-outlined ${className}`}
    >
      <Printer className="h-4 w-4" /> {label}
    </button>
  );
}
