"use client";

import { useEffect, useState } from "react";
import { GraduationCap } from "lucide-react";

export default function Loading() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex min-h-screen items-center justify-center"
      style={{
        background: "var(--md-surface)",
        color: "var(--md-on-surface)",
      }}
    >
      <div className="flex flex-col items-center">
        {/* Logo */}
        <div
          className="flex h-14 w-14 items-center justify-center rounded-2xl"
          style={{
            background: "var(--md-primary-container)",
            color: "var(--md-primary)",
          }}
        >
          <GraduationCap className="h-7 w-7" />
        </div>

        {/* Name */}
        <h1
          className="mt-4 text-lg font-bold tracking-tight"
          style={{ color: "var(--md-on-surface)" }}
        >
          NEB NOTES
        </h1>

        {/* Loading indicator */}
        <div
          className="mt-5 h-1 w-32 overflow-hidden rounded-full"
          style={{
            background: "var(--md-surface-container-highest)",
          }}
        >
          <div
            className="h-full w-1/2 rounded-full"
            style={{
              background: "var(--md-primary)",
              animation: "loading 1s ease-in-out infinite",
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes loading {
          0% {
            transform: translateX(-100%);
          }
          50% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(200%);
          }
        }
      `}</style>
    </div>
  );
}