import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function uid(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `id-${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
}

export function timeNow(): number {
  return Date.now();
}

/** Extract a Google Drive file id from common share / embed URL formats. */
export function getDriveFileId(url: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  let m = trimmed.match(/\/file\/d\/([^/?#]+)/);
  if (m) return m[1];
  m = trimmed.match(/[?&]id=([^&#]+)/);
  if (m) return m[1];
  m = trimmed.match(/\/folders\/([^/?#]+)/);
  if (m) return m[1];
  return null;
}

export function isDriveUrl(url: string): boolean {
  return /drive\.google\.com/i.test(url);
}

/** Build an embeddable <iframe> src for a Google Drive file. */
export function drivePreviewSrc(url: string): string | null {
  const id = getDriveFileId(url);
  if (!id) return null;
  return `https://drive.google.com/file/d/${id}/preview`;
}

export function driveOpenUrl(url: string): string | null {
  const id = getDriveFileId(url);
  if (!id) return null;
  return `https://drive.google.com/file/d/${id}/view`;
}

export function formatDate(ms: number): string {
  try {
    return new Date(ms).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return "";
  }
}

export function truncate(text: string, len = 120): string {
  if (!text) return "";
  return text.length > len ? `${text.slice(0, len).trim()}…` : text;
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/** Converts a string into a URL-safe slug used for paper page routes. */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

// True when the string is HTML produced by the admin rich editor (vs legacy plain text).
export function looksLikeHtml(text: string): boolean {
  return /<\/?(p|div|h[1-6]|ul|ol|li|blockquote|strong|em|b|i|u|a|br)[ >]/i.test(text);
}