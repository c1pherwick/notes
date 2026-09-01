"use client";

import { useState, useTransition, useCallback, useRef } from "react";
import Link from "next/link";
import { submitContactMessage } from "@/app/actions";
import { trackContactSubmit } from "@/lib/analytics";
import { Send, CheckCircle, AlertCircle, Clock, MessageCircle } from "lucide-react";

const COOLDOWN_SECONDS = 60;

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();
  const [cooldown, setCooldown] = useState(0);
  const cooldownRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startCooldown = useCallback(() => {
    setCooldown(COOLDOWN_SECONDS);
    if (cooldownRef.current) clearInterval(cooldownRef.current);
    cooldownRef.current = setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          if (cooldownRef.current) clearInterval(cooldownRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, []);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const form = e.currentTarget;
    const data = new FormData(form);

    const name = (data.get("name") as string) ?? "";
    const email = (data.get("email") as string) ?? "";
    const classLevel = (data.get("class") as string) ?? "";
    const message = (data.get("message") as string) ?? "";

    startTransition(async () => {
      const result = await submitContactMessage({ name, email, classLevel, message });
      if (result.ok) {
        setSubmitted(true);
        startCooldown();
        trackContactSubmit();
      } else {
        setError(result.error);
      }
    });
  }

  const isDisabled = isPending || cooldown > 0;

  return (
    <div className="min-h-screen" style={{ background: "var(--md-surface)", color: "var(--md-on-surface)" }}>
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ borderBottom: "1px solid var(--md-outline-variant)" }}>
        <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, var(--md-primary-container) 0%, var(--md-surface) 100%)" }} />
        <div className="pointer-events-none absolute -top-10 -right-10 h-[360px] w-[360px] rounded-full" style={{ background: "radial-gradient(circle, rgba(26,115,232,0.12) 0%, transparent 70%)" }} />
        <div className="relative mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <nav className="mb-6 text-sm" style={{ color: "var(--md-on-surface-variant)" }}>
            <Link href="/" className="transition-colors hover:text-primary">Home</Link>
            <span className="mx-2">/</span>
            <span className="font-medium" style={{ color: "var(--md-on-surface)" }}>Contact</span>
          </nav>
          <div className="flex items-center gap-4">
            <span className="md-stat-card-icon" style={{ background: "var(--md-primary-container)", color: "var(--md-on-primary-container)" }}>
              <MessageCircle className="h-6 w-6" />
            </span>
            <h1 className="md-display-small sm:md-display-medium tracking-tight" style={{ color: "var(--md-on-surface)" }}>
              Contact <span style={{ color: "var(--md-primary)" }}>Us</span>
            </h1>
          </div>
          <p className="mt-3 max-w-2xl md-body-large" style={{ color: "var(--md-on-surface-variant)" }}>
            Have questions, feedback, or want to collaborate? We would love to hear from you. Our team is dedicated to helping students succeed.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <div className="space-y-6 md-body-large leading-relaxed" style={{ color: "var(--md-on-surface-variant)" }}>
          <p>
            On the journey of providing resourceful insights and making life
            easier for students we have dedicated our time to provide as many
            resources and values. We welcome your opinion, feedback, suggestions
            and obviously help too. And also we are ready to talk about
            collaborations, hand to hand movements and your possible help.
            Please kindly fill the form and we will get back to you as soon as
            possible.
          </p>

          {submitted ? (
            <div className="md-card md-card-elevated p-8 text-center" style={{ background: "var(--md-success-container)" }}>
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full" style={{ background: "var(--md-surface)", boxShadow: "var(--md-elevation-1)" }}>
                <CheckCircle className="h-7 w-7" style={{ color: "var(--md-success)" }} />
              </div>
              <p className="md-headline-small" style={{ color: "var(--md-on-success-container, #002114)" }}>Thank you!</p>
              <p className="mt-1 md-body-medium" style={{ color: "var(--md-on-surface-variant)" }}>
                Your message has been received. We will get back to you as soon as
                possible.
              </p>
              {cooldown > 0 ? (
                <div className="mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 md-label-large" style={{ background: "var(--md-surface)", color: "var(--md-on-surface-variant)", boxShadow: "var(--md-elevation-1)" }}>
                  <Clock className="h-4 w-4" />
                  You can send another message in {cooldown}s
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setError("");
                  }}
                  className="mt-4 md-btn md-btn-text"
                >
                  Send another message
                </button>
              )}
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="md-card md-card-elevated p-6 sm:p-8 space-y-5"
            >
              {/* Error banner */}
              {error && (
                <div className="flex items-center gap-2 rounded-xl px-4 py-3 md-label-large" style={{ background: "var(--md-error-container)", color: "var(--md-on-error-container)", border: "1px solid var(--md-error)" }}>
                  <AlertCircle className="h-4 w-4 shrink-0" style={{ color: "var(--md-error)" }} />
                  {error}
                </div>
              )}

              {/* Rate limit warning */}
              {cooldown > 0 && (
                <div className="flex items-center gap-2 rounded-xl px-4 py-3 md-label-large" style={{ background: "var(--md-warning-container)", color: "#3e2e00", border: "1px solid var(--md-warning)" }}>
                  <Clock className="h-4 w-4 shrink-0" style={{ color: "var(--md-warning)" }} />
                  Please wait {cooldown} seconds before sending another message.
                </div>
              )}

              <div>
                <label htmlFor="name" className="mb-1.5 block md-label-large" style={{ color: "var(--md-on-surface)" }}>
                  Full Name <span style={{ color: "var(--md-error)" }}>*</span>
                </label>
                <div className="md-text-field">
                  <input
                    id="name"
                    name="name"
                    required
                    maxLength={200}
                    disabled={isDisabled}
                    placeholder=" "
                    className="disabled:cursor-not-allowed disabled:opacity-50"
                  />
                  <label>Enter your full name</label>
                </div>
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block md-label-large" style={{ color: "var(--md-on-surface)" }}>
                  Email Address
                </label>
                <div className="md-text-field">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    disabled={isDisabled}
                    placeholder=" "
                    className="disabled:cursor-not-allowed disabled:opacity-50"
                  />
                  <label>Enter your email address</label>
                </div>
              </div>

              <div>
                <label htmlFor="class" className="mb-1.5 block md-label-large" style={{ color: "var(--md-on-surface)" }}>
                  Class
                </label>
                <div className="md-text-field">
                  <select id="class" name="class" disabled={isDisabled} className="disabled:cursor-not-allowed disabled:opacity-50">
                    <option value="">Select your class</option>
                    <option value="11">Class 11</option>
                    <option value="12">Class 12</option>
                  </select>
                  <label>Class</label>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block md-label-large" style={{ color: "var(--md-on-surface)" }}>
                  Message/Comment <span style={{ color: "var(--md-error)" }}>*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  maxLength={5000}
                  rows={5}
                  disabled={isDisabled}
                  placeholder="Write your message here..."
                  className="w-full rounded-xl border px-4 py-3 md-body-medium outline-none transition-all disabled:cursor-not-allowed disabled:opacity-50"
                  style={{ borderColor: "var(--md-outline)", background: "var(--md-surface)", color: "var(--md-on-surface)" }}
                />
              </div>

              <button
                type="submit"
                disabled={isDisabled}
                className="md-btn md-btn-filled w-full"
                style={{ height: 48, boxShadow: "var(--md-elevation-2)" }}
              >
                {isPending ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Sending…
                  </>
                ) : cooldown > 0 ? (
                  <>
                    <Clock className="h-4 w-4" />
                    Wait {cooldown}s
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Internal Links */}
        <section className="mt-8 md-card md-card-filled p-5">
          <h2 className="md-title-medium" style={{ color: "var(--md-on-surface)" }}>Explore NEB Notes</h2>
          <div className="mt-3 flex flex-wrap gap-3">
            <Link href="/classes" className="md-btn md-btn-text" style={{ height: 32, padding: "0 8px" }}>Browse All Classes →</Link>
            <Link href="/about" className="md-btn md-btn-text" style={{ height: 32, padding: "0 8px" }}>About Us →</Link>
            <Link href="/privacy" className="md-btn md-btn-text" style={{ height: 32, padding: "0 8px" }}>Privacy Policy →</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
