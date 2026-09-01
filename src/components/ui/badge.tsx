import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "secondary" | "outline" | "success" | "warning" | "destructive" | "accent";
}) {
  return (
    <span
      className={cn(
        "md-badge",
        variant === "default" && "md-badge-filled",
        variant === "secondary" && "md-badge-tonal",
        variant === "outline" && "border border-[var(--md-outline)] text-[var(--md-on-surface-variant)] bg-transparent",
        variant === "success" && "md-badge-success",
        variant === "warning" && "md-badge-warning",
        variant === "destructive" && "md-badge-error",
        variant === "accent" && "md-badge-tonal",
        className,
      )}
      {...props}
    />
  );
}
