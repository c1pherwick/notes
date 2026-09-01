import Link from "next/link";
import { BookOpen, Target, Users } from "lucide-react";

export const metadata = {
  title: "About | NEB NOTES",
  description:
    "Learn about NEB NOTES, a student-built educational platform by students of Xavier Academy 24 Sci D.",
};

export default function AboutPage() {
  return (
    <main>
      {/* Header */}
      <section
        style={{
          borderBottom: "1px solid var(--md-outline-variant)",
          padding: "52px 16px",
        }}
      >
        <div
          style={{
            maxWidth: 760,
            margin: "0 auto",
          }}
        >
          <h1
            className="md-display-small"
            style={{
              margin: 0,
              fontWeight: 750,
              color: "var(--md-on-surface)",
            }}
          >
            About NEB NOTES
          </h1>

          <p
            className="md-body-large"
            style={{
              margin: "12px 0 0",
              maxWidth: 650,
              color: "var(--md-on-surface-variant)",
              lineHeight: 1.7,
            }}
          >
            A simple educational platform built by students, for students.
          </p>
        </div>
      </section>

      {/* Content */}
      <section
        style={{
          maxWidth: 760,
          margin: "0 auto",
          padding: "48px 16px 72px",
        }}
      >
        {/* Who we are */}
        <section style={{ marginBottom: 42 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 12,
            }}
          >
            <Users
              className="h-5 w-5"
              style={{ color: "var(--md-primary)" }}
            />

            <h2
              className="md-headline-small"
              style={{
                margin: 0,
                fontWeight: 700,
                color: "var(--md-on-surface)",
              }}
            >
              Who are we?
            </h2>
          </div>

          <p
            className="md-body-large"
            style={{
              margin: 0,
              color: "var(--md-on-surface-variant)",
              lineHeight: 1.8,
            }}
          >
            We are students of Xavier Academy, 24 Sci D. We created NEB NOTES
            to make study materials easier to find and access. The platform
            is built from a student&apos;s perspective, focusing on resources
            that are actually useful for studying.
          </p>
        </section>

        {/* Why */}
        <section style={{ marginBottom: 42 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 12,
            }}
          >
            <Target
              className="h-5 w-5"
              style={{ color: "var(--md-primary)" }}
            />

            <h2
              className="md-headline-small"
              style={{
                margin: 0,
                fontWeight: 700,
                color: "var(--md-on-surface)",
              }}
            >
              Why NEB NOTES?
            </h2>
          </div>

          <p
            className="md-body-large"
            style={{
              margin: 0,
              color: "var(--md-on-surface-variant)",
              lineHeight: 1.8,
            }}
          >
            Finding good notes, books, questions and solutions can take a lot
            of time. NEB NOTES brings these resources together in one place
            so students can spend less time searching and more time learning.
          </p>
        </section>

        {/* What we want */}
        <section style={{ marginBottom: 42 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 12,
            }}
          >
            <BookOpen
              className="h-5 w-5"
              style={{ color: "var(--md-primary)" }}
            />

            <h2
              className="md-headline-small"
              style={{
                margin: 0,
                fontWeight: 700,
                color: "var(--md-on-surface)",
              }}
            >
              Our goal
            </h2>
          </div>

          <p
            className="md-body-large"
            style={{
              margin: 0,
              color: "var(--md-on-surface-variant)",
              lineHeight: 1.8,
            }}
          >
            NEB NOTES is not limited to one class or level. We want to
            gradually build a useful collection of educational resources for
            students of different classes, subjects and academic levels.
          </p>
        </section>

        {/* Simple divider */}
        <div
          style={{
            height: 1,
            background: "var(--md-outline-variant)",
            marginBottom: 28,
          }}
        />

        {/* Closing */}
        <div>
          <p
            className="md-body-large"
            style={{
              margin: 0,
              color: "var(--md-on-surface)",
              lineHeight: 1.8,
              fontWeight: 500,
            }}
          >
            NEB NOTES is a student project, and we are building it step by
            step. Our aim is simple: make useful educational resources easier
            for students to access.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              marginTop: 24,
            }}
          >
            <Link href="/classes" className="md-btn md-btn-filled">
              <BookOpen className="h-4 w-4" />
              Browse Notes
            </Link>

            <Link href="/contact" className="md-btn md-btn-outlined">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
