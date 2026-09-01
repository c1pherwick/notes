import type { Metadata } from "next";
import "./globals.css";
import { ExternalScripts } from "@/app/_components/scripts";

const SITE = "https://nebnotes.tech";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "NEB Notes – Free Class 11 & 12 Notes, Model Questions Nepal",
    template: "%s | NEB Notes",
  },
  description:
    "Free NEB Notes for Class 11 & Class 12 students in Nepal. Quality notes, MCQs, model questions, past papers for Science, Management, Humanities. 2082 curriculum, all subjects.",
  keywords: [
    "NEB notes", "class 12 notes", "class 11 notes", "NEB class 12",
    "NEB class 11", "NEB model questions", "NEB past papers",
    "NEB science notes", "NEB management notes", "NEB English notes",
    "NEB Nepali notes", "plus 2 notes Nepal", "NEB 2082",
    "class 12 MCQs", "class 11 MCQs", "NEB study materials"
  ],
  authors: [{ name: "NEB Notes", url: SITE }],
  creator: "NEB Notes",
  publisher: "NEB Notes",
  formatDetection: { telephone: false },
  alternates: { canonical: SITE },
  openGraph: {
    type: "website",
    locale: "en_NP",
    url: SITE,
    siteName: "NEB Notes",
    title: "NEB Notes – Free Class 11 & 12 Notes, Model Questions Nepal",
    description: "Free NEB Notes for Class 12 & 11 - Science, Management, Humanities. Notes, MCQs, past papers, model questions for NEB students in Nepal.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "NEB Notes - Free Class 12 & 11 Notes Nepal" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NEB Notes – Free Class 11 & 12 Notes Nepal",
    description: "Free NEB notes for +2 Science Management Humanities - notes, MCQs, model questions",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/logo.png", sizes: "32x32", type: "image/png" },
      { url: "/logo.png", sizes: "192x192", type: "image/png" },
      { url: "/logo.png", sizes: "512x512", type: "image/png" },
      { url: "/favicon.ico", sizes: "any", type: "image/x-icon" },
    ],
    shortcut: [{ url: "/logo.png", sizes: "32x32" }],
    apple: [{ url: "/logo.png", sizes: "180x180" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "NEB Notes",
    alternateName: "NEB Plus 2 Notes",
    url: SITE,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "NEB Notes",
    alternateName: "NEB Plus 2 Notes",
    url: SITE,
    logo: `${SITE}/favicon.ico`,
    description: "Free educational resources for NEB Class 11 and 12 students in Nepal",
    foundingDate: "2022",
    sameAs: [
      "https://www.facebook.com/nebnotes",
      "https://www.instagram.com/nebnotes",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      availableLanguage: ["English", "Nepali"],
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is NEB Notes?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "NEB Notes is a free educational resource platform providing notes, MCQs, model questions, and past papers for NEB Class 11 and 12 students in Nepal.",
        },
      },
      {
        "@type": "Question",
        name: "Is NEB Notes free to use?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, NEB Notes is completely free. All notes, MCQs, model questions, and study materials are available at no cost for students.",
        },
      },
      {
        "@type": "Question",
        name: "What subjects are covered on NEB Notes?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "NEB Notes covers Compulsory English, Compulsory Nepali, and other subjects for both Class 11 and Class 12 following the NEB 2082 curriculum.",
        },
      },
      {
        "@type": "Question",
        name: "How do I find notes on NEB Notes?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Simply browse by Class, then Subject, then Chapter. Each chapter has tabs for Notes, MCQs, Important Questions, and Model Questions.",
        },
      },
    ],
  };

  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head suppressHydrationWarning>
        <link rel="icon" href="/logo.png" type="image/png" sizes="32x32" />
        <link rel="icon" href="/logo.png" type="image/png" sizes="192x192" />
        <link rel="icon" href="/logo.png" type="image/png" sizes="512x512" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/logo.png" sizes="180x180" />

        {/* Google Sans Flex via Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:opsz,wght@8..144,300;8..144,400;8..144,500;8..144,600;8..144,700;8..144,800;8..144,900&display=swap" rel="stylesheet" />

        <meta name="google-adsense-account" content="ca-pub-3110330186074798" />
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" />
        <link rel="preconnect" href="https://googleads.g.doubleclick.net" />

        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <ExternalScripts />
      </body>
    </html>
  );
}
