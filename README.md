# NebNotes

A self-hosted study-notes site for **Grade 11, 12 and any custom class**. Organise notes by
`Class → Subject → Chapter`, and let every chapter carry:

- **Notes** – typed text, a Google Drive file (live preview), or **both** in one note
- **MCQs** – interactive quiz: 4 options, mark the correct answer, add a description for the right answer
- **Important Questions** – dropdown list; each question shows its answer when opened
- **Model & Past Questions** – tag questions as current-model or past-paper, each with a mark count and a Drive link to embed the full paper file

## Tech

Next.js 16 (Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · lucide-react.
Content is stored as JSON in `data/content.json` (created empty on first run) and exposed through a
password-protected **REST API**; the admin dashboard is a full React client (no page reloads) on top of it.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

## Admin

Open `/admin` and log in — the admin panel is **hidden** from the public site (no link anywhere;
only reachable by typing the URL). The default password is `admin123` — set your own:

```bash
ADMIN_PASSWORD="your-secret-password" npm run dev
```

For a permanent setup, put it in `.env.local`:

```env
ADMIN_PASSWORD=your-secret-password
```

Each admin session is an HMAC-signed HTTP-only cookie valid for 7 days. Endpoints publish
`{ ok, content }` on success and `{ ok: false, error }` (with a `4xx` status) on failure.

### Navigating the dashboard

The admin has its own **sidebar + header** shell (separate from the public site). The menu is
**drill-down, URL-driven**: click a class in the sidebar → its subjects → a subject → its chapters;
every level is a real path — `/admin`, `/admin/{classId}`, `/admin/{classId}/{subjectId}` and
`/admin/{classId}/{subjectId}/{chapterId}` (invalid chains 404, so URLs can be bookmarked and shared).
Each content manager opens in the main panel. Every row has inline **edit / delete** controls, and
deleting a class/subject/chapter cascades to everything under it.

| Manager | What it does |
| --- | --- |
| Classes | Add / edit / delete any grade or board (`Grade 11`, `Grade 12`, `Later Grades`…) |
| Subjects | Add / edit / delete subjects under a class — or type a new subject name while adding a chapter |
| Chapters | Add / edit / delete chapters under a subject |
| Notes | **Text only**, **Drive only**, or **Text + Drive** in one note. Each note has a **Published / Draft** switch — drafts are hidden from the public site |
| MCQs | Added in a modal: question, options (up to 6), the correct answer, plus an answer description |
| Important | Added in a modal with the question **and its answer**; on the site each opens as a dropdown |
| Model / Past | Tag each question as a **Model** or **Past** question with a paper name, year and mark count, and/or paste a Drive link to embed the whole paper |

The admin toolbar also has **View site**, **Export** (downloads `content.json` for backup) and
**Clear all** (empties everything back to zero).

### Publish / draft

`Note.published?: boolean` — when the field is **absent** the note counts as **published** (legacy
data stays visible). Setting `published: false` hides the note from every public page
(`/classes`, subject list, chapter view). Drafts are only visible in `/admin`.

## REST API

The admin client talks to a scoped, hierarchical API. Every route below is guarded by the admin
cookie and validates that the class → subject → chapter chain actually exists (returns `404`
otherwise).

### Core structure

```
PUT    /api/classes                    – replace class list
POST   /api/classes                    – add a class
PUT    /api/classes/[classId]/subjects – replace subjects of a class
POST   /api/subjects/[subjectId]/chapters – add a chapter under a subject
...    /api/content, /api/notes/[noteId], /api/questions/[questionId],
       /api/chapters/[chapterId], /api/categories/[categoryId] — direct CRUD
```

### Chapter content (per part)

```
/api/admin/{classId}/{subjectId}/{chapterId}/notes        GET list · POST add
/api/admin/{classId}/{subjectId}/{chapterId}/notes/{id}   PATCH · DELETE
/api/admin/{classId}/{subjectId}/{chapterId}/mcqs         GET · POST
/api/admin/{classId}/{subjectId}/{chapterId}/mcqs/{id}    PATCH · DELETE
/api/admin/{classId}/{subjectId}/{chapterId}/important    GET · POST
/api/admin/{classId}/{subjectId}/{chapterId}/important/{id} PATCH · DELETE
/api/admin/{classId}/{subjectId}/{chapterId}/model        GET · POST
/api/admin/{classId}/{subjectId}/{chapterId}/model/{id}   PATCH · DELETE
/api/admin/{classId}/{subjectId}/{chapterId}/past         GET · POST
/api/admin/{classId}/{subjectId}/{chapterId}/past/{id}    PATCH · DELETE
```

Each `{id}` PATCH merges the given fields into the existing note/question; DELETE removes it.
Questions posted to a `model`/`past` endpoint are locked to that `kind` regardless of the body.

## Adding a Google Drive file

1. In a Drive file click **Share → General access → Anyone with the link** (optional but convenient).
2. Copy the link (e.g. `https://drive.google.com/file/d/XXXXXX/view?usp=sharing`).
3. In Admin, either add a **Note** with type **Drive** or **Text + Drive** and paste it, or paste it on a
   **Model / Past question** to embed a whole paper.
4. Visitors see the file embedded as a preview with an **Open in Google Drive** link.

## Backups

The whole site is one JSON file — copy `data/content.json` to back it up, or use the
**Export** button in Admin.

## Production

```bash
npm run build && npm run start
```

`npm run start` serves the site on http://localhost:3000 (override with `PORT`). The app reads
and writes `data/content.json` relative to the project directory, so run it from a directory it
can write to and keep that volume backed up.