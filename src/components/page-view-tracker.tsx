"use client";

import { useEffect } from "react";

/**
 * Logs a page_view event to the analytics API when the page loads.
 * Drop this component into any page to track views.
 */
export function PageViewTracker({ path }: { path?: string }) {
  useEffect(() => {
    const pagePath = path || window.location.pathname;
    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventName: "page_view",
        pagePath,
        eventData: {
          referrer: document.referrer || "Direct",
          viewport: `${window.innerWidth}x${window.innerHeight}`,
        },
      }),
    }).catch(() => {});
  }, [path]);

  return null;
}
