"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import { AdminShell } from "@/app/admin/_components/admin-shell";
import {
  BarChart3, Eye, Users, FileText, BookOpen, Globe, Monitor, Smartphone, Tablet,
  Search, TrendingUp, Clock, ArrowUpRight, ExternalLink, Hash,
  CheckCircle, ArrowRightLeft, ScrollText, FlaskConical, Send,
  GraduationCap, Layers,
} from "lucide-react";

type AnalyticsData = {
  totals: { events: number; pageViews: number; uniqueVisitorsWeek: number; noteViews: number; chapterViews: number; searches: number; };
  today: { events: number; pageViews: number; uniqueVisitors: number; };
  hourly: { ts: number; count: number; }[];
  daily: { ts: number; count: number; }[];
  topPages: { name: string; rawPath: string; count: number; }[];
  eventBreakdown: { name: string; count: number; }[];
  referrers: { referrer: string; count: number; }[];
  devices: { device: string; count: number; }[];
  recent: { eventName: string; pagePath: string; rawPath: string; eventData: string; createdAt: number; }[];
  popularClasses: { name: string; rawPath: string; count: number; }[];
  popularStreams: { name: string; rawPath: string; count: number; }[];
  popularSubjects: { name: string; rawPath: string; count: number; }[];
  popularChapters: { name: string; rawPath: string; count: number; }[];
};

function timeAgo(d: number) { const s = Math.floor((Date.now() - d) / 1000); if (s < 60) return "just now"; if (s < 3600) return `${Math.floor(s / 60)}m ago`; if (s < 86400) return `${Math.floor(s / 3600)}h ago`; return `${Math.floor(s / 86400)}d ago`; }
function fmtDateTime(d: number) { if (!d) return ""; const dt = new Date(d); return `${dt.toLocaleDateString("en-US", { month: "short", day: "numeric" })} at ${dt.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}`; }

const EVENT_LABELS: Record<string, string> = {
  page_view: "Page Views", chapter_view: "Chapter Views", note_view: "Note Reads",
  mcq_answer: "MCQ Answers", tab_switch: "Tab Switches", scroll_depth: "Scroll Depth",
  ab_exposure: "A/B Tests", contact_submit: "Contact Forms", search: "Searches",
};

const EVENT_ICONS: Record<string, any> = {
  page_view: Eye, chapter_view: BookOpen, note_view: FileText, mcq_answer: CheckCircle,
  tab_switch: ArrowRightLeft, scroll_depth: ScrollText, ab_exposure: FlaskConical,
  contact_submit: Send, search: Search,
};

/* ═══ Area Chart ═══ */
function AreaChart({ data, color, height = 200 }: { data: { label: string; value: number }[]; color: string; height?: number }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [tip, setTip] = useState<{ x: number; y: number; label: string; value: number; idx: number } | null>(null);
  if (!data.length) return <div style={{ padding: "32px 0", textAlign: "center", fontSize: 12, color: "var(--md-on-surface-variant)" }}>No data available</div>;
  const maxVal = Math.max(...data.map(d => d.value), 1);
  const w = 600, h = height;
  const pad = { top: 20, right: 16, bottom: 36, left: 44 };
  const cW = w - pad.left - pad.right, cH = h - pad.top - pad.bottom;
  const pts = data.map((d, i) => ({ x: pad.left + (i / Math.max(data.length - 1, 1)) * cW, y: pad.top + cH - (d.value / maxVal) * cH }));
  let path = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) { const cpx = (pts[i - 1].x + pts[i].x) / 2; path += ` C ${cpx} ${pts[i - 1].y}, ${cpx} ${pts[i].y}, ${pts[i].x} ${pts[i].y}`; }
  const area = path + ` L ${pts[pts.length - 1].x} ${pad.top + cH} L ${pts[0].x} ${pad.top + cH} Z`;
  const yTicks = Array.from({ length: 5 }, (_, i) => ({ val: Math.round((maxVal / 4) * i), y: pad.top + cH - (i / 4) * cH }));
  const step = Math.max(1, Math.floor(data.length / 8));
  const xLabels = data.filter((_, i) => i % step === 0 || i === data.length - 1);
  const gid = `g${Math.random().toString(36).slice(2, 8)}`;

  const onMove = (e: React.MouseEvent) => {
    const svg = svgRef.current; if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * w;
    let ci = 0, cd = Infinity;
    pts.forEach((p, i) => { const d = Math.abs(p.x - sx); if (d < cd) { cd = d; ci = i; } });
    if (cd < 40 && data[ci].value > 0) setTip({ x: (pts[ci].x / w) * 100, y: (pts[ci].y / h) * 100, label: data[ci].label, value: data[ci].value, idx: ci });
    else setTip(null);
  };

  return (
    <div style={{ position: "relative" }}>
      {tip && (
        <div style={{ position: "absolute", left: `${tip.x}%`, top: `${tip.y - 8}%`, transform: "translate(-50%, -100%)", background: "var(--md-inverse-surface)", color: "var(--md-inverse-on-surface)", padding: "6px 12px", borderRadius: 4, fontSize: 12, fontWeight: 500, whiteSpace: "nowrap", pointerEvents: "none", zIndex: 10, boxShadow: "var(--md-elevation-2)" }}>
          <div style={{ fontWeight: 700, fontSize: 14 }}>{tip.value.toLocaleString()}</div>
          <div style={{ opacity: 0.8, marginTop: 2 }}>{tip.label}</div>
        </div>
      )}
      <svg ref={svgRef} viewBox={`0 0 ${w} ${h}`} style={{ width: "100%", height: "auto", cursor: "crosshair" }} onMouseMove={onMove} onMouseLeave={() => setTip(null)}>
        <defs><linearGradient id={gid} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity={0.25} /><stop offset="100%" stopColor={color} stopOpacity={0.02} /></linearGradient></defs>
        {yTicks.map(t => <g key={t.y}><line x1={pad.left} y1={t.y} x2={w - pad.right} y2={t.y} stroke="var(--md-outline-variant)" strokeWidth={1} strokeDasharray="4 4" /><text x={pad.left - 6} y={t.y + 4} textAnchor="end" fill="var(--md-on-surface-variant)" fontSize={10}>{t.val}</text></g>)}
        <path d={area} fill={`url(#${gid})`} />
        <path d={path} fill="none" stroke={color} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
        {pts.map((p, i) => data[i].value > 0 && <circle key={i} cx={p.x} cy={p.y} r={tip?.idx === i ? 5 : 3} fill={color} stroke="var(--md-surface)" strokeWidth={1.5} style={{ transition: "r 100ms" }} />)}
        {xLabels.map((d, i) => { const x = pad.left + (data.indexOf(d) / Math.max(data.length - 1, 1)) * cW; return <text key={i} x={x} y={h - 8} textAnchor="middle" fill="var(--md-on-surface-variant)" fontSize={9}>{d.label}</text>; })}
        {tip && <><line x1={pts[tip.idx].x} y1={pad.top} x2={pts[tip.idx].x} y2={pad.top + cH} stroke={color} strokeWidth={1} strokeDasharray="3 3" opacity={0.5} /><circle cx={pts[tip.idx].x} cy={pts[tip.idx].y} r={7} fill={color} opacity={0.15} /><circle cx={pts[tip.idx].x} cy={pts[tip.idx].y} r={5} fill={color} stroke="var(--md-surface)" strokeWidth={2} /></>}
      </svg>
    </div>
  );
}

/* ═══ Stat Card ═══ */
function Stat({ label, value, icon: Icon, bg, fg, sub }: { label: string; value: number; icon: any; bg: string; fg: string; sub?: string }) {
  return (
    <div className="md-stat-card" style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <div className="md-stat-card-icon" style={{ background: bg, color: fg }}><Icon className="w-6 h-6" /></div>
      <div>
        <div style={{ fontSize: 36, lineHeight: 1.1, fontWeight: 700, color: "var(--md-on-surface)", fontVariantNumeric: "tabular-nums" }}>{value.toLocaleString()}</div>
        <div className="md-body-medium" style={{ color: "var(--md-on-surface-variant)", marginTop: 4 }}>{label}</div>
        {sub && <div className="md-badge md-badge-success" style={{ marginTop: 6, fontSize: 11 }}>{sub}</div>}
      </div>
    </div>
  );
}

/* ═══ Event Type Bar — full-width stacked row ═══ */
function EventTypeBar({ name, count, max }: { name: string; count: number; max: number }) {
  const label = EVENT_LABELS[name] || name;
  const Icon = EVENT_ICONS[name] || BarChart3;
  const pct = max > 0 ? (count / max) * 100 : 0;
  return (
    <div className="md-tooltip-wrap" data-tip={`${label}: ${count} events`} style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 16 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: "var(--md-primary-subtle)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Icon size={14} style={{ color: "var(--md-primary)" }} />
          </div>
          <span style={{ fontSize: 14, fontWeight: 500, color: "var(--md-on-surface)" }}>{label}</span>
        </div>
        <span style={{ fontSize: 13, fontWeight: 600, color: "var(--md-on-surface)", fontVariantNumeric: "tabular-nums" }}>{count}</span>
      </div>
      <div style={{ height: 8, background: "var(--md-surface-container-highest)", borderRadius: 4, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${pct}%`, background: "var(--md-primary)", borderRadius: 4, transition: "width 800ms cubic-bezier(0.4, 0, 0.2, 1)" }} />
      </div>
    </div>
  );
}

/* ═══ Device Bar ═══ */
function DeviceBar({ device, count, total }: { device: string; count: number; total: number }) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  const Icon = device === "Mobile" ? Smartphone : device === "Tablet" ? Tablet : Monitor;
  return (
    <div className="md-tooltip-wrap" data-tip={`${device}: ${count} views (${pct}%)`} style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 16 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: "var(--md-tertiary-container)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Icon size={14} style={{ color: "var(--md-tertiary)" }} />
          </div>
          <span style={{ fontSize: 14, fontWeight: 500, color: "var(--md-on-surface)" }}>{device}</span>
        </div>
        <span style={{ fontSize: 13, fontWeight: 600, color: "var(--md-on-surface)", fontVariantNumeric: "tabular-nums" }}>{count} <span style={{ fontWeight: 400, color: "var(--md-on-surface-variant)" }}>({pct}%)</span></span>
      </div>
      <div style={{ height: 8, background: "var(--md-surface-container-highest)", borderRadius: 4, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${pct}%`, background: "var(--md-tertiary)", borderRadius: 4, transition: "width 800ms cubic-bezier(0.4, 0, 0.2, 1)" }} />
      </div>
    </div>
  );
}

/* ═══ Ranked Item ═══ */
function Ranked({ rank, name, count, color, bgColor }: { rank: number; name: string; count: number; color: string; bgColor: string }) {
  return (
    <div className="md-tooltip-wrap" data-tip={`${count} views`} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px solid var(--md-outline-variant)" }}>
      <div style={{ width: 32, height: 32, borderRadius: rank <= 3 ? 16 : 8, background: rank <= 3 ? bgColor : "var(--md-surface-container-highest)", color: rank <= 3 ? color : "var(--md-on-surface-variant)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, flexShrink: 0 }}>
        {rank}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>{name}</div>
      <span className="md-badge md-badge-tonal" style={{ flexShrink: 0 }}>{count}</span>
    </div>
  );
}

/* ═══ Section ═══ */
function Section({ title, icon: Icon, count, children }: { title: string; icon?: any; count?: number; children: React.ReactNode }) {
  return (
    <div className="md-card md-card-outlined" style={{ padding: 24 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div className="md-title-medium" style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--md-on-surface)" }}>
          {Icon && <Icon size={18} style={{ color: "var(--md-on-surface-variant)" }} />}
          {title}
        </div>
        {count !== undefined && <span className="md-badge md-badge-tonal">{count}</span>}
      </div>
      {children}
    </div>
  );
}

/* ═══ Main Page ═══ */
export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"overview" | "content" | "traffic">("overview");
  const [search, setSearch] = useState("");

  const fetch_ = useCallback(async () => {
    try { const r = await fetch("/api/analytics"); if (r.ok) setData(await r.json()); } catch {} finally { setLoading(false); }
  }, []);
  useEffect(() => { fetch_(); }, [fetch_]);

  if (loading) return <AdminShell title="Analytics" search="" setSearch={() => {}}>
    <div style={{ padding: 64, textAlign: "center", fontSize: 16, color: "var(--md-on-surface-variant)" }}>Loading analytics...</div>
  </AdminShell>;
  if (!data) return <AdminShell title="Analytics" search="" setSearch={() => {}}>
    <div style={{ padding: 64, textAlign: "center", fontSize: 16, color: "var(--md-error)" }}>Failed to load analytics</div>
  </AdminShell>;

  const now = new Date();
  const hLabels = data.hourly.map(h => new Date(h.ts).getHours().toString().padStart(2, "0") + ":00");
  const dLabels = data.daily.map(d => { const dt = new Date(d.ts); return `${dt.getMonth() + 1}/${dt.getDate()}`; });
  const devTotal = data.devices.reduce((s, d) => s + d.count, 0) || 1;
  const evMax = Math.max(...data.eventBreakdown.map(e => e.count), 1);
  const refTotal = data.referrers.reduce((s, r) => s + r.count, 0) || 1;

  return (
    <AdminShell title="Analytics" search={search} setSearch={setSearch}>
      <div className="md-anim-slide">
        <div style={{ marginBottom: 24 }}>
          <h1 className="md-headline-large" style={{ color: "var(--md-on-surface)" }}>Analytics</h1>
          <p className="md-body-medium" style={{ color: "var(--md-on-surface-variant)", marginTop: 4 }}>
            {data.totals.events.toLocaleString()} total events · Last updated {now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
          </p>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 4, padding: 4, marginBottom: 24, borderRadius: 9999, background: "var(--md-surface-container)" }}>
          {([["overview", "Overview", BarChart3], ["content", "Content", FileText], ["traffic", "Traffic", TrendingUp]] as const).map(([key, label, Icon]) => (
            <button key={key} onClick={() => setTab(key)} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "10px 0", borderRadius: 9999, border: "none", fontSize: 14, fontWeight: 500, cursor: "pointer", transition: "all 200ms", background: tab === key ? "var(--md-surface)" : "transparent", color: tab === key ? "var(--md-primary)" : "var(--md-on-surface-variant)", boxShadow: tab === key ? "var(--md-elevation-1)" : "none" }}>
              <Icon size={16} /> {label}
            </button>
          ))}
        </div>

        {/* ═══ OVERVIEW ═══ */}
        {tab === "overview" && (<>
          <div className="md-stagger" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginBottom: 24 }}>
            <Stat label="Total Events" value={data.totals.events} icon={BarChart3} bg="var(--md-primary-container)" fg="var(--md-on-primary-container)" sub={`+${data.today.events} today`} />
            <Stat label="Page Views" value={data.totals.pageViews} icon={Eye} bg="var(--md-tertiary-container)" fg="var(--md-on-tertiary-container)" sub={`+${data.today.pageViews} today`} />
            <Stat label="Unique Visitors" value={data.totals.uniqueVisitorsWeek} icon={Users} bg="var(--md-success-container)" fg="var(--md-on-success-container)" sub={`${data.today.uniqueVisitors} today`} />
            <Stat label="Note Reads" value={data.totals.noteViews} icon={FileText} bg="var(--md-warning-container)" fg="var(--md-on-warning-container)" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: 16, marginBottom: 24 }}>
            <Section title="Hourly Activity (24h)" icon={Clock} count={data.hourly.reduce((s, h) => s + h.count, 0)}>
              <AreaChart data={data.hourly.map((h, i) => ({ label: hLabels[i], value: h.count }))} color="var(--md-primary)" />
            </Section>
            <Section title="Daily Events (30 days)" icon={BarChart3} count={data.daily.reduce((s, d) => s + d.count, 0)}>
              {data.daily.length > 0 ? <AreaChart data={data.daily.map((d, i) => ({ label: dLabels[i], value: d.count }))} color="var(--md-tertiary)" /> : <div style={{ padding: 32, textAlign: "center", fontSize: 12, color: "var(--md-on-surface-variant)" }}>No daily data yet</div>}
            </Section>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: 16, marginBottom: 24 }}>
            <Section title="Event Types" icon={Hash} count={data.eventBreakdown.length}>
              <div>
                {data.eventBreakdown.length > 0
                  ? data.eventBreakdown.map(e => <EventTypeBar key={e.name} name={e.name} count={e.count} max={evMax} />)
                  : <div style={{ padding: 32, textAlign: "center", fontSize: 12, color: "var(--md-on-surface-variant)" }}>No events yet</div>}
              </div>
            </Section>
            <Section title="Device Breakdown" icon={Monitor} count={data.devices.length}>
              <div>
                {data.devices.length > 0
                  ? data.devices.map(d => <DeviceBar key={d.device} device={d.device} count={d.count} total={devTotal} />)
                  : <div style={{ padding: 32, textAlign: "center", fontSize: 12, color: "var(--md-on-surface-variant)" }}>No device data yet</div>}
              </div>
            </Section>
          </div>
        </>)}

        {/* ═══ CONTENT ═══ */}
        {tab === "content" && (<>
          <div className="md-stagger" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 24 }}>
            <Stat label="Note Reads" value={data.totals.noteViews} icon={FileText} bg="var(--md-primary-container)" fg="var(--md-on-primary-container)" />
            <Stat label="Chapter Views" value={data.totals.chapterViews} icon={BookOpen} bg="var(--md-tertiary-container)" fg="var(--md-on-tertiary-container)" />
            <Stat label="Searches" value={data.totals.searches} icon={Search} bg="var(--md-success-container)" fg="var(--md-on-success-container)" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: 16, marginBottom: 24 }}>
            <Section title="Top Pages" icon={ArrowUpRight} count={data.topPages.length}>
              {data.topPages.length > 0 ? data.topPages.map((p, i) => <Ranked key={p.rawPath} rank={i + 1} name={p.name} count={p.count} color="var(--md-on-primary-container)" bgColor="var(--md-primary-container)" />) : <div style={{ padding: 32, textAlign: "center", fontSize: 12, color: "var(--md-on-surface-variant)" }}>No page data yet</div>}
            </Section>
            <Section title="Popular Classes" icon={GraduationCap} count={data.popularClasses.length}>
              {data.popularClasses.length > 0 ? data.popularClasses.map((c, i) => <Ranked key={c.rawPath} rank={i + 1} name={c.name} count={c.count} color="var(--md-on-tertiary-container)" bgColor="var(--md-tertiary-container)" />) : <div style={{ padding: 32, textAlign: "center", fontSize: 12, color: "var(--md-on-surface-variant)" }}>No class data yet</div>}
            </Section>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: 16, marginBottom: 24 }}>
            <Section title="Popular Subjects" icon={BookOpen} count={data.popularSubjects.length}>
              {data.popularSubjects.length > 0 ? data.popularSubjects.map((s, i) => <Ranked key={s.rawPath} rank={i + 1} name={s.name} count={s.count} color="var(--md-on-primary-container)" bgColor="var(--md-primary-container)" />) : <div style={{ padding: 32, textAlign: "center", fontSize: 12, color: "var(--md-on-surface-variant)" }}>No subject data yet</div>}
            </Section>
            <Section title="Popular Chapters" icon={Layers} count={data.popularChapters.length}>
              {data.popularChapters.length > 0 ? data.popularChapters.map((ch, i) => <Ranked key={ch.rawPath} rank={i + 1} name={ch.name} count={ch.count} color="var(--md-on-secondary-container)" bgColor="var(--md-secondary-container)" />) : <div style={{ padding: 32, textAlign: "center", fontSize: 12, color: "var(--md-on-surface-variant)" }}>No chapter data yet</div>}
            </Section>
          </div>
        </>)}

        {/* ═══ TRAFFIC ═══ */}
        {tab === "traffic" && (<>
          <div className="md-stagger" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 24 }}>
            <Stat label="Unique Visitors" value={data.totals.uniqueVisitorsWeek} icon={Users} bg="var(--md-primary-container)" fg="var(--md-on-primary-container)" />
            <Stat label="Referrers" value={data.referrers.length} icon={Globe} bg="var(--md-tertiary-container)" fg="var(--md-on-tertiary-container)" />
            <Stat label="Device Types" value={data.devices.length} icon={Monitor} bg="var(--md-success-container)" fg="var(--md-on-success-container)" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: 16, marginBottom: 24 }}>
            <Section title="Top Referrers" icon={Globe} count={data.referrers.length}>
              {data.referrers.length > 0 ? data.referrers.map((r, i) => {
                const pct = Math.round((r.count / refTotal) * 100);
                return (
                  <div key={r.referrer} className="md-tooltip-wrap" data-tip={`${r.referrer} — ${r.count} visits (${pct}%)`} style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 16 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 28, height: 28, borderRadius: 8, background: i < 3 ? "var(--md-primary-container)" : "var(--md-surface-container-highest)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          <Globe size={14} style={{ color: i < 3 ? "var(--md-on-primary-container)" : "var(--md-on-surface-variant)" }} />
                        </div>
                        <span className="md-body-medium" style={{ fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 200 }}>{r.referrer}</span>
                      </div>
                      <span style={{ fontSize: 13, fontWeight: 600, color: "var(--md-on-surface)", fontVariantNumeric: "tabular-nums" }}>{r.count}</span>
                    </div>
                    <div style={{ height: 6, background: "var(--md-surface-container-highest)", borderRadius: 3, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${pct}%`, background: "var(--md-primary)", borderRadius: 3, transition: "width 800ms" }} />
                    </div>
                  </div>
                );
              }) : <div style={{ padding: 32, textAlign: "center", fontSize: 12, color: "var(--md-on-surface-variant)" }}>No referrer data yet</div>}
            </Section>
            <Section title="Device Summary" icon={Monitor} count={data.devices.length}>
              {data.devices.length > 0 ? data.devices.map(d => <DeviceBar key={d.device} device={d.device} count={d.count} total={devTotal} />) : <div style={{ padding: 32, textAlign: "center", fontSize: 12, color: "var(--md-on-surface-variant)" }}>No device data yet</div>}
            </Section>
          </div>
          <Section title="Recent Events" icon={Clock} count={data.recent.length}>
            {data.recent.length > 0 ? (
              <div style={{ overflowX: "auto" }}>
                <table className="md-table" style={{ minWidth: 600 }}>
                  <thead><tr><th>Event</th><th>Page</th><th>Time</th></tr></thead>
                  <tbody>
                    {data.recent.map((e, i) => {
                      const EIcon = EVENT_ICONS[e.eventName] || BarChart3;
                      return (
                        <tr key={i}>
                          <td><span className="md-badge md-badge-tonal" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><EIcon size={12} />{EVENT_LABELS[e.eventName] || e.eventName}</span></td>
                          <td className="md-body-small md-tooltip-wrap" style={{ color: "var(--md-on-surface-variant)", maxWidth: 300, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} data-tip={e.rawPath}>{e.pagePath}</td>
                          <td className="md-body-small" style={{ color: "var(--md-on-surface-variant)", whiteSpace: "nowrap" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 4 }}><Clock size={12} style={{ opacity: 0.5 }} />{timeAgo(e.createdAt)}</div>
                            <div style={{ fontSize: 11, opacity: 0.6, marginTop: 1 }}>{fmtDateTime(e.createdAt)}</div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : <div style={{ padding: 48, textAlign: "center", fontSize: 14, color: "var(--md-on-surface-variant)" }}>No events recorded yet</div>}
          </Section>
        </>)}
      </div>
    </AdminShell>
  );
}
