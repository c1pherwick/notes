"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle: unknown[] | undefined;
  }
}

// AdSense client ID for the site.
export const AD_CLIENT = "ca-pub-3110330186074798";

type AdUnitProps = {
  slot: string;
  format?: "auto" | "rectangle" | "horizontal";
  className?: string;
};

/**
 * Responsive Google AdSense unit.
 *
 * To go live: replace `slot` with the data-ad-slot from your AdSense
 * "Responsive (recommended)" ad unit. If you leave the slot empty, Google
 * Auto Ads takes over and fills the reserved space automatically.
 */
export function AdUnit({
  slot,
  format = "auto",
  className = "",
}: AdUnitProps) {
  const inserted = useRef(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (inserted.current || !wrapRef.current) return;
    inserted.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* ignore transient ad errors */
    }
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`ad-slot mx-auto my-6 w-full overflow-hidden ${className}`}
      aria-label="Advertisement"
    >
      <ins
        className="adsbygoogle block min-h-[90px] w-full"
        style={{ display: "block" }}
        data-ad-client={AD_CLIENT}
        data-ad-slot={slot || undefined}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
