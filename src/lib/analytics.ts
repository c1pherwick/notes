/**
 * Google Analytics custom event tracking.
 * All events are sent via the global gtag() function loaded in the layout.
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function sendEvent(eventName: string, params?: Record<string, string | number | boolean>) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
  // Also log to server analytics
  logToServer(eventName, params);
}

async function logToServer(eventName: string, params?: Record<string, string | number | boolean>) {
  try {
    await fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventName,
        pagePath: window.location.pathname,
        eventData: {
          ...params,
          referrer: document.referrer || "Direct",
        },
      }),
    });
  } catch {
    // Silently fail
  }
}

// ── Note Events ──

export function trackNoteView(params: {
  noteId: string;
  noteTitle: string;
  chapterName: string;
  subjectName: string;
  className: string;
  noteKind: string;
}) {
  sendEvent("note_view", {
    note_id: params.noteId,
    note_title: params.noteTitle,
    chapter_name: params.chapterName,
    subject_name: params.subjectName,
    class_name: params.className,
    note_kind: params.noteKind,
  });
}

export function trackNoteDriveOpen(params: {
  noteId: string;
  noteTitle: string;
}) {
  sendEvent("note_drive_open", {
    note_id: params.noteId,
    note_title: params.noteTitle,
  });
}

// ── Chapter Events ──

export function trackChapterView(params: {
  chapterName: string;
  subjectName: string;
  className: string;
}) {
  sendEvent("chapter_view", {
    chapter_name: params.chapterName,
    subject_name: params.subjectName,
    class_name: params.className,
  });
}

export function trackTabSwitch(params: {
  chapterName: string;
  tabName: string;
}) {
  sendEvent("tab_switch", {
    chapter_name: params.chapterName,
    tab_name: params.tabName,
  });
}

// ── MCQ Events ──

export function trackMcqAnswer(params: {
  chapterName: string;
  questionIndex: number;
  isCorrect: boolean;
}) {
  sendEvent("mcq_answer", {
    chapter_name: params.chapterName,
    question_index: params.questionIndex,
    is_correct: params.isCorrect,
  });
}

// ── Search Events ──

export function trackSearch(params: {
  query: string;
  resultsCount: number;
}) {
  sendEvent("search", {
    search_term: params.query,
    results_count: params.resultsCount,
  });
}

// ── Navigation Events ──

export function trackClassView(params: {
  className: string;
}) {
  sendEvent("class_view", {
    class_name: params.className,
  });
}

export function trackSubjectView(params: {
  subjectName: string;
  className: string;
}) {
  sendEvent("subject_view", {
    subject_name: params.subjectName,
    class_name: params.className,
  });
}

// ── Content Popularity ──

export function trackContentPopularity(params: {
  type: "subject" | "class" | "chapter";
  name: string;
  className?: string;
  subjectName?: string;
}) {
  sendEvent("content_view", {
    content_type: params.type,
    content_name: params.name,
    ...(params.className ? { class_name: params.className } : {}),
    ...(params.subjectName ? { subject_name: params.subjectName } : {}),
  });
}

// ── Contact Events ──

export function trackContactSubmit() {
  sendEvent("contact_submit");
}

// ── Page Engagement ──

export function trackScrollDepth(percentage: number) {
  sendEvent("scroll_depth", {
    percent_scrolled: percentage,
  });
}

export function trackOutboundLink(url: string) {
  sendEvent("outbound_link", {
    link_url: url,
  });
}
