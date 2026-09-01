"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Info, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

export type SnackbarVariant = "success" | "error" | "info";

export interface SnackbarHandle {
  show: (message: string, variant?: SnackbarVariant) => void;
  node: React.ReactNode;
}

export function useSnackbar(): SnackbarHandle {
  const [state, setState] = useState<{ message: string; variant: SnackbarVariant } | null>(null);
  const [visible, setVisible] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = (message: string, variant: SnackbarVariant = "info") => {
    setState({ message, variant });
    setVisible(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setVisible(false), 3200);
  };

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const icon =
    state?.variant === "success" ? <CheckCircle2 className="h-5 w-5 shrink-0" />
    : state?.variant === "error" ? <AlertTriangle className="h-5 w-5 shrink-0" />
    : <Info className="h-5 w-5 shrink-0" />;

  const accent =
    state?.variant === "success" ? "var(--md-success)" :
    state?.variant === "error" ? "var(--md-error)" : "var(--md-primary)";

  return {
    show,
    node: (      <div
        role="status"
        aria-live="polite"
        className={cn(
          "fixed bottom-6 left-1/2 -translate-x-1/2 z-[999] transition-all duration-300",
          "flex items-center gap-3 px-4 py-3 rounded-[var(--md-shape-medium)]",
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none",
        )}
        style={{
          background: "var(--md-inverse-surface)",
          color: "var(--md-inverse-on-surface)",
          boxShadow: "var(--md-elevation-3)",
          maxWidth: "min(92vw, 30rem)",
          borderLeft: `4px solid ${accent}`,
        }}
      >
        <span style={{ color: accent }}>{icon}</span>
        <span className="md-body-medium">{state?.message}</span>
      </div>
    ),
  };
}
