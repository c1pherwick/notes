import Link from "next/link";
import { getContent } from "@/lib/store";
import {
  ArrowRight,
  BookOpen,
  BookMarked,
  FileText,
  ClipboardList,
  GraduationCap,
  Search,
  Layers3,
  Download,
  CheckCircle2,
  Library,
  Sparkles,
} from "lucide-react";

export default async function HomePage() {
  let classes: {
    id: string;
    name: string;
    description?: string;
  }[] = [];

  try {
    const content = await getContent();

    classes = content.classes.map((item) => ({
      id: item.id,
      name: item.name,
      description: item.description ?? "",
    }));
  } catch {
    classes = [];
  }

  const resources = [
    {
      icon: FileText,
      title: "Notes",
      description:
        "Clear and organized notes that make important topics easier to understand and revise.",
    },
    {
      icon: BookOpen,
      title: "Books & PDFs",
      description:
        "Find textbooks, reference materials, practical books and other useful study resources.",
    },
    {
      icon: ClipboardList,
      title: "Questions",
      description:
        "Practice model questions, past questions and other exam-focused materials.",
    },
    {
      icon: BookMarked,
      title: "Solutions",
      description:
        "Use helpful solutions and explanations to check your understanding and improve your answers.",
    },
  ];

  const benefits = [
    "Organized study resources",
    "Multiple classes and subjects",
    "Simple and easy-to-read notes",
    "Useful exam preparation materials",
    "Free access to available resources",
    "Continuously growing collection",
  ];

  return (
    <main style={{ background: "var(--md-surface)" }}>
      {/* HERO */}
      <section
        style={{
          background:
            "linear-gradient(135deg, var(--md-primary-container), var(--md-surface-container-low), var(--md-tertiary-container))",
          borderBottom: "1px solid var(--md-outline-variant)",
        }}
      >
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "90px 20px 85px",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 13px",
              borderRadius: 999,
              background: "var(--md-surface)",
              color: "var(--md-primary)",
              fontSize: 13,
              fontWeight: 700,
              marginBottom: 22,
              border: "1px solid var(--md-outline-variant)",
            }}
          >
            <Sparkles className="h-4 w-4" />
            Learning made simpler
          </div>

          <h1
            className="md-display-small"
            style={{
              maxWidth: 850,
              margin: 0,
              color: "var(--md-on-primary-container)",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
            }}
          >
            NEB NOTES
          </h1>

          <p
            className="md-headline-small"
            style={{
              maxWidth: 720,
              margin: "20px 0 0",
              color: "var(--md-on-primary-container)",
              fontWeight: 500,
              lineHeight: 1.45,
            }}
          >
            Your study resources, all in one place.
          </p>

          <p
            className="md-body-large"
            style={{
              maxWidth: 720,
              margin: "14px 0 0",
              color: "var(--md-on-primary-container)",
              opacity: 0.78,
              lineHeight: 1.75,
            }}
          >
            Find notes, books, questions, solutions and other educational
            resources for different classes and subjects. Choose your class,
            find your subject and start learning.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              marginTop: 30,
            }}
          >
            <Link href="/classes" className="md-btn md-btn-filled">
              <BookOpen className="h-4 w-4" />
              Browse Notes
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link href="/about" className="md-btn md-btn-outlined">
              About NEB NOTES
            </Link>
          </div>
        </div>
      </section>

      {/* QUICK INTRO */}
      <section
        style={{
          maxWidth: 1180,
          margin: "0 auto",
          padding: "72px 20px 20px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 20,
            alignItems: "stretch",
          }}
        >
          <div
            className="md-card md-card-filled"
            style={{
              padding: 30,
            }}
          >
            <div
              className="md-stat-card-icon"
              style={{
                background: "var(--md-primary)",
                color: "var(--md-on-primary)",
                marginBottom: 18,
              }}
            >
              <GraduationCap className="h-5 w-5" />
            </div>

            <h2
              className="md-headline-small"
              style={{
                margin: 0,
                fontWeight: 800,
                color: "var(--md-on-surface)",
              }}
            >
              What is NEB NOTES?
            </h2>

            <p
              className="md-body-medium"
              style={{
                margin: "12px 0 0",
                color: "var(--md-on-surface-variant)",
                lineHeight: 1.75,
              }}
            >
              NEB NOTES is a student-focused educational resource platform
              designed to make study materials easier to find and use. Instead
              of searching through different places, students can explore
              useful resources organized by class and subject.
            </p>
          </div>

          <div
            className="md-card md-card-outlined"
            style={{
              padding: 30,
            }}
          >
            <div
              className="md-stat-card-icon"
              style={{
                background: "var(--md-tertiary-container)",
                color: "var(--md-tertiary)",
                marginBottom: 18,
              }}
            >
              <Layers3 className="h-5 w-5" />
            </div>

            <h2
              className="md-headline-small"
              style={{
                margin: 0,
                fontWeight: 800,
                color: "var(--md-on-surface)",
              }}
            >
              Everything organized
            </h2>

            <p
              className="md-body-medium"
              style={{
                margin: "12px 0 0",
                color: "var(--md-on-surface-variant)",
                lineHeight: 1.75,
              }}
            >
              Resources are organized into classes, subjects and categories so
              you can get to the material you need without unnecessary steps.
            </p>
          </div>
        </div>
      </section>

      {/* RESOURCES */}
      <section
        style={{
          maxWidth: 1180,
          margin: "0 auto",
          padding: "72px 20px",
        }}
      >
        <div style={{ maxWidth: 720, marginBottom: 32 }}>
          <p
            className="md-label-large"
            style={{
              color: "var(--md-primary)",
              fontWeight: 800,
              margin: "0 0 8px",
              letterSpacing: "0.04em",
            }}
          >
            RESOURCES
          </p>

          <h2
            className="md-headline-large"
            style={{
              margin: 0,
              fontWeight: 800,
              color: "var(--md-on-surface)",
            }}
          >
            Everything you need to study
          </h2>

          <p
            className="md-body-large"
            style={{
              margin: "12px 0 0",
              color: "var(--md-on-surface-variant)",
              lineHeight: 1.7,
            }}
          >
            Explore different types of educational resources available on
            NEB NOTES.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: 16,
          }}
        >
          {resources.map((resource, index) => {
            const Icon = resource.icon;

            const backgrounds = [
              "var(--md-primary-container)",
              "var(--md-secondary-container)",
              "var(--md-tertiary-container)",
              "var(--md-error-container)",
            ];

            const colors = [
              "var(--md-primary)",
              "var(--md-secondary)",
              "var(--md-tertiary)",
              "var(--md-error)",
            ];

            return (
              <div
                key={resource.title}
                className="md-card md-card-elevated"
                style={{
                  padding: 24,
                }}
              >
                <div
                  className="md-stat-card-icon"
                  style={{
                    background: backgrounds[index],
                    color: colors[index],
                    marginBottom: 18,
                  }}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <h3
                  className="md-title-large"
                  style={{
                    margin: 0,
                    fontWeight: 800,
                    color: "var(--md-on-surface)",
                  }}
                >
                  {resource.title}
                </h3>

                <p
                  className="md-body-medium"
                  style={{
                    margin: "9px 0 0",
                    color: "var(--md-on-surface-variant)",
                    lineHeight: 1.65,
                  }}
                >
                  {resource.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CLASSES */}
      <section
        style={{
          background: "var(--md-surface-container-low)",
          borderTop: "1px solid var(--md-outline-variant)",
          borderBottom: "1px solid var(--md-outline-variant)",
        }}
      >
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "72px 20px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 20,
              flexWrap: "wrap",
              marginBottom: 32,
            }}
          >
            <div>
              <p
                className="md-label-large"
                style={{
                  color: "var(--md-primary)",
                  fontWeight: 800,
                  margin: "0 0 8px",
                }}
              >
                EXPLORE
              </p>

              <h2
                className="md-headline-large"
                style={{
                  margin: 0,
                  fontWeight: 800,
                  color: "var(--md-on-surface)",
                }}
              >
                Find your class
              </h2>

              <p
                className="md-body-large"
                style={{
                  margin: "10px 0 0",
                  color: "var(--md-on-surface-variant)",
                }}
              >
                Select a class to explore available study materials.
              </p>
            </div>

            <Link href="/classes" className="md-btn md-btn-outlined">
              View all
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {classes.length > 0 ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(280px, 1fr))",
                gap: 16,
              }}
            >
              {classes.map((item, index) => (
                <Link
                  key={item.id}
                  href={`/classes/${item.id}`}
                  style={{
                    textDecoration: "none",
                    color: "inherit",
                  }}
                >
                  <div
                    className="md-card md-card-elevated"
                    style={{
                      padding: 24,
                      height: "100%",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 16,
                      }}
                    >
                      <div
                        className="md-stat-card-icon"
                        style={{
                          background:
                            index % 2 === 0
                              ? "var(--md-primary-container)"
                              : "var(--md-tertiary-container)",
                          color:
                            index % 2 === 0
                              ? "var(--md-primary)"
                              : "var(--md-tertiary)",
                          flexShrink: 0,
                        }}
                      >
                        <GraduationCap className="h-5 w-5" />
                      </div>

                      <div style={{ minWidth: 0 }}>
                        <h3
                          className="md-title-large"
                          style={{
                            margin: 0,
                            fontWeight: 800,
                            color: "var(--md-on-surface)",
                          }}
                        >
                          {item.name}
                        </h3>

                        <p
                          className="md-body-small"
                          style={{
                            margin: "7px 0 0",
                            color: "var(--md-on-surface-variant)",
                            lineHeight: 1.55,
                          }}
                        >
                          {item.description ||
                            "Explore notes and study materials for this class."}
                        </p>

                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 6,
                            marginTop: 15,
                            color: "var(--md-primary)",
                            fontSize: 14,
                            fontWeight: 700,
                          }}
                        >
                          View resources
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div
              className="md-card md-card-outlined"
              style={{
                padding: 40,
                textAlign: "center",
              }}
            >
              <GraduationCap
                className="h-8 w-8"
                style={{
                  margin: "0 auto 12px",
                  color: "var(--md-primary)",
                }}
              />

              <h3
                className="md-title-large"
                style={{
                  margin: 0,
                  fontWeight: 800,
                  color: "var(--md-on-surface)",
                }}
              >
                Classes coming soon
              </h3>

              <p
                className="md-body-medium"
                style={{
                  margin: "8px 0 0",
                  color: "var(--md-on-surface-variant)",
                }}
              >
                Study resources will appear here once classes are added.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        style={{
          maxWidth: 1180,
          margin: "0 auto",
          padding: "72px 20px",
        }}
      >
        <div
          style={{
            maxWidth: 700,
            marginBottom: 34,
          }}
        >
          <p
            className="md-label-large"
            style={{
              color: "var(--md-primary)",
              fontWeight: 800,
              margin: "0 0 8px",
            }}
          >
            SIMPLE PROCESS
          </p>

          <h2
            className="md-headline-large"
            style={{
              margin: 0,
              fontWeight: 800,
              color: "var(--md-on-surface)",
            }}
          >
            Start learning in a few steps
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 16,
          }}
        >
          {[
            {
              number: "01",
              icon: Search,
              title: "Choose",
              text: "Choose your class from the available classes.",
            },
            {
              number: "02",
              icon: Library,
              title: "Explore",
              text: "Browse subjects and find the resource you need.",
            },
            {
              number: "03",
              icon: Download,
              title: "Study",
              text: "Open your notes or study material and start learning.",
            },
          ].map((step) => (
            <div
              key={step.number}
              className="md-card md-card-outlined"
              style={{
                padding: 24,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 20,
                }}
              >
                <div
                  className="md-stat-card-icon"
                  style={{
                    background: "var(--md-primary-container)",
                    color: "var(--md-primary)",
                  }}
                >
                  <step.icon className="h-5 w-5" />
                </div>

                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 800,
                    color: "var(--md-outline)",
                  }}
                >
                  {step.number}
                </span>
              </div>

              <h3
                className="md-title-large"
                style={{
                  margin: 0,
                  fontWeight: 800,
                  color: "var(--md-on-surface)",
                }}
              >
                {step.title}
              </h3>

              <p
                className="md-body-medium"
                style={{
                  margin: "8px 0 0",
                  color: "var(--md-on-surface-variant)",
                  lineHeight: 1.6,
                }}
              >
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY NEB NOTES */}
      <section
        style={{
          background: "var(--md-primary-container)",
        }}
      >
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "72px 20px",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 50,
              alignItems: "center",
            }}
          >
            <div>
              <p
                className="md-label-large"
                style={{
                  color: "var(--md-primary)",
                  fontWeight: 800,
                  margin: "0 0 8px",
                }}
              >
                WHY NEB NOTES
              </p>

              <h2
                className="md-headline-large"
                style={{
                  margin: 0,
                  fontWeight: 800,
                  color: "var(--md-on-primary-container)",
                }}
              >
                Made for students who want a simpler way to study.
              </h2>

              <p
                className="md-body-large"
                style={{
                  margin: "16px 0 0",
                  color: "var(--md-on-primary-container)",
                  opacity: 0.78,
                  lineHeight: 1.7,
                }}
              >
                We are building NEB NOTES around one simple idea: useful study
                resources should be easy to find, easy to understand and easy
                to access.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gap: 10,
              }}
            >
              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "12px 14px",
                    borderRadius: 12,
                    background: "var(--md-surface)",
                    color: "var(--md-on-surface)",
                    fontSize: 14,
                    fontWeight: 600,
                  }}
                >
                  <CheckCircle2
                    className="h-4 w-4"
                    style={{
                      color: "var(--md-primary)",
                      flexShrink: 0,
                    }}
                  />
                  {benefit}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section
        style={{
          maxWidth: 900,
          margin: "0 auto",
          padding: "78px 20px 90px",
          textAlign: "center",
        }}
      >
        <div
          className="md-stat-card-icon"
          style={{
            margin: "0 auto 18px",
            background: "var(--md-primary-container)",
            color: "var(--md-primary)",
          }}
        >
          <BookOpen className="h-5 w-5" />
        </div>

        <h2
          className="md-headline-large"
          style={{
            margin: 0,
            fontWeight: 800,
            color: "var(--md-on-surface)",
          }}
        >
          Ready to study?
        </h2>

        <p
          className="md-body-large"
          style={{
            maxWidth: 600,
            margin: "12px auto 0",
            color: "var(--md-on-surface-variant)",
            lineHeight: 1.7,
          }}
        >
          Browse the available classes and find the resources you need.
        </p>

        <Link
          href="/classes"
          className="md-btn md-btn-filled"
          style={{
            marginTop: 24,
          }}
        >
          Explore Classes
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </main>
  );
}