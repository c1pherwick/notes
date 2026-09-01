"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle: unknown[] | undefined;
  }
}

/* ──────────────────────────────────────────────────────────────
   Real AdSense Slots — paste your slot IDs here
   ────────────────────────────────────────────────────────────── */

export const AD_CLIENT = "ca-pub-3110330186074798";

/** Slot IDs from your AdSense dashboard */
export const SLOTS = {
  /** Fluid banner — layout key "-fb+5w+4e-db+86" */
  fluid: "3596926191",
  /** Auto responsive (full-width) — format "auto" */
  auto: "5382097803",
  /** In-article native — format "fluid", in-article layout */
  inArticle: "7816689456",
  /** Auto-relaxed — format "autorelaxed" */
  autoRelaxed: "6399666001",
  /** Vertical / sidebar — layout key "-gw-3+1f-3d+2z" */
  vertical: "1945310478",
} as const;

type AdSlotKey = keyof typeof SLOTS;

function pushAd(): void {
  try {
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  } catch {
    /* ignore transient ad errors */
  }
}

/* ──────────────────────────────────────────────────────────────
   Base AdUnit — internal, not exported
   ────────────────────────────────────────────────────────────── */

type BaseAdProps = {
  slot: string;
  format?: string;
  layoutKey?: string;
  className?: string;
  style?: React.CSSProperties;
  minHeight?: number;
  fullWidthResponsive?: boolean;
};

function BaseAd({
  slot,
  format,
  layoutKey,
  className = "",
  style = {},
  minHeight = 90,
  fullWidthResponsive = true,
}: BaseAdProps) {
  const pushed = useRef(false);
  useEffect(() => {
    if (pushed.current) return;
    pushed.current = true;
    pushAd();
  }, []);

  const insStyle: React.CSSProperties = {
    display: "block",
    minHeight: `${minHeight}px`,
    ...style,
  };

  return (
    <div
      className={`ad-slot mx-auto my-5 w-full ${className}`}
      aria-label="Advertisement"
    >
      <ins
        className="adsbygoogle block w-full"
        style={insStyle}
        data-ad-client={AD_CLIENT}
        data-ad-slot={slot}
        {...(format ? { "data-ad-format": format } : {})}
        {...(layoutKey ? { "data-ad-layout-key": layoutKey } : {})}
        {...(fullWidthResponsive
          ? { "data-full-width-responsive": "true" }
          : {})}
      />
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────
   Public Ad Components — each maps to a real slot
   ────────────────────────────────────────────────────────────── */

/**
 * Fluid banner ad — the main responsive slot.
 * Best for: page tops, between major sections.
 */
export function AdUnit({
  slot = SLOTS.fluid,
  className = "",
  minHeight = 90,
}: {
  slot?: string;
  className?: string;
  minHeight?: number;
}) {
  return (
    <BaseAd
      slot={slot}
      className={className}
      minHeight={minHeight}
    />
  );
}

/**
 * Full-width auto responsive ad.
 * Best for: content-heavy pages (subject, chapter views).
 */
export function ContentAd({ className = "" }: { className?: string }) {
  return (
    <BaseAd
      slot={SLOTS.auto}
      format="auto"
      className={`max-w-3xl ${className}`}
      minHeight={100}
    />
  );
}

/**
 * In-article native ad — blends with content for higher CTR.
 * Best for: between notes, inside chapter content.
 */
export function InArticleAd({ label = true }: { label?: boolean }) {
  return (
    <div className="my-6 rounded-xl border border-gray-100 bg-gray-50/50 p-1">
      <BaseAd
        slot={SLOTS.inArticle}
        format="fluid"
        layoutKey="-ib+5w+4e-db+86"
        minHeight={100}
        fullWidthResponsive={true}
      />
    </div>
  );
}

/**
 * Auto-relaxed ad — shows related content ads.
 * Best for: bottom of articles, after long content.
 */
export function AutoRelaxedAd({ className = "" }: { className?: string }) {
  return (
    <BaseAd
      slot={SLOTS.autoRelaxed}
      format="autorelaxed"
      className={className}
      minHeight={120}
    />
  );
}

/**
 * Vertical / sidebar ad — layout key "-gw-3+1f-3d+2z".
 * Best for: desktop sidebar, sticky positions.
 */
export function VerticalAd({ className = "" }: { className?: string }) {
  return (
    <BaseAd
      slot={SLOTS.vertical}
      format="auto"
      layoutKey="-gw-3+1f-3d+2z"
      className={className}
      minHeight={250}
    />
  );
}

/**
 * Sticky sidebar ad — two vertical ads stacked on desktop, hidden on mobile.
 */
export function SidebarAd() {
  return (
    <div className="hidden lg:block">
      <div className="sticky top-20 space-y-6">
        <VerticalAd className="w-[300px]" />
        <AutoRelaxedAd className="w-[300px]" />
      </div>
    </div>
  );
}

/**
 * Sticky mobile anchor ad — highest viewability, fixed at bottom.
 */
export function StickyAd() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-white shadow-lg lg:hidden">
      <div className="mx-auto my-1 w-full max-w-lg px-2 py-1">
        <BaseAd
          slot={SLOTS.auto}
          format="auto"
          minHeight={60}
          fullWidthResponsive={true}
        />
      </div>
    </div>
  );
}

/**
 * Interstitial-style ad between major sections.
 */
export function SectionBreakAd() {
  return (
    <div className="my-8 flex flex-col items-center gap-2">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
      <BaseAd
        slot={SLOTS.inArticle}
        format="fluid"
        layoutKey="-ib+5w+4e-db+86"
        className="max-w-2xl"
        minHeight={90}
        fullWidthResponsive={true}
      />
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
    </div>
  );
}

/**
 * 300x250 rectangle ad — standard IAB unit.
 */
export function RectangleAd({ className = "" }: { className?: string }) {
  return (
    <BaseAd
      slot={SLOTS.fluid}
      className={className}
      minHeight={250}
    />
  );
}
