"use client";

import { useState } from "react";
import { CheckCircle, Mail, Send } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  const resetForm = () => {
    setSent(false);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <main>
      {/* Header */}
      <section
        style={{
          borderBottom: "1px solid var(--md-outline-variant)",
          padding: "48px 16px",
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
              fontWeight: 700,
              color: "var(--md-on-surface)",
              margin: 0,
            }}
          >
            Contact
          </h1>

          <p
            className="md-body-large"
            style={{
              margin: "10px 0 0",
              color: "var(--md-on-surface-variant)",
              lineHeight: 1.6,
            }}
          >
            Have a question, suggestion, or resource request?
            Send us a message.
          </p>
        </div>
      </section>

      {/* Content */}
      <section
        style={{
          maxWidth: 760,
          margin: "0 auto",
          padding: "40px 16px 70px",
        }}
      >
        {sent ? (
          <div
            style={{
              textAlign: "center",
              padding: "60px 20px",
            }}
          >
            <CheckCircle
              className="h-12 w-12"
              style={{
                color: "var(--md-primary)",
                margin: "0 auto 16px",
              }}
            />

            <h2
              className="md-headline-small"
              style={{
                fontWeight: 700,
                color: "var(--md-on-surface)",
                margin: 0,
              }}
            >
              Message sent
            </h2>

            <p
              className="md-body-medium"
              style={{
                color: "var(--md-on-surface-variant)",
                marginTop: 8,
              }}
            >
              Thank you for contacting us.
            </p>

            <button
              onClick={resetForm}
              className="md-btn md-btn-outlined"
              style={{ marginTop: 20 }}
            >
              Send another message
            </button>
          </div>
        ) : (
          <>
            <form onSubmit={handleSubmit}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                }}
              >
                <div className="md-text-field">
                  <input
                    type="text"
                    placeholder=" "
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  <label>Name</label>
                </div>

                <div className="md-text-field">
                  <input
                    type="email"
                    placeholder=" "
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <label>Email</label>
                </div>

                <div>
                  <label
                    className="md-label-medium"
                    style={{
                      display: "block",
                      marginBottom: 8,
                      color: "var(--md-on-surface-variant)",
                    }}
                  >
                    Message
                  </label>

                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    rows={6}
                    placeholder="Write your message..."
                    style={{
                      width: "100%",
                      boxSizing: "border-box",
                      padding: 14,
                      borderRadius: 12,
                      border: "1px solid var(--md-outline)",
                      background:
                        "var(--md-surface-container-low)",
                      color: "var(--md-on-surface)",
                      fontFamily: "inherit",
                      fontSize: 14,
                      lineHeight: 1.6,
                      resize: "vertical",
                      outline: "none",
                    }}
                  />
                </div>

                <button
                  type="submit"
                  className="md-btn md-btn-filled"
                  style={{
                    width: "fit-content",
                  }}
                >
                  <Send className="h-4 w-4" />
                  Send
                </button>
              </div>
            </form>

            {/* Email */}
            <div
              style={{
                borderTop:
                  "1px solid var(--md-outline-variant)",
                marginTop: 40,
                paddingTop: 24,
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <Mail
                className="h-5 w-5"
                style={{
                  color: "var(--md-primary)",
                }}
              />

              <div>
                <div
                  className="md-label-medium"
                  style={{
                    color: "var(--md-on-surface-variant)",
                  }}
                >
                  Email
                </div>

                <a
                  href="mailto:admin@nebnotes.tech"
                  className="md-body-medium"
                  style={{
                    color: "var(--md-primary)",
                    textDecoration: "none",
                  }}
                >
                  admin@nebnotes.tech
                </a>
              </div>
            </div>
          </>
        )}
      </section>
    </main>
  );
}