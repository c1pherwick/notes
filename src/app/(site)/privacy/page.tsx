import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | NEB Notes",
  description: "Privacy Policy for NEB Notes nebnotes.tech - how we handle your data and cookies.",
  alternates: { canonical: "https://nebnotes.tech/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen" style={{ background: "var(--md-surface)" }}>
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ borderBottom: "1px solid var(--md-outline-variant)" }}>
        <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, var(--md-primary-container) 0%, var(--md-surface) 100%)" }} />
        <div className="pointer-events-none absolute -top-10 -right-10 h-[360px] w-[360px] rounded-full" style={{ background: "radial-gradient(circle, rgba(26,115,232,0.12) 0%, transparent 70%)" }} />
        <div className="relative mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-1.5 mb-4 text-sm transition-colors hover:text-primary" style={{ color: "var(--md-primary)" }}>
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
          </Link>
          <div className="flex items-center gap-4">
            <span className="md-stat-card-icon" style={{ background: "var(--md-primary-container)", color: "var(--md-on-primary-container)" }}>
              <ShieldCheck className="h-6 w-6" />
            </span>
            <h1 className="md-display-small sm:md-display-medium tracking-tight" style={{ color: "var(--md-on-surface)" }}>
              Privacy <span style={{ color: "var(--md-primary)" }}>Policy</span>
            </h1>
          </div>
          <p className="mt-3 text-sm" style={{ color: "var(--md-on-surface-variant)" }}>Last updated: August 2026</p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <div className="space-y-6 md-body-large leading-relaxed" style={{ color: "var(--md-on-surface-variant)" }}>
          <p>
            At NEB Notes, accessible from <span className="font-bold" style={{ color: "var(--md-on-surface)" }}>nebnotes.tech</span>, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by NEB Notes and how we use it.
          </p>

          <div className="md-card md-card-elevated p-6">
            <h2 className="mb-3 md-title-large" style={{ color: "var(--md-on-surface)" }}>Consent</h2>
            <p>By using our website, you hereby consent to our Privacy Policy and agree to its terms.</p>
          </div>

          <div className="md-card md-card-elevated p-6">
            <h2 className="mb-3 md-title-large" style={{ color: "var(--md-on-surface)" }}>Information we collect</h2>
            <p>The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information.</p>
            <p className="mt-2">If you contact us directly, we may receive additional information about you such as your name, email address, phone number, the contents of the message and/or attachments you may send us, and any other information you may choose to provide.</p>
          </div>

          <div className="md-card md-card-elevated p-6">
            <h2 className="mb-3 md-title-large" style={{ color: "var(--md-on-surface)" }}>How we use your information</h2>
            <p>We use the information we collect in various ways, including to:</p>
            <ul className="mt-3 space-y-2">
              <li>• Provide, operate, and maintain our website</li>
              <li>• Improve, personalize, and expand our website</li>
              <li>• Understand and analyze how you use our website</li>
              <li>• Develop new products, services, features, and functionality</li>
              <li>• Communicate with you for customer service and updates</li>
              <li>• Send you emails</li>
              <li>• Find and prevent fraud</li>
            </ul>
          </div>

          {/* Cookies Section */}
          <div className="md-card md-card-elevated p-6">
            <div className="mb-3 flex items-center gap-3">
              <span className="md-stat-card-icon" style={{ background: "var(--md-tertiary-container)", color: "var(--md-tertiary)" }}>
                <ShieldCheck className="h-4 w-4" />
              </span>
              <h2 className="md-title-large" style={{ color: "var(--md-on-surface)" }}>Cookies and Web Beacons</h2>
            </div>
            <p>Like any other website, NEB Notes uses cookies. Cookies are small text files that are placed on your computer by websites that you visit. They are widely used to make websites work more efficiently and to provide information to the owners of the site.</p>

            <h3 className="mt-4 mb-2 md-title-medium" style={{ color: "var(--md-on-surface)" }}>How We Use Cookies</h3>
            <p>We use cookies for the following purposes:</p>
            <ul className="mt-2 space-y-2">
              <li>• <span className="font-bold" style={{ color: "var(--md-on-surface)" }}>Strictly Necessary Cookies:</span> These cookies are essential for the website to function properly. They enable basic features like page navigation and access to secure areas. The website cannot function properly without these cookies.</li>
              <li>• <span className="font-bold" style={{ color: "var(--md-on-surface)" }}>Analytics Cookies:</span> We use Google Analytics cookies to understand how visitors interact with our website. These cookies help us understand which pages are visited most often, how users navigate the site, and if users encounter errors. All data collected is anonymous and aggregated.</li>
              <li>• <span className="font-bold" style={{ color: "var(--md-on-surface)" }}>Advertising Cookies:</span> We use Google AdSense cookies to serve personalized advertisements. These cookies track users across websites and collect information to provide customized ads. Google uses cookies to serve ads based on a user&apos;s prior visits to our website or other websites.</li>
              <li>• <span className="font-bold" style={{ color: "var(--md-on-surface)" }}>Preference Cookies:</span> These cookies allow our website to remember choices you make (such as your theme preference or cookie consent choices) to provide enhanced, more personal features.</li>
            </ul>

            <h3 className="mt-4 mb-2 md-title-medium" style={{ color: "var(--md-on-surface)" }}>Specific Cookies We Use</h3>
            <div className="mt-2 overflow-x-auto rounded-xl border" style={{ borderColor: "var(--md-outline-variant)" }}>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b" style={{ borderColor: "var(--md-outline-variant)", background: "var(--md-surface-container)" }}>
                    <th className="py-3 px-4 text-left md-label-large" style={{ color: "var(--md-on-surface)" }}>Cookie</th>
                    <th className="py-3 px-4 text-left md-label-large" style={{ color: "var(--md-on-surface)" }}>Provider</th>
                    <th className="py-3 px-4 text-left md-label-large" style={{ color: "var(--md-on-surface)" }}>Purpose</th>
                    <th className="py-3 px-4 text-left md-label-large" style={{ color: "var(--md-on-surface)" }}>Duration</th>
                  </tr>
                </thead>
                <tbody style={{ color: "var(--md-on-surface-variant)" }}>
                  <tr className="border-b" style={{ borderColor: "var(--md-outline-variant)" }}>
                    <td className="py-3 px-4 font-semibold" style={{ color: "var(--md-on-surface)" }}>neb-cookie-consent</td>
                    <td className="py-3 px-4">NEB Notes</td>
                    <td className="py-3 px-4">Stores your cookie consent preferences</td>
                    <td className="py-3 px-4">1 year</td>
                  </tr>
                  <tr className="border-b" style={{ borderColor: "var(--md-outline-variant)" }}>
                    <td className="py-3 px-4 font-semibold" style={{ color: "var(--md-on-surface)" }}>neb-theme</td>
                    <td className="py-3 px-4">NEB Notes</td>
                    <td className="py-3 px-4">Remembers your light/dark mode preference</td>
                    <td className="py-3 px-4">Persistent</td>
                  </tr>
                  <tr className="border-b" style={{ borderColor: "var(--md-outline-variant)" }}>
                    <td className="py-3 px-4 font-semibold" style={{ color: "var(--md-on-surface)" }}>_ga, _ga_*</td>
                    <td className="py-3 px-4">Google Analytics</td>
                    <td className="py-3 px-4">Distinguishes unique users and tracks page views</td>
                    <td className="py-3 px-4">2 years</td>
                  </tr>
                  <tr className="border-b" style={{ borderColor: "var(--md-outline-variant)" }}>
                    <td className="py-3 px-4 font-semibold" style={{ color: "var(--md-on-surface)" }}>_gid</td>
                    <td className="py-3 px-4">Google Analytics</td>
                    <td className="py-3 px-4">Distinguishes unique users</td>
                    <td className="py-3 px-4">24 hours</td>
                  </tr>
                  <tr className="border-b" style={{ borderColor: "var(--md-outline-variant)" }}>
                    <td className="py-3 px-4 font-semibold" style={{ color: "var(--md-on-surface)" }}>_gcl_au</td>
                    <td className="py-3 px-4">Google AdSense</td>
                    <td className="py-3 px-4">Tracks ad conversions</td>
                    <td className="py-3 px-4">3 months</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold" style={{ color: "var(--md-on-surface)" }}>IDE, NID</td>
                    <td className="py-3 px-4">Google</td>
                    <td className="py-3 px-4">Serves personalized ads</td>
                    <td className="py-3 px-4">Varies</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="mt-4 mb-2 md-title-medium" style={{ color: "var(--md-on-surface)" }}>Managing Cookies</h3>
            <p>You can control and/or delete cookies as you wish. You can delete all cookies that are already on your computer and you can set most browsers to prevent them from being placed. If you do this, however, you may have to manually adjust some preferences every time you visit a site.</p>
            <p className="mt-2">You can also manage your cookie preferences at any time by clicking the cookie settings link in our website footer or by clearing your browser cookies and revisiting our site, which will trigger the cookie consent banner again.</p>

            <h3 className="mt-4 mb-2 md-title-medium" style={{ color: "var(--md-on-surface)" }}>Third-Party Cookies</h3>
            <p>Some cookies are placed by third-party services that appear on our pages. We do not control the use of these cookies. The following third parties set cookies on our site:</p>
            <ul className="mt-2 space-y-1">
              <li>• <span className="font-bold" style={{ color: "var(--md-on-surface)" }}>Google Analytics</span> — for website analytics (analytics cookies)</li>
              <li>• <span className="font-bold" style={{ color: "var(--md-on-surface)" }}>Google AdSense</span> — for serving advertisements (advertising cookies)</li>
            </ul>
          </div>

          <div className="md-card md-card-elevated p-6">
            <h2 className="mb-3 md-title-large" style={{ color: "var(--md-on-surface)" }}>Log Files</h2>
            <p>NEB Notes follows a standard procedure of using log files. The information collected includes internet protocol (IP) addresses, browser type, ISP, date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable.</p>
          </div>

          <div className="md-card md-card-elevated p-6">
            <h2 className="mb-3 md-title-large" style={{ color: "var(--md-on-surface)" }}>Google DoubleClick DART Cookie</h2>
            <p>Google is one of the third-party vendors on our site. It also uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to nebnotes.tech and other sites on the internet. However, visitors may choose to decline the use of DART cookies by visiting the Google ad and content network Privacy Policy at <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="font-bold hover:underline" style={{ color: "var(--md-primary)" }}>https://policies.google.com/technologies/ads</a>.</p>
          </div>

          <div className="md-card md-card-elevated p-6">
            <h2 className="mb-3 md-title-large" style={{ color: "var(--md-on-surface)" }}>Advertising Partners Privacy Policies</h2>
            <p>Third-party ad servers or ad networks use technologies like cookies, JavaScript, or Web Beacons that are used in their respective advertisements and links that appear on NEB Notes. They automatically receive your IP address when this occurs. These technologies are used to measure the effectiveness of their advertising campaigns and/or to personalize the advertising content that you see.</p>
            <p className="mt-2">Note that NEB Notes has no access to or control over these cookies that are used by third-party advertisers.</p>
          </div>

          <div className="md-card md-card-elevated p-6">
            <h2 className="mb-3 md-title-large" style={{ color: "var(--md-on-surface)" }}>Third Party Privacy Policies</h2>
            <p>NEB Notes&apos;s Privacy Policy does not apply to other advertisers or websites. We advise you to consult the respective Privacy Policies of these third-party ad servers for more detailed information.</p>
            <p className="mt-2">You can choose to disable cookies through your individual browser options.</p>
          </div>

          <div className="md-card md-card-elevated p-6">
            <h2 className="mb-3 md-title-large" style={{ color: "var(--md-on-surface)" }}>Children&apos;s Information</h2>
            <p>NEB Notes does not knowingly collect any Personal Identifiable Information from children under the age of 13. If you think your child provided this kind of information on our website, we strongly encourage you to contact us immediately and we will do our best efforts to promptly remove such information from our records.</p>
          </div>

          <div className="md-card md-card-elevated p-6">
            <h2 className="mb-3 md-title-large" style={{ color: "var(--md-on-surface)" }}>Contact Us</h2>
            <p>If you have any questions about our Privacy Policy, please contact us through our <a href="/contact" className="font-bold hover:underline" style={{ color: "var(--md-primary)" }}>Contact page</a>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
