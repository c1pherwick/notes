"use client";

import { useRouter } from "next/navigation";
import type { Content } from "@/lib/types";
import { Select } from "@/components/ui/input";

export function ChapterJump({
  content,
  classId,
  chapterId,
}: {
  content: Content;
  classId: string;
  chapterId: string;
}) {
  const router = useRouter();
  const subjects = content.subjects.filter((s) => s.classId === classId);
  return (
    <Select
      aria-label="Jump to chapter"
      value={chapterId}
      onChange={(e) => {
        const chapId = e.target.value;
        if (!chapId) return;
        const chapter = content.chapters.find((c) => c.id === chapId);
        const subject = chapter && content.subjects.find((s) => s.id === chapter.subjectId);
        const streamId = subject?.streamId;
        router.push(`/classes/${classId}/${streamId}/${subject?.id}/${chapId}`);
      }}
    >
      {subjects.map((subject) => {
        const chapters = content.chapters.filter((c) => c.subjectId === subject.id);
        if (chapters.length === 0) return null;
        return (
          <optgroup key={subject.id} label={subject.name}>
            {chapters.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </optgroup>
        );
      })}
    </Select>
  );
}