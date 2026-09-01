"use client";

import { useState, useRef, useCallback } from "react";

/* ═══ M3 Toolbar Actions ═══ */
interface ToolbarItem {
  icon: string;
  title: string;
  before: string;
  after: string;
  line?: boolean;
}

const TOOLBAR_GROUPS: ToolbarItem[][] = [
  [
    { icon: "B", title: "Bold (Ctrl+B)", before: "**", after: "**" },
    { icon: "I", title: "Italic (Ctrl+I)", before: "_", after: "_" },
  ],
  [
    { icon: "H1", title: "Heading 1", before: "# ", after: "", line: true },
    { icon: "H2", title: "Heading 2", before: "## ", after: "", line: true },
    { icon: "H3", title: "Heading 3", before: "### ", after: "", line: true },
  ],
  [
    { icon: "•", title: "Bullet List", before: "- ", after: "", line: true },
    { icon: "1.", title: "Numbered List", before: "1. ", after: "", line: true },
    { icon: "❝", title: "Blockquote", before: "> ", after: "", line: true },
  ],
  [
    { icon: "</>", title: "Inline Code", before: "`", after: "`" },
    { icon: "{ }", title: "Code Block", before: "```\n", after: "\n```" },
  ],
  [
    { icon: "🔗", title: "Link", before: "[", after: "](url)" },
    { icon: "🖼", title: "Image", before: "![alt](", after: ")" },
    { icon: "—", title: "Horizontal Rule", before: "\n---\n", after: "" },
  ],
];

/* ═══ Markdown → HTML Renderer ═══ */
function renderMarkdown(text: string): string {
  let html = text
    .replace(/```(\w*)\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/_(.+?)_/g, '<em>$1</em>')
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" />')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank">$1</a>')
    .replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>')
    .replace(/^---$/gm, '<hr />')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/^\d+\. (.+)$/gm, '<li>$1</li>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br />');
  html = html.replace(
    /(<li>[\s\S]*?<\/li>)/g,
    (m) => (m.startsWith('<ul>') || m.startsWith('<ol>')) ? m : '<ul>' + m + '</ul>',
  );
  return '<div class="markdown-preview">' + html + '</div>';
}

/* ═══ MarkdownEditor — Material 3 ═══ */
export function MarkdownEditor({
  value,
  onChange,
  placeholder,
  driveUrl,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  driveUrl?: string;
}) {
  const [mode, setMode] = useState<"write" | "preview">("write");
  const ref = useRef<HTMLTextAreaElement>(null);

  const wrap = useCallback(
    (before: string, after: string, line = false) => {
      const el = ref.current;
      if (!el) return;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const text = value;
      const sel = text.slice(start, end);

      if (line) {
        const ls = text.lastIndexOf("\n", start - 1) + 1;
        onChange(text.slice(0, ls) + before + text.slice(ls));
        setTimeout(() => {
          el.selectionStart = el.selectionEnd = ls + before.length + sel.length;
          el.focus();
        }, 0);
      } else {
        onChange(text.slice(0, start) + before + sel + after + text.slice(end));
        setTimeout(() => {
          el.selectionStart = start + before.length;
          el.selectionEnd = end + before.length;
          el.focus();
        }, 0);
      }
    },
    [value, onChange],
  );

  return (
    <div
      className="md-card-outlined"
      style={{
        borderRadius: "var(--md-shape-medium)",
        overflow: "hidden",
        border: "1px solid var(--md-outline-variant)",
        background: "var(--md-surface)",
      }}
    >
      {/* ── M3 Toolbar ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 2,
          padding: "8px 12px",
          borderBottom: "1px solid var(--md-outline-variant)",
          background: "var(--md-surface-container-low)",
          flexWrap: "wrap",
        }}
      >
        {/* Formatting groups with dividers */}
        {TOOLBAR_GROUPS.map((group, gi) => (
          <div key={gi} style={{ display: "contents" }}>
            {gi > 0 && (
              <div
                style={{
                  width: 1,
                  height: 24,
                  background: "var(--md-outline-variant)",
                  margin: "0 4px",
                  flexShrink: 0,
                }}
              />
            )}
            {group.map((t, ti) => (
              <button
                key={`${gi}-${ti}`}
                type="button"
                onClick={() => wrap(t.before, t.after, t.line)}
                title={t.title}
                className="md-btn-icon"
                style={{
                  width: 34,
                  height: 34,
                  fontSize: 12,
                  fontWeight: 600,
                  fontFamily: "ui-monospace, 'SF Mono', monospace",
                  color: "var(--md-on-surface-variant)",
                }}
              >
                {t.icon}
              </button>
            ))}
          </div>
        ))}

        {/* Drive link button */}
        {driveUrl && (
          <button
            type="button"
            onClick={() => wrap("\n\n[📄 View Document](" + driveUrl + ")\n\n", "")}
            title="Insert Drive link"
            className="md-btn-icon"
            style={{
              width: 34,
              height: 34,
              fontSize: 11,
              fontWeight: 600,
              color: "var(--md-primary)",
              background: "var(--md-primary-container)",
              borderRadius: "var(--md-shape-extra-small)",
            }}
          >
            📁
          </button>
        )}

        {/* M3 Segmented Button — Write / Preview */}
        <div className="md-segmented-button" style={{ marginLeft: "auto" }}>
          <button
            type="button"
            onClick={() => setMode("write")}
            className={`md-segmented-button-item ${mode === "write" ? "selected" : ""}`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
            Write
          </button>
          <button
            type="button"
            onClick={() => setMode("preview")}
            className={`md-segmented-button-item ${mode === "preview" ? "selected" : ""}`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            Preview
          </button>
        </div>
      </div>

      {/* ── Editor / Preview Area ── */}
      {mode === "write" ? (
        <textarea
          ref={ref}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder || "Write your note in markdown..."}
          rows={12}
          style={{
            width: "100%",
            padding: "16px 20px",
            border: "none",
            outline: "none",
            resize: "vertical",
            background: "var(--md-surface)",
            color: "var(--md-on-surface)",
            fontFamily: "ui-monospace, 'SF Mono', 'Cascadia Code', monospace",
            fontSize: "13px",
            lineHeight: "1.8",
            letterSpacing: "0.02em",
            minHeight: "240px",
            boxSizing: "border-box",
          }}
        />
      ) : (
        <div
          className="note-html"
          style={{
            padding: "20px",
            minHeight: "240px",
            background: "var(--md-surface)",
            fontSize: "14px",
            lineHeight: "1.75",
          }}
          dangerouslySetInnerHTML={{
            __html: renderMarkdown(value || "*Nothing to preview yet*"),
          }}
        />
      )}

      {/* ── Bottom Bar: word count ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          padding: "6px 16px",
          borderTop: "1px solid var(--md-outline-variant)",
          background: "var(--md-surface-container-low)",
        }}
      >
        <span
          style={{
            fontSize: 11,
            fontWeight: 500,
            color: "var(--md-outline)",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {value.length} chars · {value.split(/\s+/).filter(Boolean).length} words
        </span>
      </div>
    </div>
  );
}
