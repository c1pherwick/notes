export const SITE = "https://nebnotes.tech";
export const SITE_NAME = "NEB Notes";

function slugifyLocal(v: string): string {
  return v.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-").replace(/-+/g, "-");
}

export function slugForClass(name: string): string {
  return slugifyLocal(name);
}
export function slugForStream(name: string): string {
  return slugifyLocal(name);
}
export function slugForSubject(name: string): string {
  return slugifyLocal(name);
}
export function slugForChapter(name: string): string {
  return slugifyLocal(name);
}

export function titleForChapter(chapter: string, subject: string, cls: string, stream?: string) {
  const s = stream ? `${stream} ` : "";
  return `${chapter} Notes - ${subject} ${s}${cls} NEB Notes, Model Questions | ${SITE_NAME}`;
}
export function descForChapter(chapter: string, subject: string, cls: string) {
  return `Free ${chapter} notes for ${subject} ${cls} NEB Nepal. Complete notes, MCQs, important & model questions with answers for ${chapter} - NEB new curriculum.`;
}
export function titleForSubject(subject: string, cls: string, stream?: string) {
  const s = stream ? ` ${stream}` : "";
  return `${subject} Notes ${cls}${s} - NEB Class Notes, Past Papers & MCQs | ${SITE_NAME}`;
}
export function descForSubject(subject: string, cls: string) {
  return `All ${subject} notes ${cls} NEB Nepal - chapters, notes, MCQs, important questions & model past papers free PDF. NEB 2082 curriculum.`;
}
export function titleForStream(stream: string, cls: string) {
  return `${stream} Notes ${cls} - NEB ${cls} ${stream} All Subjects | ${SITE_NAME}`;
}
export function titleForClass(cls: string) {
  return `${cls} Notes NEB Nepal - Class 12 Notes, Class 11 Notes, Model Questions | ${SITE_NAME}`;
}
export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

// Descriptive URL helpers - per SEO Starter Guide: use words in URL, not random IDs.
// We keep ID fallback via find*OrSlug helpers so old UUID links still resolve (avoid 404), but
// we GENERATE slug URLs for all <Link> and canonical/sitemap so Google indexes the descriptive version.
export function classUrl(cls: { id: string; name: string }): string {
  return `/classes/${slugForClass(cls.name)}`;
}
export function streamUrl(cls: { id: string; name: string }, stream: { id: string; name: string }): string {
  return `/classes/${slugForClass(cls.name)}/${slugForStream(stream.name)}`;
}
export function subjectUrl(
  cls: { id: string; name: string },
  stream: { id: string; name: string },
  subject: { id: string; name: string },
): string {
  return `/classes/${slugForClass(cls.name)}/${slugForStream(stream.name)}/${slugForSubject(subject.name)}`;
}
export function chapterUrl(
  cls: { id: string; name: string },
  stream: { id: string; name: string },
  subject: { id: string; name: string },
  chapter: { id: string; name: string },
): string {
  return `/classes/${slugForClass(cls.name)}/${slugForStream(stream.name)}/${slugForSubject(subject.name)}/${slugForChapter(chapter.name)}`;
}

// Resolvers: accept either UUID id or slug so old links keep working, new links are descriptive.
export function findClassBySlugOrId<T extends { id: string; name: string }>(list: T[], param: string): T | undefined {
  const lower = param.toLowerCase();
  return list.find((c) => c.id === param || slugifyLocal(c.name) === lower);
}
export function findStreamBySlugOrId<T extends { id: string; name: string }>(list: T[], param: string): T | undefined {
  const lower = param.toLowerCase();
  return list.find((s) => s.id === param || slugifyLocal(s.name) === lower);
}
export function findSubjectBySlugOrId<T extends { id: string; name: string }>(list: T[], param: string): T | undefined {
  const lower = param.toLowerCase();
  return list.find((s) => s.id === param || slugifyLocal(s.name) === lower);
}
export function findChapterBySlugOrId<T extends { id: string; name: string }>(list: T[], param: string): T | undefined {
  const lower = param.toLowerCase();
  return list.find((c) => c.id === param || slugifyLocal(c.name) === lower);
}
