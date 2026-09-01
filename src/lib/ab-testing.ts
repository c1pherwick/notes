"use client";

/**
 * A/B Testing Framework for NEB Notes
 *
 * Variants are assigned per-visitor via a cookie and tracked via analytics.
 * Tests are defined below — add new tests by extending the TESTS object.
 */

// ── Test Definitions ──

export interface ABTest {
  id: string;
  name: string;
  description: string;
  variants: ABVariant[];
  /** Traffic percentage to include in test (0-100). Default 100. */
  trafficPercent: number;
}

export interface ABVariant {
  id: string;
  name: string;
  weight: number; // Relative weight for random assignment
}

export interface ABAssignment {
  testId: string;
  variantId: string;
}

// ── Registered Tests ──

export const TESTS: Record<string, ABTest> = {
  note_layout: {
    id: "note_layout",
    name: "Note Layout Test",
    description: "Testing different note display layouts to improve engagement",
    variants: [
      { id: "card", name: "Card Grid", weight: 1 },
      { id: "list", name: "Compact List", weight: 1 },
      { id: "reader", name: "Reader Mode", weight: 1 },
    ],
    trafficPercent: 100,
  },
  chapter_header: {
    id: "chapter_header",
    name: "Chapter Header Test",
    description: "Testing different chapter header styles",
    variants: [
      { id: "minimal", name: "Minimal Header", weight: 1 },
      { id: "detailed", name: "Detailed Header", weight: 1 },
    ],
    trafficPercent: 100,
  },
  cta_button: {
    id: "cta_button",
    name: "CTA Button Test",
    description: "Testing different call-to-action button styles",
    variants: [
      { id: "primary", name: "Primary Blue", weight: 1 },
      { id: "green", name: "Success Green", weight: 1 },
      { id: "pill", name: "Pill Rounded", weight: 1 },
    ],
    trafficPercent: 50,
  },
};

// ── Cookie Management ──

const COOKIE_PREFIX = "neb_ab_";
const COOKIE_DAYS = 30;

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

function setCookie(name: string, value: string, days: number): void {
  if (typeof document === "undefined") return;
  const expires = new Date(Date.now() + days * 86400000).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
}

// ── Variant Assignment ──

function seededRandom(seed: string): number {
  // Simple deterministic hash for consistent assignment
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i);
    hash = ((hash << 5) - hash + char) | 0;
  }
  // Convert to 0-1 range
  return Math.abs(hash) / 2147483647;
}

function selectVariant(test: ABTest, visitorId: string): ABVariant {
  const totalWeight = test.variants.reduce((s, v) => s + v.weight, 0);
  const seed = `${visitorId}:${test.id}`;
  const random = seededRandom(seed) * totalWeight;

  let cumulative = 0;
  for (const variant of test.variants) {
    cumulative += variant.weight;
    if (random < cumulative) return variant;
  }
  return test.variants[test.variants.length - 1];
}

function getVisitorId(): string {
  let id = getCookie("neb_visitor_id");
  if (!id) {
    id = Math.random().toString(36).slice(2, 15) + Date.now().toString(36);
    setCookie("neb_visitor_id", id, 365);
  }
  return id;
}

// ── Public API ──

/**
 * Get the variant assignment for a test.
 * Returns cached assignment from cookie, or assigns a new one.
 */
export function getVariant(testId: string): string {
  const test = TESTS[testId];
  if (!test) return "control";

  const cookieKey = `${COOKIE_PREFIX}${testId}`;
  const cached = getCookie(cookieKey);
  if (cached) return cached;

  // Check traffic allocation
  const visitorId = getVisitorId();
  const trafficCheck = seededRandom(`${visitorId}:traffic`) * 100;
  if (trafficCheck >= test.trafficPercent) {
    // Not in test — assign to first variant (control)
    return test.variants[0].id;
  }

  const variant = selectVariant(test, visitorId);
  setCookie(cookieKey, variant.id, COOKIE_DAYS);
  return variant.id;
}

/**
 * Get all variant assignments for all active tests.
 */
export function getAllAssignments(): ABAssignment[] {
  return Object.keys(TESTS).map((testId) => ({
    testId,
    variantId: getVariant(testId),
  }));
}

/**
 * Check if a specific variant is active for a test.
 */
export function isVariant(testId: string, variantId: string): boolean {
  return getVariant(testId) === variantId;
}

/**
 * Track an A/B test conversion event.
 */
export function trackConversion(
  testId: string,
  conversionType: string,
  value?: number,
): void {
  if (typeof window === "undefined") return;

  const variantId = getVariant(testId);

  // Send to GA4
  if (typeof window.gtag === "function") {
    window.gtag("event", "ab_test_conversion", {
      test_id: testId,
      variant_id: variantId,
      conversion_type: conversionType,
      ...(value !== undefined ? { value } : {}),
    });
  }

  // Send to server analytics
  fetch("/api/analytics", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      eventName: "ab_test",
      pagePath: window.location.pathname,
      eventData: {
        test_id: testId,
        variant_id: variantId,
        conversion_type: conversionType,
        ...(value !== undefined ? { value } : {}),
      },
    }),
  }).catch(() => {});
}

/**
 * Track a variant exposure (user saw the variant).
 */
export function trackExposure(testId: string): void {
  if (typeof window === "undefined") return;

  const variantId = getVariant(testId);

  // Only track once per session
  const sessionKey = `neb_ab_exposed_${testId}`;
  if (sessionStorage.getItem(sessionKey)) return;
  sessionStorage.setItem(sessionKey, "1");

  if (typeof window.gtag === "function") {
    window.gtag("event", "ab_test_exposure", {
      test_id: testId,
      variant_id: variantId,
    });
  }

  fetch("/api/analytics", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      eventName: "ab_exposure",
      pagePath: window.location.pathname,
      eventData: {
        test_id: testId,
        variant_id: variantId,
      },
    }),
  }).catch(() => {});
}

/**
 * Get a summary of all tests and their configurations (for admin).
 */
export function getTestSummary(): Array<{
  test: ABTest;
  currentVariant: string;
  variants: { id: string; name: string; isActive: boolean }[];
}> {
  return Object.values(TESTS).map((test) => {
    const current = getVariant(test.id);
    return {
      test,
      currentVariant: current,
      variants: test.variants.map((v) => ({
        id: v.id,
        name: v.name,
        isActive: v.id === current,
      })),
    };
  });
}

/**
 * Force a specific variant (for testing). Sets a cookie override.
 */
export function forceVariant(testId: string, variantId: string): void {
  const cookieKey = `${COOKIE_PREFIX}${testId}`;
  setCookie(cookieKey, variantId, COOKIE_DAYS);
}

/**
 * Reset all A/B test assignments (clear cookies).
 */
export function resetAllTests(): void {
  Object.keys(TESTS).forEach((testId) => {
    const cookieKey = `${COOKIE_PREFIX}${testId}`;
    setCookie(cookieKey, "", -1);
  });
}
