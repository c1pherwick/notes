"use client";

import { useEffect, useState } from "react";
import { Info, CheckCircle2, AlertCircle, Plus } from "lucide-react";
import type { Content } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type ActionResult = { ok: boolean; content?: Content; error?: string };

export type Notice = { type: "success" | "error" | "info"; message: string };

export function NoticeBar({ notice }: { notice: Notice | null }) {
  if (!notice) return null;
  return <Toast key={`${notice.type}:${notice.message}`} notice={notice} />;
}

function Toast({ notice }: { notice: Notice }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setExiting(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const icons = { success: <CheckCircle2 className="h-4 w-4" />, error: <AlertCircle className="h-4 w-4" />, info: <Info className="h-4 w-4" /> };
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-lg border bg-card px-3 py-2 text-sm shadow-lg transition-all duration-300",
        exiting ? "translate-x-6 opacity-0" : "translate-x-0 opacity-100",
        notice.type === "success" && "border-success/40 text-success",
        notice.type === "error" && "border-destructive/40 text-destructive",
        notice.type === "info" && "border-border text-foreground",
      )}
      role="status"
    >
      {icons[notice.type]}
      <span>{notice.message}</span>
    </div>
  );
}

export function useAdminMutate() {
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);

  const run = async (
    fn: () => Promise<ActionResult>,
    successMsg: string,
  ): Promise<Content | null> => {
    setBusy(true);
    try {
      const res = await fn();
      if (!res.ok || !res.content) {
        setNotice({ type: "error", message: res.error ?? "Something went wrong." });
        return null;
      }
      setNotice({ type: "success", message: successMsg });
      return res.content;
    } catch (e) {
      setNotice({
        type: "error",
        message: e instanceof Error ? e.message : "Something went wrong.",
      });
      return null;
    } finally {
      setBusy(false);
    }
  };

  return { busy, notice, setNotice, run };
}

export function Section({
  title,
  count,
  onAdd,
  addLabel = "Add",
  children,
  className,
}: {
  title: string;
  count?: number;
  onAdd?: () => void;
  addLabel?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("rounded-xl border bg-card", className)}>
      <div className="flex items-center justify-between border-b px-4 py-3">
        <h3 className="flex items-center gap-2 text-sm font-semibold">
          {title}
          {typeof count === "number" && (
            <span className="rounded-full bg-muted px-1.5 text-[11px] font-semibold text-muted-foreground">
              {count}
            </span>
          )}
        </h3>
        {onAdd && (
          <Button variant="outline" size="sm" onClick={onAdd}>
            <Plus className="h-3.5 w-3.5" />
            {addLabel}
          </Button>
        )}
      </div>
      <div className={cn("p-4", children ? "" : "hidden")}>{children}</div>
    </section>
  );
}

export function RowButtonGroup({
  onEdit,
  onDelete,
  busy,
}: {
  onEdit: () => void;
  onDelete: () => void;
  busy?: boolean;
}) {
  return (
    <div className="flex shrink-0 items-center gap-1">
      <Button variant="ghost" size="sm" onClick={onEdit} disabled={busy}>
        Edit
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
        onClick={onDelete}
        disabled={busy}
      >
        Delete
      </Button>
    </div>
  );
}