"use client";

import { useState, useEffect } from "react";
import { Loader2, Sparkles, CheckCircle, Shield, Zap } from "lucide-react";

export default function Loading() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (loaded) return null;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]">
      <div className="flex flex-col items-center gap-6 pt-8">
        <Sparkles className="h-20 w-20 mb-4" style={{ animation: "spin 1s linear infinite" }} />
        <h2 className="md-title-medium" style={{ fontWeight: 600 }}>NEB Notes</h2>
        <p className="md-body-medium" style={{ maxWidth: 300, textAlign: "center" }}>
          Loading study materials…
        </p>
      </div>
      <div className="md-progress-linear w-full md:w-64 mt-8" style={{ borderRadius: 0 }}>
        <div
          className="md-progress-linear-indeterminate"
          style={{ position: "relative" }}
        />
      </div>
      <p className="mt-4 text-[var(--md-on-primary-container)] text-sm">
        Please wait while we load your materials
      </p>
    </div>
  );
}