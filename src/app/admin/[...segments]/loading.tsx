"use client";

import { useEffect, useState } from "react";

/** Skeleton rows that mimic the table layout while data loads */
function SkeletonRow() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", borderBottom: "1px solid var(--md-outline-variant, #c3c6cf)" }}>
      <div style={{ width: 20, height: 20, borderRadius: 4, background: "var(--md-surface-container-highest, #e1e3e8)" }} />
      <div style={{ width: 36, height: 36, borderRadius: 18, background: "var(--md-primary-container, #d8e2fc)" }} />
      <div style={{ flex: 1 }}>
        <div style={{ width: "40%", height: 14, borderRadius: 4, background: "var(--md-surface-container-highest, #e1e3e8)", marginBottom: 6 }} />
        <div style={{ width: "25%", height: 10, borderRadius: 4, background: "var(--md-surface-container-highest, #e1e3e8)", opacity: 0.5 }} />
      </div>
      <div style={{ width: 32, height: 22, borderRadius: 11, background: "var(--md-surface-container-highest, #e1e3e8)" }} />
      <div style={{ width: 32, height: 22, borderRadius: 11, background: "var(--md-surface-container-highest, #e1e3e8)" }} />
      <div style={{ display: "flex", gap: 4 }}>
        <div style={{ width: 34, height: 34, borderRadius: 17, background: "var(--md-surface-container-highest, #e1e3e8)" }} />
        <div style={{ width: 34, height: 34, borderRadius: 17, background: "var(--md-surface-container-highest, #e1e3e8)" }} />
      </div>
    </div>
  );
}

export default function SegmentLoading() {
  const [opacity, setOpacity] = useState(0.5);

  useEffect(() => {
    // Pulse animation
    const interval = setInterval(() => {
      setOpacity((o) => (o === 0.5 ? 1 : 0.5));
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div data-admin style={{ opacity, transition: "opacity 800ms ease-in-out" }}>
      {/* Breadcrumb skeleton */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        <div style={{ width: 80, height: 12, borderRadius: 4, background: "var(--md-surface-container-highest, #e1e3e8)" }} />
        <div style={{ width: 12, height: 12, borderRadius: 4, background: "var(--md-surface-container-highest, #e1e3e8)", opacity: 0.5 }} />
        <div style={{ width: 60, height: 12, borderRadius: 4, background: "var(--md-surface-container-highest, #e1e3e8)" }} />
      </div>

      {/* Header skeleton */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <div style={{ width: 180, height: 28, borderRadius: 6, background: "var(--md-surface-container-highest, #e1e3e8)", marginBottom: 8 }} />
          <div style={{ width: 240, height: 12, borderRadius: 4, background: "var(--md-surface-container-highest, #e1e3e8)", opacity: 0.5 }} />
        </div>
        <div style={{ width: 120, height: 40, borderRadius: 20, background: "var(--md-primary-container, #d8e2fc)" }} />
      </div>

      {/* Search skeleton */}
      <div style={{ width: 280, height: 44, borderRadius: 12, background: "var(--md-surface-container-highest, #e1e3e8)", marginBottom: 16, opacity: 0.7 }} />

      {/* Table skeleton */}
      <div style={{ border: "1px solid var(--md-outline-variant, #c3c6cf)", borderRadius: 12, overflow: "hidden" }}>
        {/* Header */}
        <div style={{ display: "flex", gap: 16, padding: "12px 16px", background: "var(--md-surface-container, #f2f4f7)", borderBottom: "1px solid var(--md-outline-variant, #c3c6cf)" }}>
          <div style={{ width: 20, height: 14, borderRadius: 4, background: "var(--md-surface-container-highest, #e1e3e8)" }} />
          <div style={{ flex: 1, height: 14, borderRadius: 4, background: "var(--md-surface-container-highest, #e1e3e8)" }} />
          <div style={{ width: 60, height: 14, borderRadius: 4, background: "var(--md-surface-container-highest, #e1e3e8)" }} />
          <div style={{ width: 60, height: 14, borderRadius: 4, background: "var(--md-surface-container-highest, #e1e3e8)" }} />
          <div style={{ width: 80, height: 14, borderRadius: 4, background: "var(--md-surface-container-highest, #e1e3e8)" }} />
        </div>
        {/* Rows */}
        <SkeletonRow />
        <SkeletonRow />
        <SkeletonRow />
      </div>
    </div>
  );
}
