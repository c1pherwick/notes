import Link from "next/link";
import type { Metadata } from "next";
import { Info, Target, Rocket, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About NEB Notes - Free Class 11 & 12 Notes Nepal",
  description: "About NEB Notes nebnotes.tech - a trusted resource site providing free NEB notes for Class 11 & 12 students in Nepal. Founded 2022. Science, Management, Humanities.",
  keywords: ["about NEB notes", "NEB notes Nepal", "NEB Class 11", "NEB Class 12", "free NEB study materials"],
  alternates: { canonical: "https://nebnotes.tech/about" },
  openGraph: {
    title: "About NEB Notes",
    description: "Learn about NEB Notes - a free educational resource platform for NEB Class 11 & 12 students in Nepal.",
    url: "https://nebnotes.tech/about",
  },
};

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About NEB Notes",
    description: "NEB Notes is a trusted resource site and learning platform for Class 11 and 12 students in Nepal.",
    url: "https://nebnotes.tech/about",
    mainEntity: {
      "@type": "EducationalOrganization",
      name: "NEB Notes",
      foundingDate: "2022",
      url: "https://nebnotes.tech",
    },
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--md-surface)" }}>
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ borderBottom: "1px solid var(--md-outline-variant)" }}>
        <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, var(--md-primary-container) 0%, var(--md-surface) 100%)" }} />
        <div className="pointer-events-none absolute -top-10 -right-10 h-[360px] w-[360px] rounded-full" style={{ background: "radial-gradient(circle, rgba(26,115,232,0.12) 0%, transparent 70%)" }} />
        <div className="relative mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <nav className="mb-6 text-sm" style={{ color: "var(--md-on-surface-variant)" }}>
            <Link href="/" className="transition-colors hover:text-primary">Home</Link>
            <span className="mx-2">/</span>
            <span className="font-medium" style={{ color: "var(--md-on-surface)" }}>About</span>
          </nav>
          <div className="flex items-center gap-4">
            <span className="md-stat-card-icon" style={{ background: "var(--md-primary-container)", color: "var(--md-on-primary-container)" }}>
              <Info className="h-6 w-6" />
            </span>
            <h1 className="md-display-small sm:md-display-medium tracking-tight" style={{ color: "var(--md-on-surface)" }}>
              About <span style={{ color: "var(--md-primary)" }}>Us</span>
            </h1>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }} />

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <div className="space-y-6 md-body-large leading-relaxed" style={{ color: "var(--md-on-surface-variant)" }}>
          <p>
            NEB Plus 2 Notes is a trusted resource site, a learning platform with educational and
            learning resources for students studying in Class 11 and 12 in Nepal. This site is all
            about providing quality and updated notes based on the latest curriculum issued by the
            National Educational Board (NEB).
          </p>

          <div className="md-card md-card-elevated p-6">
            <div className="mb-3 flex items-center gap-3">
              <span className="md-stat-card-icon" style={{ background: "var(--md-primary-container)", color: "var(--md-primary)" }}>
                <Sparkles className="h-4 w-4" />
              </span>
              <h2 className="md-title-large" style={{ color: "var(--md-on-surface)" }}>Why was this site founded?</h2>
            </div>
            <p>
              The main goal of this site is to provide free and quality educational resources and
              to improve the current educational method. NEB Plus 2 Notes is founded to provide
              easier access to quality notes so that it helps reduce feelings of frustration, or
              boredom that students may struggle with in a classroom setting.
            </p>
          </div>

          <p>
            Textbooks alone can&apos;t quench the learning thirst of students. They need extra but
            authentic and reliable sources to be helped. Easy availability of materials online makes
            their study easier and handy. Students sometimes face problems while surfing different
            sites online in search of particular study materials. This site is such a platform where
            a reader can find himself or herself comfortable and relaxed.
          </p>

          <p>
            This site was officially founded in February 2022. Since then, we are continuously
            providing notes/solutions for Compulsory English and Nepali for grades 11 and 12.
          </p>

          <div className="md-card md-card-elevated p-6">
            <div className="mb-3 flex items-center gap-3">
              <span className="md-stat-card-icon" style={{ background: "var(--md-tertiary-container)", color: "var(--md-tertiary)" }}>
                <Target className="h-4 w-4" />
              </span>
              <h2 className="md-title-large" style={{ color: "var(--md-on-surface)" }}>Vision</h2>
            </div>
            <p>
              The purpose of developing this site is all about providing students a brighter future
              with plenty of knowledge that is going to be useful for their whole life. We want to
              make each and every student independent by providing them education in the way it
              should be provided.
            </p>
          </div>

          <div className="md-card md-card-elevated p-6">
            <div className="mb-3 flex items-center gap-3">
              <span className="md-stat-card-icon" style={{ background: "var(--md-secondary-container)", color: "var(--md-on-secondary-container)" }}>
                <Rocket className="h-4 w-4" />
              </span>
              <h2 className="md-title-large" style={{ color: "var(--md-on-surface)" }}>Future Goals</h2>
            </div>
            <ul className="space-y-2">
              <li>• Provide free, variety and best contents for e-learning.</li>
              <li>• Create a platform where every component of education merges.</li>
              <li>• Provide multiple resources for teachers and students to teach and learn.</li>
              <li>• Provide freedom to the students to learn whatever they want, wherever they are.</li>
              <li>• Share and forward ideas to enhance the learning experience.</li>
            </ul>
          </div>

          <div className="md-card md-card-elevated p-6">
            <div className="mb-3 flex items-center gap-3">
              <span className="md-stat-card-icon" style={{ background: "var(--md-warning-container)", color: "#3e2e00" }}>
                <Info className="h-4 w-4" />
              </span>
              <h2 className="md-title-large" style={{ color: "var(--md-on-surface)" }}>Conclusion</h2>
            </div>
            <p>
              In case you need something which is not uploaded on this website and you fail to get
              it from other educational websites, please inform us, we will try to provide the same
              within 48 hours. We are working to help, not to irritate the students, parents and
              teachers, so if you find any difficulty in getting contents, please specify us, we
              will try to resolve it.
            </p>
            <p className="mt-3">
              Also, if you have any doubt, suggestions or feedback about our services, then please
              feel free to{" "}
              <Link href="/contact" className="font-bold hover:underline" style={{ color: "var(--md-primary)" }}>
                contact us
              </Link>
              . We will be happy to read your feedback.
            </p>
          </div>
        </div>

        {/* Internal Links */}
        <section className="mt-8 md-card md-card-filled p-5">
          <h2 className="md-title-medium" style={{ color: "var(--md-on-surface)" }}>Explore NEB Notes</h2>
          <div className="mt-3 flex flex-wrap gap-3">
            <Link href="/classes" className="md-btn md-btn-text" style={{ height: 32, padding: "0 8px" }}>Browse All Classes →</Link>
            <Link href="/contact" className="md-btn md-btn-text" style={{ height: 32, padding: "0 8px" }}>Contact Us →</Link>
            <Link href="/privacy" className="md-btn md-btn-text" style={{ height: 32, padding: "0 8px" }}>Privacy Policy →</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
