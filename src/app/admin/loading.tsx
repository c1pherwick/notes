"use client";

import { useEffect, useState } from "react";

/** Thin animated progress bar at the top of the page during navigation */
export default function AdminLoading() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    // Animate from 0→80% quickly, then hold
    const t1 = setTimeout(() => setWidth(40), 50);
    const t2 = setTimeout(() => setWidth(70), 300);
    const t3 = setTimeout(() => setWidth(85), 800);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  return (
    <div data-admin style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 9999 }}>
      <div
        style={{
          height: 3,
          background: "var(--md-primary, #1a6de0)",
          width: `${width}%`,
          transition: "width 300ms cubic-bezier(0.4,0,0.2,1)",
          borderRadius: "0 2px 2px 0",
        }}
      />
    </div>
  );
}
