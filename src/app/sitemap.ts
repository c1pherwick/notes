import type { MetadataRoute } from "next";
import { getContent } from "@/lib/store";

export const revalidate = 86400; // revalidate every 24 hours

const BASE = "https://nebnotes.tech";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  // Static pages
  const urls: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${BASE}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/classes`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
  ];

  try {
    const c = await getContent();

    // Classes
    for (const cls of c.classes) {
      urls.push({
        url: `${BASE}/classes/${cls.id}`,
        lastModified: new Date(cls.createdAt),
        changeFrequency: "weekly",
        priority: 0.8,
      });

      // Streams
      const streams = c.streams.filter((s) => s.classId === cls.id);
      for (const stream of streams) {
        urls.push({
          url: `${BASE}/classes/${cls.id}/${stream.id}`,
          lastModified: new Date(stream.createdAt),
          changeFrequency: "weekly",
          priority: 0.7,
        });

        // Subjects
        const subjects = c.subjects.filter((s) => s.streamId === stream.id);
        for (const subject of subjects) {
          urls.push({
            url: `${BASE}/classes/${cls.id}/${stream.id}/${subject.id}`,
            lastModified: new Date(subject.createdAt),
            changeFrequency: "weekly",
            priority: 0.7,
          });

          // Chapters (most important content)
          const chapters = c.chapters.filter((ch) => ch.subjectId === subject.id);
          for (const chapter of chapters) {
            urls.push({
              url: `${BASE}/classes/${cls.id}/${stream.id}/${subject.id}/${chapter.id}`,
              lastModified: new Date(chapter.createdAt),
              changeFrequency: "weekly",
              priority: 0.9,
            });
          }
        }
      }

      // Also handle subjects directly under class (no stream)
      const directSubjects = c.subjects.filter((s) => s.classId === cls.id && !s.streamId);
      for (const subject of directSubjects) {
        urls.push({
          url: `${BASE}/classes/${cls.id}/${subject.id}`,
          lastModified: new Date(subject.createdAt),
          changeFrequency: "weekly",
          priority: 0.7,
        });

        const chapters = c.chapters.filter((ch) => ch.subjectId === subject.id);
        for (const chapter of chapters) {
          urls.push({
            url: `${BASE}/classes/${cls.id}/${subject.id}/${chapter.id}`,
            lastModified: new Date(chapter.createdAt),
            changeFrequency: "weekly",
            priority: 0.9,
          });
        }
      }
    }

    return urls;
  } catch {
    // Fallback if DB is unavailable
    return [
      { url: `${BASE}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
      { url: `${BASE}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
      { url: `${BASE}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
      { url: `${BASE}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    ];
  }
}
