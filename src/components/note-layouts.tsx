"use client";

import { useState } from "react";
import { FileText, ExternalLink, ChevronDown, ChevronUp, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Note } from "@/lib/types";

// ── Card Grid Layout ──
export function CardGridLayout({ notes, onOpen }: { notes: Note[]; onOpen: (note: Note) => void }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {notes.map((note) => (
        <button
          key={note.id}
          type="button"
          onClick={() => onOpen(note)}
          className="md-card md-card-elevated md-state-layer group text-left"
        >
          <div className="flex items-start gap-3">
            <span className="md-stat-card-icon shrink-0" style={{ background: "var(--md-primary-container)", color: "var(--md-primary)" }}>
              <FileText className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="md-label-large group-hover:text-[var(--md-primary)] line-clamp-2" style={{ color: "var(--md-on-surface)" }}>
                {note.title}
              </h3>
              <p className="md-body-small mt-1 capitalize" style={{ color: "var(--md-on-surface-variant)" }}>{note.kind}</p>
            </div>
          </div>
          {note.content && (
            <p className="mt-3 md-body-small line-clamp-3" style={{ color: "var(--md-on-surface-variant)" }}>{note.content.slice(0, 150)}...</p>
          )}
          <div className="mt-3 flex items-center gap-2">
            <span className="md-badge md-badge-tonal">
              <BookOpen className="h-3 w-3" /> View Notes
            </span>
            {note.driveUrl && (
              <span className="md-badge md-badge-filled">
                <ExternalLink className="h-3 w-3" /> Drive
              </span>
            )}
          </div>
        </button>
      ))}
    </div>
  );
}

// ── Compact List Layout ──
export function ListLayout({ notes, onOpen }: { notes: Note[]; onOpen: (note: Note) => void }) {
  return (
    <div className="md-card md-card-outlined divide-y" style={{ borderColor: "var(--md-outline-variant)", padding: 0 }}>
      {notes.map((note, i) => (
        <button
          key={note.id}
          type="button"
          onClick={() => onOpen(note)}
          className="flex w-full items-center gap-4 px-5 py-3.5 text-left transition-colors hover:bg-[var(--md-surface-container)] md-state-layer"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--md-shape-small)] md-label-medium" style={{ background: "var(--md-primary-container)", color: "var(--md-primary)" }}>
            {i + 1}
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="md-body-medium truncate" style={{ color: "var(--md-on-surface)", fontWeight: 500 }}>
              {note.title}
            </h3>
            <p className="md-body-small capitalize" style={{ color: "var(--md-outline)" }}>{note.kind}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {note.driveUrl && (
              <span className="md-badge md-badge-filled" style={{ fontSize: 9, height: 20, padding: "0 6px" }}>PDF</span>
            )}
            <ChevronDown className="h-4 w-4" style={{ color: "var(--md-outline-variant)" }} />
          </div>
        </button>
      ))}
    </div>
  );
}

// ── Reader Mode Layout ──
export function ReaderLayout({ notes, onOpen }: { notes: Note[]; onOpen: (note: Note) => void }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      {notes.map((note) => {
        const isExpanded = expandedId === note.id;
        return (
          <div
            key={note.id}
            className="md-card md-card-elevated overflow-hidden transition-all"
          >
            <button
              type="button"
              onClick={() => setExpandedId(isExpanded ? null : note.id)}
              className="flex w-full items-center gap-4 px-6 py-4 text-left md-state-layer"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--md-shape-full)] text-white text-sm font-bold" style={{ background: "var(--md-primary)", color: "var(--md-on-primary)" }}>
                <FileText className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="md-label-large" style={{ color: "var(--md-on-surface)" }}>{note.title}</h3>
                <p className="md-body-small capitalize" style={{ color: "var(--md-on-surface-variant)" }}>{note.kind} · Tap to {isExpanded ? "collapse" : "expand"}</p>
              </div>
              {isExpanded ? (
                <ChevronUp className="h-5 w-5" style={{ color: "var(--md-on-surface-variant)" }} />
              ) : (
                <ChevronDown className="h-5 w-5" style={{ color: "var(--md-on-surface-variant)" }} />
              )}
            </button>
            {isExpanded && (
              <div style={{ borderTop: "1px solid var(--md-outline-variant)" }} className="px-6 py-4">
                <div className="note-html" dangerouslySetInnerHTML={{ __html: note.content || "<p>No content available.</p>" }} />
                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => onOpen(note)}
                    className="md-btn md-btn-filled"
                  >
                    Open Full View
                  </button>
                  {note.driveUrl && (
                    <a
                      href={note.driveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="md-btn md-btn-outlined"
                    >
                      <ExternalLink className="h-3.5 w-3.5" /> Open in Drive
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
