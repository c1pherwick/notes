"use client";

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import type { Content } from "@/lib/types";

type D = Content;

interface AdminCtx {
  data: D;
  loading: boolean;
  refresh: () => Promise<void>;
  apply: (c: D) => void;
}

const Ctx = createContext<AdminCtx>({
  data: { classes: [], streams: [], subjects: [], chapters: [], categories: [], notes: [], questions: [] },
  loading: true,
  refresh: async () => {},
  apply: () => {},
});

export const useAdmin = () => useContext(Ctx);

export function AdminProvider({ initial, children }: { initial?: Content; children: ReactNode }) {
  const [data, setData] = useState<D>({
    classes: initial?.classes ?? [], streams: initial?.streams ?? [],
    subjects: initial?.subjects ?? [], chapters: initial?.chapters ?? [],
    categories: initial?.categories ?? [], notes: initial?.notes ?? [], questions: initial?.questions ?? [],
  });
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/content", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json.ok && json.content) {
          const c = json.content;
          setData({ classes: c.classes, streams: c.streams, subjects: c.subjects, chapters: c.chapters, categories: c.categories, notes: c.notes, questions: c.questions });
        }
      }
    } catch { /* ignore */ }
    setLoading(false);
  }, []);

  const apply = useCallback((c: D) => {
    setData({ classes: c.classes, streams: c.streams, subjects: c.subjects, chapters: c.chapters, categories: c.categories, notes: c.notes, questions: c.questions });
  }, []);

  return (
    <Ctx.Provider value={{ data, loading, refresh, apply }}>
      {children}
    </Ctx.Provider>
  );
}
