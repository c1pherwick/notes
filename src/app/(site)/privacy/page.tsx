import { ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | NEB NOTES",
  description: "Privacy Policy for NEB NOTES.",
};

const sections = [
  {
    title: "Information We Collect",
    body: "We may collect information that you provide when you contact us, such as your name, email address, and the content of your message.",
  },
  {
    title: "How We Use Information",
    items: [
      "Provide and maintain NEB NOTES",
      "Improve the website and its content",
      "Respond to questions, feedback, and requests",
      "Understand how students use the website",
      "Keep the website secure",
    ],
  },
  {
    title: "Cookies",
    body: "NEB NOTES may use cookies or similar technologies to improve the website experience and understand how the website is used. You can control cookies through your browser settings.",
  },
  {
    title: "Third-Party Services",
    body: "Some parts of the website may use third-party services. These services may collect information according to their own privacy policies. We do not control the privacy practices of external services or websites.",
  },
  {
    title: "Children's Privacy",
    body: "NEB NOTES is an educational resource platform. We do not knowingly collect personal information from children under 13. If you believe that a child has provided personal information to us, please contact us so we can take appropriate action.",
  },
  {
    title: "Your Privacy",
    body: "We respect your privacy and aim to collect only the information that is reasonably necessary to operate and improve NEB NOTES. We do not intend to collect unnecessary personal information.",
  },
  {
    title: "Changes to This Policy",
    body: "We may update this Privacy Policy when necessary. Any changes will be reflected on this page.",
  },
  {
    title: "Contact Us",
    body: "If you have questions or concerns about this Privacy Policy, you can contact us through our contact page.",
  },
];

export default function PrivacyPage() {
  return (
    <main>
      {/* Header */}
      <section
        style={{
          background: "var(--md-surface-container-low)",
          borderBottom: "1px solid var(--md-outline-variant)",
          padding: "56px 16px 48px",
        }}
      >
        <div
          style={{
            maxWidth: 900,
            margin: "0 auto",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 48,
              height: 48,
              borderRadius: 14,
              background: "var(--md-primary-container)",
              color: "var(--md-primary)",
              marginBottom: 18,
            }}
          >
            <ShieldCheck className="h-6 w-6" />
          </div>

          <h1
            className="md-display-small"
            style={{
              margin: 0,
              fontWeight: 800,
              color: "var(--md-on-surface)",
            }}
          >
            Privacy Policy
          </h1>

          <p
            className="md-body-large"
            style={{
              margin: "10px 0 0",
              maxWidth: 620,
              lineHeight: 1.65,
              color: "var(--md-on-surface-variant)",
            }}
          >
            A simple explanation of how NEB NOTES handles information.
          </p>
        </div>
      </section>

      {/* Content */}
      <section
        style={{
          maxWidth: 800,
          margin: "0 auto",
          padding: "48px 16px 80px",
        }}
      >
        <div
          style={{
            marginBottom: 36,
            paddingBottom: 28,
            borderBottom: "1px solid var(--md-outline-variant)",
          }}
        >
          <p
            className="md-body-large"
            style={{
              margin: 0,
              lineHeight: 1.75,
              color: "var(--md-on-surface-variant)",
            }}
          >
            At NEB NOTES, we respect the privacy of our visitors. This
            Privacy Policy explains what information we may collect, how
            we use it, and how we protect your privacy when you use our
            website.
          </p>
        </div>

        <div>
          {sections.map((section, index) => (
            <section
              key={section.title}
              style={{
                marginBottom:
                  index === sections.length - 1 ? 0 : 34,
              }}
            >
              <h2
                className="md-title-large"
                style={{
                  margin: "0 0 9px",
                  fontWeight: 750,
                  color: "var(--md-on-surface)",
                }}
              >
                {section.title}
              </h2>

              {section.body && (
                <p
                  className="md-body-medium"
                  style={{
                    margin: 0,
                    lineHeight: 1.75,
                    color: "var(--md-on-surface-variant)",
                  }}
                >
                  {section.body}
                </p>
              )}

              {section.items && (
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: 22,
                    color: "var(--md-on-surface-variant)",
                  }}
                >
                  {section.items.map((item) => (
                    <li
                      key={item}
                      className="md-body-medium"
                      style={{
                        marginBottom: 7,
                        lineHeight: 1.6,
                      }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div
          style={{
            marginTop: 44,
            paddingTop: 20,
            borderTop: "1px solid var(--md-outline-variant)",
          }}
        >
          <p
            className="md-body-small"
            style={{
              margin: 0,
              color: "var(--md-on-surface-variant)",
            }}
          >
            Last updated: September 2026
          </p>
        </div>
      </section>
    </main>
  );
}