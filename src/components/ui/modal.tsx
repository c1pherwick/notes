"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Modal({
  title,
  onClose,
  children,
  footer,
  size = "md",
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: "md" | "lg";
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [onClose]);

  const node = (
    <div role="dialog" aria-modal="true" aria-label={title} className="md-dialog-backdrop md-anim-fade" style={{ position: "fixed", inset: 0, zIndex: 9999 }}>
      <button type="button" aria-label="Close dialog" onClick={onClose} className="absolute inset-0 cursor-default" tabIndex={-1} />
      <div className={cn("md-dialog md-anim-scale", size === "lg" ? "max-w-3xl" : "max-w-xl")} onClick={(e) => e.stopPropagation()}>
        <div className="md-dialog-header flex items-center justify-between pb-0">
          <h2 className="md-dialog-title">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="md-btn-icon" style={{ width: 36, height: 36 }}>
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="md-dialog-body">{children}</div>
        {footer && <div className="md-dialog-actions">{footer}</div>}
      </div>
    </div>
  );
  return typeof document !== "undefined" ? createPortal(node, document.body) : node;
}
