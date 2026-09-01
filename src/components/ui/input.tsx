import * as React from "react";
import { cn } from "@/lib/utils";

const fieldBase = (error?: boolean) =>
  cn(
    "flex w-full rounded-[var(--md-shape-extra-small)] border bg-[var(--md-surface)] text-[var(--md-on-surface)] transition-colors outline-none placeholder:text-[var(--md-on-surface-variant)] disabled:cursor-not-allowed disabled:opacity-38 read-only:opacity-60",
    error
      ? "border-[var(--md-error)] hover:border-[var(--md-error)] focus-visible:border-2 focus-visible:border-[var(--md-error)]"
      : "border-[var(--md-outline)] hover:border-[var(--md-on-surface)] focus-visible:border-2 focus-visible:border-[var(--md-primary)]",
  );

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, ...props }, ref) => (
    <input ref={ref} className={cn(fieldBase(error), "h-12 px-4 py-3 text-sm", className)} {...props} />
  ),
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement> & { error?: boolean }>(
  ({ className, error, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(fieldBase(error), "min-h-[100px] px-4 py-3 text-sm leading-relaxed", className)}
      {...props}
    />
  ),
);
Textarea.displayName = "Textarea";

export function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("md-label-medium text-[var(--md-on-surface-variant)] leading-6", className)}
      {...props}
    />
  );
}

export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement> & { error?: boolean }>(
  ({ className, error, children, ...props }, ref) => (
    <select
      ref={ref}
      className={cn(
        fieldBase(error),
        "h-12 appearance-none pr-9 pl-4 text-sm [background-image:linear-gradient(45deg,transparent_50%,currentColor_50%),linear-gradient(135deg,currentColor_50%,transparent_50%)] [background-position:calc(100%-12px)_50%,calc(100%-7px)_50%] [background-size:5px_5px,5px_5px] [background-repeat:no-repeat]",
        className,
      )}
      {...props}
    >
      {children}
    </select>
  ),
);
Select.displayName = "Select";

export interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  error?: string;
  hint?: string;
  trailing?: React.ReactNode;
}

export function TextField({ label, error, hint, trailing, id, className, value, ...props }: TextFieldProps) {
  const inputId = id || React.useId();
  const showError = !!error;
  return (
    <div className={cn("relative", className)}>
      <input
        id={inputId}
        value={value}
        className={cn(
          "peer h-14 w-full rounded-[var(--md-shape-extra-small)] border bg-[var(--md-surface)] px-4 pt-5 pb-1 text-[var(--md-on-surface)] outline-none transition-colors placeholder:text-transparent disabled:cursor-not-allowed disabled:opacity-38",
          showError
            ? "border-[var(--md-error)] focus-visible:border-2 focus-visible:border-[var(--md-error)]"
            : "border-[var(--md-outline)] hover:border-[var(--md-on-surface)] focus-visible:border-2 focus-visible:border-[var(--md-primary)]",
        )}
        placeholder=" "
        {...props}
      />
      <label
        htmlFor={inputId}
        className={cn(
          "pointer-events-none absolute left-4 top-1/2 origin-left -translate-y-1/2 transition-all duration-200 peer-focus:top-2.5 peer-focus:translate-y-0 peer-focus:text-xs",
          "peer-[:not(:placeholder-shown)]:top-2.5 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-xs",
          showError ? "text-[var(--md-error)]" : "text-[var(--md-on-surface-variant)] peer-focus:text-[var(--md-primary)]",
        )}
      >
        {label}
      </label>
      {trailing && (
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">{trailing}</div>
      )}
      {showError ? (
        <p className="mt-1.5 px-4 text-xs" style={{ color: "var(--md-error)" }}>{error}</p>
      ) : hint ? (
        <p className="mt-1.5 px-4 text-xs" style={{ color: "var(--md-on-surface-variant)" }}>{hint}</p>
      ) : null}
    </div>
  );
}
