"use client";
import { useState, useEffect } from "react";
import { GraduationCap, Eye, EyeOff, AlertCircle, CheckCircle, Lock, ArrowRight } from "lucide-react";

export function AdminLoginForm() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const [success, setSuccess] = useState(false);
  useEffect(() => { document.querySelector("[data-admin]")?.setAttribute("data-theme", "light"); }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setError(""); setLoading(true);
    try { const r = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) }); const d = await r.json(); if (d.ok) { setSuccess(true); setTimeout(() => { window.location.href = "/admin"; }, 600); } else setError(d.error || "Wrong password"); } catch { setError("Connection failed"); }
    setLoading(false);
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 16, background: "var(--md-surface)", fontFamily: "Inter, system-ui, sans-serif" }}>
      {/* Background decoration */}
      <div style={{ position: "fixed", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: "-20%", right: "-10%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, var(--md-primary-subtle, rgba(26,109,224,0.08)), transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: "-15%", left: "-10%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, var(--md-tertiary-container, #c0f0d3), transparent 70%)", opacity: 0.3 }} />
      </div>

      <div style={{ position: "relative", width: "100%", maxWidth: 420 }} className="md-anim-slide">
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ width: 72, height: 72, borderRadius: 22, background: "var(--md-primary-container, #d8e2fc)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", boxShadow: "var(--md-elevation-2, 0 1px 2px rgba(0,0,0,0.08), 0 2px 6px 2px rgba(0,0,0,0.06))" }}>
            <GraduationCap size={36} style={{ color: "var(--md-on-primary-container, #001a41)" }} />
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 400, color: "var(--md-on-surface, #181c20)", letterSpacing: "-0.5px" }}>NEB Notes</h1>
          <p style={{ fontSize: 14, color: "var(--md-on-surface-variant, #43474e)", marginTop: 6 }}>Admin Panel</p>
        </div>

        {/* Login Card */}
        <div style={{ background: "var(--md-surface-container-lowest, #ffffff)", borderRadius: 28, padding: "36px 32px 32px", boxShadow: "var(--md-elevation-2, 0 1px 2px rgba(0,0,0,0.08), 0 2px 6px 2px rgba(0,0,0,0.06))", border: "1px solid var(--md-outline-variant, #c3c6cf)" }}>
          <form onSubmit={handleSubmit}>
            {/* Error */}
            {error && (
              <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", borderRadius: 16, background: "var(--md-error-container, #ffdad6)", color: "var(--md-on-error-container, #410002)", marginBottom: 24 }}>
                <div style={{ width: 32, height: 32, borderRadius: 16, background: "var(--md-error, #ba1a1a)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <AlertCircle size={16} style={{ color: "var(--md-on-error, #ffffff)" }} />
                </div>
                <span style={{ fontSize: 14, fontWeight: 500 }}>{error}</span>
              </div>
            )}

            {/* Success */}
            {success && (
              <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", borderRadius: 16, background: "var(--md-success-container, #a4f5a6)", color: "var(--md-on-success-container, #002108)", marginBottom: 24 }}>
                <div style={{ width: 32, height: 32, borderRadius: 16, background: "var(--md-success, #146c2e)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <CheckCircle size={16} style={{ color: "#ffffff" }} />
                </div>
                <span style={{ fontSize: 14, fontWeight: 500 }}>Welcome back!</span>
              </div>
            )}

            {/* Password Field */}
            <div style={{ marginBottom: 28 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 500, letterSpacing: 0.5, color: "var(--md-on-surface-variant, #43474e)", marginBottom: 10, textTransform: "uppercase" }}>Password</label>
              <div style={{ position: "relative" }}>
                <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--md-on-surface-variant, #43474e)", display: "flex" }}>
                  <Lock size={18} />
                </div>
                <input
                  type={show ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  autoFocus
                  style={{
                    width: "100%", height: 56, padding: "0 52px 0 44px",
                    border: "1px solid var(--md-outline, #73777f)", borderRadius: 12,
                    background: "transparent", color: "var(--md-on-surface, #181c20)",
                    fontSize: 16, outline: "none", transition: "border-color 200ms, box-shadow 200ms",
                    boxSizing: "border-box",
                  }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = "var(--md-primary, #1a6de0)"; e.currentTarget.style.boxShadow = "0 0 0 1px var(--md-primary, #1a6de0)"; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = "var(--md-outline, #73777f)"; e.currentTarget.style.boxShadow = "none"; }}
                />
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  style={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", width: 40, height: 40, borderRadius: 20, border: "none", background: "transparent", color: "var(--md-on-surface-variant, #43474e)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 150ms" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "var(--md-on-surface-subtle, rgba(24,28,32,0.06))")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  {show ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || !password}
              style={{
                width: "100%", height: 56, borderRadius: 28,
                border: "none", fontSize: 15, fontWeight: 500, letterSpacing: 0.1,
                cursor: loading || !password ? "not-allowed" : "pointer",
                background: "var(--md-primary, #1a6de0)", color: "var(--md-on-primary, #ffffff)",
                opacity: loading || !password ? 0.5 : 1,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                transition: "all 200ms", boxShadow: loading ? "none" : "var(--md-elevation-1, 0 1px 2px rgba(0,0,0,0.08), 0 1px 3px 1px rgba(0,0,0,0.06))",
              }}
            >
              {loading ? (
                <div style={{ width: 20, height: 20, border: "2.5px solid rgba(255,255,255,0.3)", borderTopColor: "#ffffff", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
              ) : (
                <>Sign In <ArrowRight size={18} /></>
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <p style={{ textAlign: "center", fontSize: 12, color: "var(--md-on-surface-variant, #43474e)", marginTop: 24 }}>
          Protected area · Authorized personnel only
        </p>
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
