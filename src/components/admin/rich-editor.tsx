"use client";

import { useRef, useState } from "react";
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Heading2,
  List,
  ListOrdered,
  ChevronDown,
  Quote,
  Link2,
  Unlink,
  Undo2,
  Redo2,
  RemoveFormatting,
  Table,
  Code,
  Superscript,
  Subscript,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Minus,
  Variable,
} from "lucide-react";

function ToolButton({
  label,
  icon,
  onClick,
}: {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
    >
      {icon}
    </button>
  );
}

type MenuOpt = { label: string; exec: () => void };

function Dropdown({
  trigger,
  options,
}: {
  trigger: React.ReactNode;
  options: MenuOpt[];
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-0.5 px-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        {trigger}
        <ChevronDown className="h-3 w-3" />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-full z-50 mt-1 min-w-36 rounded-lg border bg-popover p-1 shadow-lg">
            {options.map((o) => (
              <button
                key={o.label}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  o.exec();
                  setOpen(false);
                }}
                className="block w-full rounded-md px-3 py-1.5 text-left text-sm text-popover-foreground transition-colors hover:bg-muted"
              >
                {o.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function RichEditor({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [html] = useState(value);

  const command = (cmd: string, val?: string) => {
    ref.current?.focus();
    document.execCommand(cmd, false, val);
    onChange(ref.current?.innerHTML ?? "");
  };

  const insertHtml = (h: string) => command("insertHTML", h);

  const addLink = () => {
    const url = window.prompt("Enter link URL", "https://");
    if (url) command("createLink", url);
  };

  const insertTable = () => {
    const rows = Math.min(12, Math.max(1, Number(window.prompt("Rows", "3")) || 3));
    const cols = Math.min(12, Math.max(1, Number(window.prompt("Columns", "3")) || 3));
    const row = `<tr>${Array.from({ length: cols })
      .map(() => "<td><br></td>")
      .join("")}</tr>`;
    insertHtml(`<table><tbody>${Array.from({ length: rows })
      .map(() => row)
      .join("")}</tbody></table><p><br></p>`);
  };

  const insertMath = () => {
    const expr = window.prompt("Equation (use HTML/Unicode, e.g. E = mc² or F = ma)");
    if (expr) {
      const html = `<span class="math">${expr}</span>`;
      const el = ref.current;
      el?.focus();
      document.execCommand("insertHTML", false, html);
      onChange(el?.innerHTML ?? "");
    }
  };

  const isEmpty = html.replace(/<[^>]*>/g, "").trim() === "";

  return (
    <div className="overflow-hidden rounded-lg border bg-background focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/30">
      <div className="flex flex-wrap items-center gap-0.5 border-b bg-muted/40 px-1.5 py-1">
        <Dropdown
          trigger={<Heading2 className="h-4 w-4" />}
          options={[
            { label: "Heading 1", exec: () => command("formatBlock", "<h1>") },
            { label: "Heading 2", exec: () => command("formatBlock", "<h2>") },
            { label: "Heading 3", exec: () => command("formatBlock", "<h3>") },
            { label: "Heading 4", exec: () => command("formatBlock", "<h4>") },
            { label: "Paragraph", exec: () => command("formatBlock", "<p>") },
          ]}
        />
        <ToolButton label="Bold" icon={<Bold className="h-4 w-4" />} onClick={() => command("bold")} />
        <ToolButton label="Italic" icon={<Italic className="h-4 w-4" />} onClick={() => command("italic")} />
        <ToolButton label="Underline" icon={<Underline className="h-4 w-4" />} onClick={() => command("underline")} />
        <ToolButton label="Strikethrough" icon={<Strikethrough className="h-4 w-4" />} onClick={() => command("strikeThrough")} />
        <ToolButton label="Superscript (x²)" icon={<Superscript className="h-4 w-4" />} onClick={() => command("superscript")} />
        <ToolButton label="Subscript (xₙ)" icon={<Subscript className="h-4 w-4" />} onClick={() => command("subscript")} />

        <span className="mx-1 h-5 w-px bg-border" />

        <ToolButton label="Bullet list" icon={<List className="h-4 w-4" />} onClick={() => command("insertUnorderedList")} />
        <ToolButton label="Numbered list" icon={<ListOrdered className="h-4 w-4" />} onClick={() => command("insertOrderedList")} />
        <ToolButton label="Quote" icon={<Quote className="h-4 w-4" />} onClick={() => command("formatBlock", "<blockquote>")} />
        <ToolButton label="Code block" icon={<Code className="h-4 w-4" />} onClick={() => command("formatBlock", "<pre>")} />

        <span className="mx-1 h-5 w-px bg-border" />

        <ToolButton label="Align left" icon={<AlignLeft className="h-4 w-4" />} onClick={() => command("justifyLeft")} />
        <ToolButton label="Align center" icon={<AlignCenter className="h-4 w-4" />} onClick={() => command("justifyCenter")} />
        <ToolButton label="Align right" icon={<AlignRight className="h-4 w-4" />} onClick={() => command("justifyRight")} />

        <span className="mx-1 h-5 w-px bg-border" />

        <ToolButton label="Equation" icon={<Variable className="h-4 w-4" />} onClick={insertMath} />
        <ToolButton label="Insert table" icon={<Table className="h-4 w-4" />} onClick={insertTable} />
        <ToolButton label="Add link" icon={<Link2 className="h-4 w-4" />} onClick={addLink} />
        <ToolButton label="Remove link" icon={<Unlink className="h-4 w-4" />} onClick={() => command("unlink")} />
        <ToolButton label="Horizontal rule" icon={<Minus className="h-4 w-4" />} onClick={() => insertHtml("<hr>")} />

        <span className="mx-1 h-5 w-px bg-border" />

        <ToolButton label="Undo" icon={<Undo2 className="h-4 w-4" />} onClick={() => command("undo")} />
        <ToolButton label="Redo" icon={<Redo2 className="h-4 w-4" />} onClick={() => command("redo")} />
        <ToolButton label="Clear formatting" icon={<RemoveFormatting className="h-4 w-4" />} onClick={() => command("removeFormat")} />
      </div>
      <div
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        aria-label={placeholder ?? "Note content"}
        onInput={() => onChange(ref.current?.innerHTML ?? "")}
        onBlur={() => onChange(ref.current?.innerHTML ?? "")}
        className="note-editor min-h-[200px] px-4 py-3 text-[15px] leading-7 outline-none"
        dangerouslySetInnerHTML={{
          __html: isEmpty ? "<p><br></p>" : html,
        }}
      />
    </div>
  );
}
