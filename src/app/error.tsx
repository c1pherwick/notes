"use client";

import { useState, useEffect, useCallback } from "react";
import { RefreshCw } from "lucide-react";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  const [status, setStatus] = useState<"idle" | "retrying" | "success">("idle");
  const [countdown, setCountdown] = useState(5);
  const [attempt, setAttempt] = useState(1);

  const isDbError = error?.message?.includes("timed out") || error?.message?.includes("waking up") || error?.message?.includes("ETIMEDOUT");

  const doRetry = useCallback(() => {
    setStatus("retrying");
    setTimeout(() => {
      setStatus("success");
      setTimeout(() => reset(), 400);
    }, 1200);
  }, [reset]);

  // Auto-retry for DB errors
  useEffect(() => {
    if (!isDbError || status !== "idle") return;
    const timer = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) { clearInterval(timer); doRetry(); return 0; }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isDbError, status, doRetry]);

  const handleRetry = () => {
    setAttempt((a) => a + 1);
    setCountdown(5);
    doRetry();
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--md-surface, #111318)", color: "var(--md-on-surface, #e2e3ea)", fontFamily: "Inter, system-ui, sans-serif" }}>
      <div style={{ textAlign: "center", maxWidth: 400, padding: 32 }}>
        {status === "success" ? (
          <div>
            <div style={{ width: 56, height: 56, borderRadius: 28, background: "var(--md-success-container, #005319)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--md-on-success-container, #a4f5a6)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <p style={{ fontSize: 14, color: "var(--md-on-surface-variant, #c3c6cf)" }}>Reconnected!</p>
          </div>
        ) : (
          <div>
            <div style={{ width: 56, height: 56, borderRadius: 28, background: "var(--md-surface-container-high, #282a2f)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
              <RefreshCw
                size={24}
                style={{ color: "var(--md-primary, #b3c9ff)", animation: status === "retrying" ? "spin 1s linear infinite" : "none" }}
              />
            </div>
            <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: 8 }}>
              {isDbError ? "Database is waking up" : "Something went wrong"}
            </h2>
            <p style={{ fontSize: 14, color: "var(--md-on-surface-variant, #c3c6cf)", marginBottom: 24, lineHeight: 1.5 }}>
              {isDbError
                ? `Auto-retry in ${countdown}s · Attempt ${attempt}`
                : "An unexpected error occurred. Click retry to try again."}
            </p>

            {isDbError && (
              <div style={{ marginBottom: 24 }}>
                <div style={{ height: 4, borderRadius: 2, background: "var(--md-surface-container-highest, #32353a)", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${((5 - countdown) / 5) * 100}%`, background: "var(--md-primary, #b3c9ff)", borderRadius: 2, transition: "width 1s linear" }} />
                </div>
              </div>
            )}

            <button
              onClick={handleRetry}
              disabled={status === "retrying"}
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "10px 24px", borderRadius: 9999,
                border: "none", fontSize: 14, fontWeight: 500,
                cursor: status === "retrying" ? "not-allowed" : "pointer",
                background: "var(--md-primary, #b3c9ff)", color: "var(--md-on-primary, #002f65)",
                opacity: status === "retrying" ? 0.6 : 1,
              }}
            >
              <RefreshCw size={16} style={{ animation: status === "retrying" ? "spin 1s linear infinite" : "none" }} />
              Retry
            </button>
          </div>
        )}
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
