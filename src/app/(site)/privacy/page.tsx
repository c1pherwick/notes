import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Privacy Policy
      </h1>

      <div className="space-y-6 text-[15px] leading-relaxed text-muted-foreground">
        <p>
          At NEB Plus 2 Notes, accessible from{" "}
          <span className="font-semibold text-foreground">
            nebplus2notes.com
          </span>
          , one of our main priorities is the privacy of our visitors. This
          Privacy Policy document contains types of information that is collected
          and recorded by NEB Plus 2 Notes and how we use it.
        </p>

        <p>
          If you have additional questions or require more information about our
          Privacy Policy, do not hesitate to contact us.
        </p>

        <p>
          This Privacy Policy applies only to our online activities and is valid
          for visitors to our website with regards to the information that they
          shared and/or collected in NEB Plus 2 Notes. This policy is not
          applicable to any information collected offline or via channels other
          than this website.
        </p>

        <div className="rounded-xl border bg-[#f9f9f9] p-6 dark:bg-card">
          <h2 className="mb-3 text-lg font-bold text-foreground">Consent</h2>
          <p className="text-muted-foreground">
            By using our website, you hereby consent to our Privacy Policy and
            agree to its terms.
          </p>
        </div>

        <div className="rounded-xl border bg-[#f9f9f9] p-6 dark:bg-card">
          <h2 className="mb-3 text-lg font-bold text-foreground">
            Information we collect
          </h2>
          <p className="text-muted-foreground">
            The personal information that you are asked to provide, and the
            reasons why you are asked to provide it, will be made clear to you at
            the point we ask you to provide your personal information.
          </p>
          <p className="mt-3 text-muted-foreground">
            If you contact us directly, we may receive additional information
            about you such as your name, email address, phone number, the
            contents of the message and/or attachments you may send us, and any
            other information you may choose to provide.
          </p>
        </div>

        <div className="rounded-xl border bg-[#f9f9f9] p-6 dark:bg-card">
          <h2 className="mb-3 text-lg font-bold text-foreground">
            How we use your information
          </h2>
          <p className="text-muted-foreground">
            We use the information we collect in various ways, including to:
          </p>
          <ul className="mt-3 space-y-2 text-muted-foreground">
            <li>• Provide, operate, and maintain our website</li>
            <li>• Improve, personalize, and expand our website</li>
            <li>
              • Understand and analyze how you use our website
            </li>
            <li>
              • Develop new products, services, features, and functionality
            </li>
            <li>
              • Communicate with you, either directly or through one of our
              partners, including for customer service, to provide you with
              updates and other information relating to the website, and for
              marketing and promotional purposes
            </li>
            <li>• Send you emails</li>
            <li>• Find and prevent fraud</li>
          </ul>
        </div>

        <div className="rounded-xl border bg-[#f9f9f9] p-6 dark:bg-card">
          <h2 className="mb-3 text-lg font-bold text-foreground">Log Files</h2>
          <p className="text-muted-foreground">
            NEB Plus 2 Notes follows a standard procedure of using log files.
            These files log visitors when they visit websites. All hosting
            companies do this and a part of hosting services&apos; analytics. The
            information collected by log files include internet protocol (IP)
            addresses, browser type, Internet Service Provider (ISP), date and
            time stamp, referring/exit pages, and possibly the number of clicks.
            These are not linked to any information that is personally
            identifiable. The purpose of the information is for analyzing trends,
            administering the site, tracking users&apos; movement on the website, and
            gathering demographic information.
          </p>
        </div>

        <div className="rounded-xl border bg-[#f9f9f9] p-6 dark:bg-card">
          <h2 className="mb-3 text-lg font-bold text-foreground">
            Advertising Partners Privacy Policies
          </h2>
          <p className="text-muted-foreground">
            Third-party ad servers or ad networks use technologies like cookies,
            JavaScript, or Web Beacons that are used in their respective
            advertisements and links that appear on NEB Plus 2 Notes, which are
            sent directly to users&apos; browser. They automatically receive your IP
            address when this occurs. These technologies are used to measure the
            effectiveness of their advertising campaigns and/or to personalize
            the advertising content that you see on websites that you visit.
          </p>
          <p className="mt-3 text-muted-foreground">
            Note that NEB Plus 2 Notes has no access to or control over these
            cookies that are used by third-party advertisers.
          </p>
        </div>

        <div className="rounded-xl border bg-[#f9f9f9] p-6 dark:bg-card">
          <h2 className="mb-3 text-lg font-bold text-foreground">
            Third Party Privacy Policies
          </h2>
          <p className="text-muted-foreground">
            NEB Plus 2 Notes&apos;s Privacy Policy does not apply to other
            advertisers or websites. Thus, we are advising you to consult the
            respective Privacy Policies of these third-party ad servers for more
            detailed information. It may include their practices and instructions
            about how to opt-out of certain options.
          </p>
          <p className="mt-3 text-muted-foreground">
            You can choose to disable cookies through your individual browser
            options.
          </p>
        </div>

        <div className="rounded-xl border bg-[#f9f9f9] p-6 dark:bg-card">
          <h2 className="mb-3 text-lg font-bold text-foreground">
            Children&apos;s Information
          </h2>
          <p className="text-muted-foreground">
            NEB Plus 2 Notes does not knowingly collect any Personal Identifiable
            Information from children under the age of 13. If you think that
            your child provided this kind of information on our website, we
            strongly encourage you to contact us immediately and we will do our
            best efforts to promptly remove such information from our records.
          </p>
        </div>
      </div>
    </div>
  );
}
