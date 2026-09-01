import { FileText, ExternalLink } from "lucide-react";
import { cn, driveOpenUrl, drivePreviewSrc } from "@/lib/utils";
import { trackNoteDriveOpen } from "@/lib/analytics";

function renderInline(text: string, keyBase: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={`${keyBase}-${i}`} className="font-bold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={`${keyBase}-${i}`}>{part}</span>;
  });
}

export function NoteTextView({ content }: { content: string }) {
  const lines = content.split("\n");
  const blocks: React.ReactNode[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;

  const flush = (key: string) => {
    if (list) {
      const { ordered, items } = list;
      blocks.push(
        ordered ? (
          <ol key={key} className="my-2 list-decimal space-y-1 pl-6 text-[15px] leading-7">
            {items.map((it, i) => (
              <li key={i} className="marker:text-primary">{renderInline(it, `${key}-o${i}`)}</li>
            ))}
          </ol>
        ) : (
          <ul key={key} className="my-2 list-disc space-y-1 pl-6 text-[15px] leading-7">
            {items.map((it, i) => (
              <li key={i} className="marker:text-primary">{renderInline(it, `${key}-u${i}`)}</li>
            ))}
          </ul>
        ),
      );
      list = null;
    }
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    const ordered = /^\d+[.)]\s+/.test(trimmed);
    const unordered = trimmed.startsWith("- ") || trimmed.startsWith("• ");
    if (unordered || ordered) {
      if (!list || list.ordered !== ordered) {
        flush(`sep-${idx}`);
        list = { ordered, items: [] };
      }
      list.items.push(trimmed.replace(/^(\d+[.)]|[-•])\s+/, ""));
      return;
    }
    flush(`flush-${idx}`);
    if (trimmed.startsWith("## ")) {
      blocks.push(
        <h4 key={idx} className="mt-3 mb-1 text-sm font-bold uppercase tracking-wide text-primary">
          {trimmed.slice(3)}
        </h4>,
      );
      return;
    }
    blocks.push(
      <p key={idx} className="my-2 text-[15px] leading-7">
        {renderInline(trimmed, `p-${idx}`)}
      </p>,
    );
  });
  flush("end");

  return (
    <div className="animate-in-fade">
      {blocks.length ? blocks : <p className="text-sm text-muted-foreground">No text added yet.</p>}
    </div>
  );
}

export function DriveEmbed({ url }: { url: string }) {
  const src = drivePreviewSrc(url);
  const openUrl = driveOpenUrl(url);
  if (!src) {
    return (
      <div className="flex items-center gap-3 rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">
        <FileText className="h-4 w-4 shrink-0" />
        <span className="min-w-0 flex-1 truncate">{url || "Drive link"}</span>
        {openUrl && (
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackNoteDriveOpen({ noteId: "", noteTitle: url })}
            className="inline-flex shrink-0 items-center gap-1 font-semibold text-primary hover:underline"
          >
            Open <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    );
  }
  return (
    <div className="animate-in-fade space-y-2">
      <div className="overflow-hidden rounded-lg border border-border bg-muted/40">
        <iframe
          src={src}
          title="Google Drive preview"
          className={cn("h-[420px] w-full md:h-[520px]")}
          allow="autoplay; fullscreen; encrypted-media"
          allowFullScreen
          loading="lazy"
        />
      </div>
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackNoteDriveOpen({ noteId: "", noteTitle: url })}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
      >
        <ExternalLink className="h-3.5 w-3.5" />
        Open in Google Drive
      </a>
    </div>
  );
}
