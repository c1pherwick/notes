import { NextRequest, NextResponse } from "next/server";
import { neonHttp } from "@/lib/db";
import { uid } from "@/lib/utils";
import { assertAdmin } from "@/lib/auth";
import { getContent } from "@/lib/store";

// POST - log an analytics event
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { eventName, pagePath, eventData } = body;

    if (!eventName || !pagePath) {
      return NextResponse.json({ error: "eventName and pagePath required" }, { status: 400 });
    }

    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
      || req.headers.get("x-real-ip")
      || "unknown";
    const encoder = new TextEncoder();
    const data = encoder.encode(ip + (process.env.IP_SALT || "neb-notes-salt"));
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    const ipHash = Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, "0")).join("").slice(0, 16);

    const userAgent = req.headers.get("user-agent")?.slice(0, 200) || "";

    await neonHttp(
      `INSERT INTO analytics_events (id, event_name, page_path, event_data, ip_hash, user_agent, created_at) VALUES ($1, $2, $3, $4::jsonb, $5, $6, $7)`,
      [uid(), eventName, pagePath, JSON.stringify(eventData || {}), ipHash, userAgent, Date.now()],
    );

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Analytics log error:", err);
    return NextResponse.json({ ok: true });
  }
}

async function safeQuery(sql: string, defaultVal: any[] = []): Promise<any[]> {
  try { return await neonHttp(sql); } catch (err) { console.error("Analytics query error:", (err as Error).message); return defaultVal; }
}

async function safeCount(sql: string): Promise<number> {
  try { const rows = await neonHttp(sql); return parseInt(rows?.[0]?.count || "0", 10); } catch { return 0; }
}

/** Format a raw ID slug into a human-readable name */
function humanize(raw: string): string {
  if (!raw) return "Unknown";
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(raw)) {
    return raw.slice(0, 8);
  }
  const dashIdx = raw.indexOf("-");
  if (dashIdx > 0) {
    const prefix = raw.slice(0, dashIdx);
    const suffix = raw.slice(dashIdx + 1);
    if (/^\d{10}$/.test(suffix)) {
      const ts = parseInt(suffix) * 1000;
      const d = new Date(ts);
      if (!isNaN(d.getTime()) && d.getFullYear() > 2020) {
        return `${prefix.charAt(0).toUpperCase() + prefix.slice(1)} (${d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })})`;
      }
    }
    return prefix.charAt(0).toUpperCase() + prefix.slice(1);
  }
  return raw.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());
}

/** Count path segments after /classes/ */
function countSegments(path: string): number {
  const stripped = path.replace(/\/$/, "").replace(/^\/classes\//, "");
  if (!stripped) return 0;
  return stripped.split("/").filter(Boolean).length;
}

export async function GET() {
  try { await assertAdmin(); } catch { return NextResponse.json({ error: "Unauthorized" }, { status: 401 }); }

  const content = await getContent();
  const classMap = new Map(content.classes.map(c => [c.id, c.name]));
  const streamMap = new Map(content.streams.map(s => [s.id, s.name]));
  const subjectMap = new Map(content.subjects.map(s => [s.id, s.name]));
  const chapterMap = new Map(content.chapters.map(c => [c.id, c.name]));

  const now = Date.now();
  const day = 86400000;
  const hour = 3600000;
  const todayStart = now - (now % day);
  const weekStart = now - 7 * day;

  const [
    totalEvents, todayEvents, uniqueToday, uniqueWeek,
    pageViewsTotal, pageViewsToday,
    hourly, daily,
    topPages, eventBreakdown, referrers, devices, recent,
    noteViews, chapterViews, searches,
    // Use LIKE for more robust matching
    allClassPaths, allStreamPaths, allSubjectPaths, allChapterPaths,
  ] = await Promise.all([
    safeCount(`SELECT COUNT(*) as count FROM analytics_events`),
    safeCount(`SELECT COUNT(*) as count FROM analytics_events WHERE created_at >= ${todayStart}`),
    safeCount(`SELECT COUNT(DISTINCT ip_hash) as count FROM analytics_events WHERE created_at >= ${todayStart}`),
    safeCount(`SELECT COUNT(DISTINCT ip_hash) as count FROM analytics_events WHERE created_at >= ${weekStart}`),
    safeCount(`SELECT COUNT(*) as count FROM analytics_events WHERE event_name = 'page_view'`),
    safeCount(`SELECT COUNT(*) as count FROM analytics_events WHERE event_name = 'page_view' AND created_at >= ${todayStart}`),
    safeQuery(`SELECT (created_at / ${hour}) * ${hour} as ts, COUNT(*) as count FROM analytics_events WHERE created_at >= ${now - 24 * day} GROUP BY ts ORDER BY ts ASC`),
    safeQuery(`SELECT (created_at / ${day}) * ${day} as ts, COUNT(*) as count FROM analytics_events WHERE created_at >= ${now - 30 * day} GROUP BY ts ORDER BY ts ASC`),
    safeQuery(`SELECT page_path as path, COUNT(*) as count FROM analytics_events WHERE event_name = 'page_view' GROUP BY page_path ORDER BY count DESC LIMIT 15`),
    safeQuery(`SELECT event_name as name, COUNT(*) as count FROM analytics_events GROUP BY event_name ORDER BY count DESC LIMIT 10`),
    safeQuery(`SELECT COALESCE(event_data->>'referrer', 'Direct') as referrer, COUNT(*) as count FROM analytics_events WHERE event_name = 'page_view' AND created_at >= ${weekStart} GROUP BY referrer ORDER BY count DESC LIMIT 10`),
    safeQuery(`SELECT CASE WHEN user_agent ILIKE '%mobile%' OR user_agent ILIKE '%android%' OR user_agent ILIKE '%iphone%' THEN 'Mobile' WHEN user_agent ILIKE '%tablet%' OR user_agent ILIKE '%ipad%' THEN 'Tablet' ELSE 'Desktop' END as device, COUNT(*) as count FROM analytics_events WHERE event_name = 'page_view' AND created_at >= ${weekStart} GROUP BY device ORDER BY count DESC`),
    safeQuery(`SELECT event_name, page_path, event_data::text as event_data, created_at FROM analytics_events ORDER BY created_at DESC LIMIT 20`),
    safeCount(`SELECT COUNT(*) as count FROM analytics_events WHERE event_name = 'note_view'`),
    safeCount(`SELECT COUNT(*) as count FROM analytics_events WHERE event_name = 'chapter_view'`),
    safeCount(`SELECT COUNT(*) as count FROM analytics_events WHERE event_name = 'search'`),
    // Use LIKE queries — more robust than regex for path matching
    // Class: /classes/<id> (exactly 2 segments: /classes + id)
    safeQuery(`SELECT page_path, COUNT(*) as count FROM analytics_events WHERE event_name = 'page_view' AND page_path LIKE '/classes/%' GROUP BY page_path HAVING length(page_path) - length(replace(page_path, '/', '')) = 2 ORDER BY count DESC LIMIT 10`),
    // Stream: /classes/<id>/<id> (exactly 3 segments)
    safeQuery(`SELECT page_path, COUNT(*) as count FROM analytics_events WHERE event_name = 'page_view' AND page_path LIKE '/classes/%/%' GROUP BY page_path HAVING length(page_path) - length(replace(page_path, '/', '')) = 3 ORDER BY count DESC LIMIT 10`),
    // Subject: /classes/<id>/<id>/<id> (exactly 4 segments)
    safeQuery(`SELECT page_path, COUNT(*) as count FROM analytics_events WHERE event_name = 'page_view' AND page_path LIKE '/classes/%/%/%' GROUP BY page_path HAVING length(page_path) - length(replace(page_path, '/', '')) = 4 ORDER BY count DESC LIMIT 10`),
    // Chapter: /classes/<id>/<id>/<id>/<id> (exactly 5 segments)
    safeQuery(`SELECT page_path, COUNT(*) as count FROM analytics_events WHERE event_name = 'page_view' AND page_path LIKE '/classes/%/%/%/%' GROUP BY page_path HAVING length(page_path) - length(replace(page_path, '/', '')) = 5 ORDER BY count DESC LIMIT 10`),
  ]);

  // Smart name resolution
  function resolveClass(rawId: string): string {
    return classMap.get(rawId) || humanize(rawId);
  }
  function resolveStream(rawId: string): string {
    return streamMap.get(rawId) || humanize(rawId);
  }
  function resolveSubject(rawId: string): string {
    return subjectMap.get(rawId) || humanize(rawId);
  }
  function resolveChapter(rawId: string): string {
    return chapterMap.get(rawId) || humanize(rawId);
  }

  function resolvePath(path: string): string {
    const parts = path.replace(/\/$/, "").split("/");
    if (parts.length < 2 || parts[1] !== "classes") return path;

    const classId = parts[2];
    const className = resolveClass(classId);

    if (parts.length <= 3) return className;
    if (parts.length === 4) {
      return `${className} · ${resolveStream(parts[3])}`;
    }
    if (parts.length === 5) {
      return `${className} · ${resolveStream(parts[3])} · ${resolveSubject(parts[4])}`;
    }
    if (parts.length >= 6) {
      return `${className} · ${resolveStream(parts[3])} · ${resolveSubject(parts[4])} · ${resolveChapter(parts[5])}`;
    }
    return path;
  }

  // Build resolved top pages — show the resolved name prominently
  const resolvedTopPages = topPages.map((r: any) => ({
    name: resolvePath(r.path),
    rawPath: r.path,
    count: parseInt(r.count),
  }));

  // Aggregate class-level views: sum all page views under each class
  // For Popular Classes, we need to group by class ID from all paths
  const allPathsResult = await safeQuery(
    `SELECT page_path, COUNT(*) as count FROM analytics_events WHERE event_name = 'page_view' AND page_path LIKE '/classes/%' GROUP BY page_path ORDER BY count DESC`
  );

  // Group by class (first segment after /classes/)
  const classAgg = new Map<string, number>();
  const streamAgg = new Map<string, number>();
  const subjectAgg = new Map<string, number>();
  const chapterAgg = new Map<string, number>();

  for (const row of allPathsResult) {
    const path = row.page_path as string;
    const count = parseInt(row.count as string);
    const parts = path.replace(/\/$/, "").split("/").filter(Boolean);
    // parts[0] = "classes", parts[1] = classId, parts[2] = streamId, etc.

    if (parts.length >= 2) {
      const classKey = parts[1];
      classAgg.set(classKey, (classAgg.get(classKey) || 0) + count);
    }
    if (parts.length >= 3) {
      const streamKey = `${parts[1]}/${parts[2]}`;
      streamAgg.set(streamKey, (streamAgg.get(streamKey) || 0) + count);
    }
    if (parts.length >= 4) {
      const subjectKey = `${parts[1]}/${parts[2]}/${parts[3]}`;
      subjectAgg.set(subjectKey, (subjectAgg.get(subjectKey) || 0) + count);
    }
    if (parts.length >= 5) {
      const chapterKey = `${parts[1]}/${parts[2]}/${parts[3]}/${parts[4]}`;
      chapterAgg.set(chapterKey, (chapterAgg.get(chapterKey) || 0) + count);
    }
  }

  // Sort and limit
  const popularClasses = [...classAgg.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([key, count]) => ({
      name: resolveClass(key),
      rawPath: `/classes/${key}`,
      count,
    }));

  const popularStreams = [...streamAgg.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([key, count]) => {
      const parts = key.split("/");
      const className = resolveClass(parts[0]);
      const streamName = resolveStream(parts[1]);
      return { name: `${className} · ${streamName}`, rawPath: `/classes/${key}`, count };
    });

  const popularSubjects = [...subjectAgg.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([key, count]) => {
      const parts = key.split("/");
      return {
        name: `${resolveClass(parts[0])} · ${resolveStream(parts[1])} · ${resolveSubject(parts[2])}`,
        rawPath: `/classes/${key}`,
        count,
      };
    });

  const popularChapters = [...chapterAgg.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([key, count]) => {
      const parts = key.split("/");
      return {
        name: `${resolveClass(parts[0])} · ${resolveStream(parts[1])} · ${resolveSubject(parts[2])} · ${resolveChapter(parts[3])}`,
        rawPath: `/classes/${key}`,
        count,
      };
    });

  return NextResponse.json({
    totals: {
      events: totalEvents,
      pageViews: pageViewsTotal,
      uniqueVisitorsWeek: uniqueWeek,
      noteViews,
      chapterViews,
      searches,
    },
    today: {
      events: todayEvents,
      pageViews: pageViewsToday,
      uniqueVisitors: uniqueToday,
    },
    hourly: hourly.map((r: any) => ({ ts: parseInt(r.ts), count: parseInt(r.count) })),
    daily: daily.map((r: any) => ({ ts: parseInt(r.ts), count: parseInt(r.count) })),
    topPages: resolvedTopPages,
    eventBreakdown: eventBreakdown.map((r: any) => ({ name: r.name, count: parseInt(r.count) })),
    referrers: referrers.map((r: any) => ({ referrer: r.referrer, count: parseInt(r.count) })),
    devices: devices.map((r: any) => ({ device: r.device, count: parseInt(r.count) })),
    recent: recent.map((r: any) => ({
      eventName: r.event_name,
      pagePath: resolvePath(r.page_path),
      rawPath: r.page_path,
      eventData: r.event_data,
      createdAt: parseInt(r.created_at),
    })),
    popularClasses,
    popularStreams,
    popularSubjects,
    popularChapters,
  });
}
