import Link from "next/link";
import { GraduationCap } from "lucide-react";

export function SiteFooter() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--md-outline-variant)",
        background: "var(--md-surface-container-low)",
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "36px 16px 24px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 28,
            flexWrap: "wrap",
          }}
        >
          {/* Brand */}
          <div style={{ maxWidth: 360 }}>
            <Link
              href="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 9,
                textDecoration: "none",
              }}
            >
              <span
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "var(--md-primary-container)",
                  color: "var(--md-primary)",
                }}
              >
                <GraduationCap className="h-5 w-5" />
              </span>

              <span
                className="md-title-medium"
                style={{
                  fontWeight: 750,
                  color: "var(--md-on-surface)",
                }}
              >
                NEB NOTES
              </span>
            </Link>

            <p
              className="md-body-small"
              style={{
                margin: "10px 0 0",
                lineHeight: 1.6,
                color: "var(--md-on-surface-variant)",
              }}
            >
              Simple and accessible study resources for students.
            </p>
          </div>

          {/* Navigation */}
          <nav
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 18,
            }}
          >
            {[
              { href: "/", label: "Home" },
              { href: "/classes", label: "Classes" },
              { href: "/about", label: "About" },
              { href: "/contact", label: "Contact" },
              { href: "/privacy", label: "Privacy" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="md-body-small"
                style={{
                  color: "var(--md-on-surface-variant)",
                  textDecoration: "none",
                  fontWeight: 600,
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Copyright */}
      <div
        style={{
          borderTop: "1px solid var(--md-outline-variant)",
          padding: "14px 16px",
          textAlign: "center",
        }}
      >
        <p
          className="md-body-small"
          style={{
            margin: 0,
            color: "var(--md-on-surface-variant)",
          }}
        >
          © {new Date().getFullYear()} NEB NOTES. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
