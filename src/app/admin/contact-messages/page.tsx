"use client";
import { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { AdminShell } from "@/app/admin/_components/admin-shell";
import { Trash2, Eye, X, Mail, User, Clock, Inbox, ChevronUp, ChevronDown, Check } from "lucide-react";

type Message = { id: string; name: string; email?: string; class_level?: string; class?: string; message: string; created_at?: string; createdAt: string; };

function parseTs(d: string | number | undefined | null): number { if (!d) return 0; const n = Number(d); if (isNaN(n)) return 0; if (n > 1e12) return n; if (n > 1e9) return n * 1000; const t = new Date(String(d)).getTime(); return isNaN(t) ? 0 : t; }
function timeAgo(d: string | number | undefined | null) { const ts = parseTs(d); if (!ts) return ""; const s = Math.floor((Date.now() - ts) / 1000); if (s < 60) return "just now"; if (s < 3600) return `${Math.floor(s / 60)}m ago`; if (s < 86400) return `${Math.floor(s / 3600)}h ago`; return `${Math.floor(s / 86400)}d ago`; }
function fmtDate(d: string | number | undefined | null) { const ts = parseTs(d); if (!ts) return ""; return new Date(ts).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }); }
function fmtTime(d: string | number | undefined | null) { const ts = parseTs(d); if (!ts) return ""; return new Date(ts).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }); }

function SortHead({ label, k, active, dir, onToggle }: { label: string; k: string; active: boolean; dir: "asc" | "desc"; onToggle: (k: string) => void }) {
  return <th style={{ cursor: "pointer", userSelect: "none" }} onClick={() => onToggle(k)}><span style={{ display: "flex", alignItems: "center", gap: 4 }}>{label} {active && (dir === "asc" ? <ChevronUp size={14} /> : <ChevronDown size={14} />)}</span></th>;
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [sortKey, setSortKey] = useState("created_at");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [deleting, setDeleting] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const fetch_ = useCallback(async () => { try { const r = await fetch("/api/admin/contact-messages"); if (r.ok) { const j = await r.json(); setMessages(j.messages || []); } } catch {} finally { setLoading(false); } }, []);
  useEffect(() => { fetch_(); }, [fetch_]);
  const toggleSort = (k: string) => { if (sortKey === k) setSortDir((d) => d === "asc" ? "desc" : "asc"); else { setSortKey(k); setSortDir("asc"); } };

  const filtered = messages.filter((m) => !search || m.name.toLowerCase().includes(search.toLowerCase()) || m.message.toLowerCase().includes(search.toLowerCase()) || (m.email && m.email.toLowerCase().includes(search.toLowerCase())));
  const sorted = [...filtered].sort((a, b) => { if (sortKey === "created_at") { return sortDir === "asc" ? parseTs(a.created_at || a.createdAt) - parseTs(b.created_at || b.createdAt) : parseTs(b.created_at || b.createdAt) - parseTs(a.created_at || a.createdAt); } let va: string, vb: string; if (sortKey === "name") { va = a.name; vb = b.name; } else if (sortKey === "email") { va = a.email || ""; vb = b.email || ""; } else { va = a.class_level || a.class || ""; vb = b.class_level || b.class || ""; } return sortDir === "asc" ? va.localeCompare(vb) : vb.localeCompare(va); });
  const sel = messages.find((m) => m.id === selectedId);

  async function del(id: string) {
    setDeleting(id);
    try { await fetch(`/api/admin/contact-messages?id=${id}`, { method: "DELETE" }); setMessages((p) => p.filter((m) => m.id !== id)); if (selectedId === id) setSelectedId(null); } catch {} finally { setDeleting(null); }
  }

  const total = messages.length;
  const withEmail = messages.filter((m) => m.email).length;
  const thisWeek = messages.filter((m) => { const d = m.created_at || m.createdAt; return d && Date.now() - parseTs(d) < 7 * 86400000; }).length;

  return (
    <AdminShell title="Messages" search={search} setSearch={setSearch}>
      <div className="md-anim-slide">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <h1 className="md-headline-large" style={{ color: "var(--md-on-surface)" }}>Messages</h1>
            <p className="md-body-medium mt-1" style={{ color: "var(--md-on-surface-variant)" }}>
              {total} message{total !== 1 ? "s" : ""} from the contact form
            </p>
          </div>
          <button onClick={() => setConfirmClear(true)} disabled={total === 0} className="md-btn md-btn-outlined" style={{ color: "var(--md-error)", borderColor: "var(--md-error)", opacity: total === 0 ? 0.5 : 1 }}>
            <Trash2 size={16} /> Clear All
          </button>
        </div>

        {/* Stat Cards */}
        <div className="md-stagger grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {[
            { label: "Total", value: total, icon: Mail, bg: "var(--md-primary-container)", fg: "var(--md-on-primary-container)" },
            { label: "With Email", value: withEmail, icon: User, bg: "var(--md-tertiary-container)", fg: "var(--md-on-tertiary-container)" },
            { label: "This Week", value: thisWeek, icon: Clock, bg: "var(--md-success-container)", fg: "var(--md-on-success-container)" },
          ].map((s) => (
            <div key={s.label} className="md-stat-card">
              <div className="flex items-center gap-4">
                <div className="md-stat-card-icon" style={{ background: s.bg, color: s.fg }}><s.icon className="w-6 h-6" /></div>
                <div>
                  <div style={{ fontSize: 36, lineHeight: 1.1, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{s.value}</div>
                  <div className="md-body-medium" style={{ color: "var(--md-on-surface-variant)", marginTop: 4 }}>{s.label}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bulk Actions */}
        {selected.size > 0 && (
          <div className="md-anim-slide flex items-center gap-3 px-4 py-3 mb-4 rounded-[var(--md-shape-medium)]" style={{ background: "var(--md-primary-container)", color: "var(--md-on-primary-container)" }}>
            <span className="md-label-large">{selected.size} selected</span>
            <div className="flex-1" />
            <button onClick={() => setSelected(new Set())} className="md-btn md-btn-text" style={{ color: "var(--md-on-primary-container)" }}>Clear</button>
            <button onClick={async () => {
              const ids = [...selected];
              for (const id of ids) {
                try { await fetch(`/api/admin/contact-messages?id=${id}`, { method: "DELETE" }); } catch {}
              }
              setMessages((p) => p.filter((m) => !selected.has(m.id)));
              setSelected(new Set());
            }} className="md-btn md-btn-filled" style={{ background: "var(--md-error)", color: "var(--md-on-error)" }}>
              <Trash2 size={16} /> Delete Selected
            </button>
          </div>
        )}

        {/* Table */}
        <div className="md-table-container" style={{ overflow: "visible", maxWidth: "100%" }}>
          <table className="md-table" style={{ tableLayout: "fixed", width: "100%", maxWidth: "100%" }}>
            <colgroup>
              <col style={{ width: "7%" }} />
              <col style={{ width: "30%" }} />
              <col style={{ width: "20%" }} />
              <col style={{ width: "13%" }} />
              <col style={{ width: "15%" }} />
              <col style={{ width: "15%" }} />
            </colgroup>
            <thead>
              <tr>
                <th>
                  <button onClick={() => setSelected(selected.size === sorted.length && sorted.length > 0 ? new Set() : new Set(sorted.map((m) => m.id)))} className="md-checkbox" style={{ background: selected.size === sorted.length && sorted.length > 0 ? "var(--md-primary)" : "transparent", borderColor: selected.size === sorted.length && sorted.length > 0 ? "var(--md-primary)" : "var(--md-on-surface-variant)" }}>
                    {selected.size === sorted.length && sorted.length > 0 && <Check className="w-3 h-3" style={{ color: "var(--md-on-primary)" }} strokeWidth={3} />}
                  </button>
                </th>
                <SortHead label="Name" k="name" active={sortKey === "name"} dir={sortDir} onToggle={toggleSort} />
                <SortHead label="Email" k="email" active={sortKey === "email"} dir={sortDir} onToggle={toggleSort} />
                <SortHead label="Class" k="class_level" active={sortKey === "class_level"} dir={sortDir} onToggle={toggleSort} />
                <th>When</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} className="py-12 text-center md-body-medium" style={{ color: "var(--md-on-surface-variant)" }}>Loading...</td></tr>
              ) : sorted.length === 0 ? (
                <tr><td colSpan={6} className="py-16 text-center">
                  <Inbox className="h-10 w-10 mx-auto mb-3" style={{ color: "var(--md-outline)" }} />
                  <p className="md-body-large" style={{ color: "var(--md-on-surface-variant)" }}>{search ? "No messages match your search" : "No messages yet"}</p>
                </td></tr>
              ) : sorted.map((m) => (
                <tr key={m.id} className="cursor-pointer" onClick={() => setSelectedId(m.id)}>
                  <td onClick={(e) => e.stopPropagation()}>
                    <button onClick={() => { const n = new Set(selected); n.has(m.id) ? n.delete(m.id) : n.add(m.id); setSelected(n); }} className="md-checkbox" style={{ background: selected.has(m.id) ? "var(--md-primary)" : "transparent", borderColor: selected.has(m.id) ? "var(--md-primary)" : "var(--md-on-surface-variant)" }}>
                      {selected.has(m.id) && <Check className="w-3 h-3" style={{ color: "var(--md-on-primary)" }} strokeWidth={3} />}
                    </button>
                  </td>
                  <td style={{ overflow: "hidden" }}>
                    <div className="md-body-large" style={{ fontWeight: 500, color: "var(--md-on-surface)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.name}</div>
                    <div className="md-body-small" style={{ color: "var(--md-on-surface-variant)", marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.message}</div>
                  </td>
                  <td className="md-body-medium" style={{ color: m.email ? "var(--md-on-surface-variant)" : "var(--md-outline)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.email || "—"}</td>
                  <td><span className="md-badge md-badge-tonal">{m.class_level || m.class || "—"}</span></td>
                  <td style={{ overflow: "hidden" }}>
                    <div className="md-body-small" style={{ color: "var(--md-on-surface)", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{timeAgo(m.created_at || m.createdAt)}</div>
                    <div className="md-body-small" style={{ marginTop: 1, color: "var(--md-on-surface-variant)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: 11 }}>{fmtDate(m.created_at || m.createdAt)}</div>
                  </td>
                  <td>
                    <div className="flex justify-end items-center gap-0.5">
                      <span className="md-tooltip-wrap" data-tip="View message"><button onClick={(e) => { e.stopPropagation(); setSelectedId(m.id); }} className="md-btn-icon" style={{ width: 32, height: 32 }}><Eye size={16} /></button></span>
                      <span className="md-tooltip-wrap" data-tip="Delete message"><button onClick={(e) => { e.stopPropagation(); del(m.id); }} className="md-btn-icon" style={{ width: 32, height: 32, color: "var(--md-error)" }} disabled={deleting === m.id}>
                        {deleting === m.id ? <span style={{ width: 16, height: 16, border: "2px solid var(--md-error)", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.6s linear infinite" }} /> : <Trash2 size={16} />}
                      </button></span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {sorted.length > 0 && (
          <div className="mt-3 text-center md-body-small" style={{ color: "var(--md-on-surface-variant)" }}>
            Showing {sorted.length} of {total} message{total !== 1 ? "s" : ""}
          </div>
        )}
      </div>

      {/* Message Dialog */}
      {sel && typeof document !== "undefined" && createPortal(
        <div className="md-dialog-backdrop md-anim-fade" onClick={() => setSelectedId(null)} style={{ position: "fixed", inset: 0, zIndex: 9999 }}>
          <div className="md-dialog md-anim-scale" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 520 }}>
            <div style={{ padding: "24px 24px 16px" }}>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div style={{ width: 48, height: 48, borderRadius: "var(--md-shape-medium)", background: "var(--md-primary)", color: "var(--md-on-primary)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 600, flexShrink: 0 }}>
                    {sel.name.split(" ").map((w: string) => w[0]).join("").toUpperCase().slice(0, 2)}
                  </div>
                  <div>
                    <div className="md-title-large" style={{ color: "var(--md-on-surface)" }}>{sel.name}</div>
                    {sel.email && <a href={`mailto:${sel.email}`} className="md-body-small" style={{ color: "var(--md-primary)", textDecoration: "none" }}>{sel.email}</a>}
                  </div>
                </div>
                <button onClick={() => setSelectedId(null)} className="md-btn-icon" style={{ width: 36, height: 36 }}><X size={20} /></button>
              </div>
              <div className="flex items-center gap-2 mt-3 flex-wrap">
                {(sel.class_level || sel.class) && <span className="md-badge md-badge-filled">Class {sel.class_level || sel.class}</span>}
                {fmtDate(sel.created_at || sel.createdAt) && <span className="md-body-small" style={{ color: "var(--md-on-surface-variant)" }}>{fmtDate(sel.created_at || sel.createdAt)}{fmtTime(sel.created_at || sel.createdAt) && ` at ${fmtTime(sel.created_at || sel.createdAt)}`}</span>}
                {timeAgo(sel.created_at || sel.createdAt) && <span className="md-badge md-badge-tonal">{timeAgo(sel.created_at || sel.createdAt)}</span>}
              </div>
            </div>
            <div className="md-divider" />
            <div style={{ padding: "20px 24px" }}>
              <div className="md-label-medium mb-2" style={{ color: "var(--md-on-surface-variant)", textTransform: "uppercase" }}>Message</div>
              <div style={{ padding: "14px 18px", background: "var(--md-surface-container)", borderRadius: "var(--md-shape-medium)", whiteSpace: "pre-wrap", wordBreak: "break-word", color: "var(--md-on-surface)", lineHeight: 1.7, fontSize: 15 }}>
                {sel.message}
              </div>
            </div>
            <div className="md-divider" />
            <div className="md-dialog-actions">
              <button onClick={() => setSelectedId(null)} className="md-btn md-btn-text">Close</button>
              {sel.email && <a href={`mailto:${sel.email}?subject=Re: NEB Notes - Contact Form`} className="md-btn md-btn-tonal" style={{ textDecoration: "none" }}><Mail size={16} /> Reply</a>}
              <button onClick={() => del(sel.id)} className="md-btn md-btn-filled" style={{ background: "var(--md-error)", color: "var(--md-on-error)" }}>
                <Trash2 size={16} /> Delete
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Clear All Confirm */}
      {confirmClear && typeof document !== "undefined" && createPortal(
        <div className="md-dialog-backdrop md-anim-fade" onClick={() => setConfirmClear(false)} style={{ position: "fixed", inset: 0, zIndex: 9999 }}>
          <div className="md-dialog md-anim-scale" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 420 }}>
            <div style={{ display: "flex", gap: 16, padding: 24 }}>
              <div style={{ width: 44, height: 44, borderRadius: "var(--md-radius-md)", background: "var(--md-error-container)", color: "var(--md-error)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Trash2 size={20} /></div>
              <div><div className="md-title-large" style={{ color: "var(--md-on-surface)" }}>Delete all messages?</div><div className="md-body-medium mt-1" style={{ color: "var(--md-on-surface-variant)" }}>This will permanently delete all {total} messages. This cannot be undone.</div></div>
            </div>
            <div className="md-divider" />
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, padding: "12px 24px 20px" }}>
              <button onClick={() => setConfirmClear(false)} className="md-btn md-btn-text">Cancel</button>
              <button onClick={() => { setConfirmClear(false); fetch("/api/admin/contact-messages", { method: "DELETE" }).then(() => { setMessages([]); setSelected(new Set()); }); }} className="md-btn md-btn-filled" style={{ background: "var(--md-error)", color: "var(--md-on-error)" }}><Trash2 size={16} /> Delete All</button>
            </div>
          </div>
        </div>,
        document.body
      )}

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </AdminShell>
  );
}
