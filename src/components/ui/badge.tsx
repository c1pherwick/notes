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
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-bold leading-4",
        variant === "default" && "border-transparent bg-primary text-primary-foreground",
        variant === "secondary" && "border-transparent bg-primary/10 text-primary",
        variant === "outline" && "border-border bg-background text-muted-foreground",
        variant === "success" && "border-transparent bg-success text-success-foreground",
        variant === "warning" && "border-transparent bg-warning text-warning-foreground",
        variant === "destructive" && "border-transparent bg-destructive text-destructive-foreground",
        variant === "accent" && "border-transparent bg-accent text-accent-foreground",
        className,
      )}
      {...props}
    />
  );
}
