"use client";

import type { Metadata } from "next";
import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Contact Us
      </h1>

      <div className="space-y-6 text-[15px] leading-relaxed text-muted-foreground">
        <p>
          On the journey of providing resourceful insights and making life
          easier for students we have dedicated our time to provide as many
          resources and values. We welcome your opinion, feedback, suggestions
          and obviously help too. And also we are ready to talk about
          collaborations, hand to hand movements and your possible help. Please
          kindly fill the form and we will get back to you as soon as possible.
        </p>

        {submitted ? (
          <div className="rounded-xl border border-success/40 bg-success/10 p-6 text-center">
            <p className="text-lg font-bold text-success">Thank you!</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Your message has been received. We will get back to you as soon as
              possible.
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-5 rounded-xl border bg-[#f9f9f9] p-6 dark:bg-card sm:p-8"
          >
            <div>
              <label
                htmlFor="name"
                className="mb-1.5 block text-sm font-bold text-foreground"
              >
                Full Name *
              </label>
              <input
                id="name"
                name="name"
                required
                className="w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 dark:bg-background"
                placeholder="Enter your full name"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-bold text-foreground"
              >
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 dark:bg-background"
                placeholder="Enter your email address"
              />
            </div>
            <div>
              <label
                htmlFor="class"
                className="mb-1.5 block text-sm font-bold text-foreground"
              >
                Class
              </label>
              <select
                id="class"
                name="class"
                className="w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 dark:bg-background"
              >
                <option value="">Select your class</option>
                <option value="11">Class 11</option>
                <option value="12">Class 12</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block text-sm font-bold text-foreground"
              >
                Message / Comment *
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 dark:bg-background"
                placeholder="Write your message, feedback, or suggestion here..."
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground shadow-md shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-lg"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
