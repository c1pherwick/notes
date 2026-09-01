import * as React from "react";
import { cn } from "@/lib/utils";

const base =
  "md-btn md-ripple inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all outline-none disabled:pointer-events-none disabled:opacity-38 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0";

const variants = {
  default: "md-btn-filled",
  destructive: "md-btn-filled",
  outline: "md-btn-outlined",
  secondary: "md-btn-tonal",
  ghost: "md-btn-text",
  link: "md-btn-text underline-offset-4 hover:underline",
};

const sizes = {
  default: "h-10 px-6",
  sm: "h-8 rounded-full px-4 text-xs",
  lg: "h-11 rounded-full px-8",
  icon: "md-btn-icon",
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => (
    <button
      ref={ref}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  ),
);
Button.displayName = "Button";
