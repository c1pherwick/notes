import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        About Us
      </h1>

      <div className="space-y-6 text-[15px] leading-relaxed text-muted-foreground">
        <p>
          NEB Plus 2 Notes is a trusted resource site, a learning platform with
          educational and learning resources for students studying in Class 11
          and 12 in Nepal. This site is all about providing quality and updated
          notes based on the latest curriculum issued by the National Educational
          Board (NEB).
        </p>

        <div className="rounded-xl border bg-[#f9f9f9] p-6 dark:bg-card">
          <h2 className="mb-3 text-lg font-bold text-foreground">
            Why was this site founded?
          </h2>
          <p className="text-muted-foreground">
            The main goal of this site is to provide free and quality
            educational resources and to improve the current educational method.
            NEB Plus 2 Notes is founded to provide easier access to quality
            notes so that it helps reduce feelings of frustration, or boredom
            that students may struggle with in a classroom setting.
          </p>
        </div>

        <p>
          Textbooks alone can&apos;t quench the learning thirst of students. They need
          extra but authentic and reliable sources to be helped. Easy
          availability of materials online makes their study easier and handy.
          Students sometimes face problems while surfing different sites online
          in search of particular study materials. It is true that all internet
          contents aren&apos;t useful for them. Moreover, learners can&apos;t choose the
          right items easily according to their need. This site is such a
          platform where a reader can find himself or herself comfortable and
          relaxed. The aim of this blog is to make readers own an easy access to
          online study materials.
        </p>

        <p>
          This site was officially founded in February 2022. Since then, we are
          continuously providing notes/solutions for Compulsory English and
          Nepali for grades 11 and 12.
        </p>

        <div className="rounded-xl border bg-[#f9f9f9] p-6 dark:bg-card">
          <h2 className="mb-3 text-lg font-bold text-foreground">Vision</h2>
          <p className="text-muted-foreground">
            The purpose of developing this site is all about providing students a
            brighter future with plenty of knowledge that is going to be useful
            for their whole life. We have seen that students get solutions from
            their respective tutors on particular subjects but they are unable to
            explore the world of education in the way they can. So here we are
            providing free and quality educational resources for all educational
            needs of students and we want to make each and every student
            independent by providing them education in the way it should be
            provided.
          </p>
        </div>

        <div className="rounded-xl border bg-[#f9f9f9] p-6 dark:bg-card">
          <h2 className="mb-3 text-lg font-bold text-foreground">
            Future Goals
          </h2>
          <ul className="space-y-2 text-muted-foreground">
            <li>• Provide free, variety and best contents for e-learning.</li>
            <li>
              • Create a platform where every component of education merges.
            </li>
            <li>
              • Provide multiple resources for teachers and students to teach and
              learn.
            </li>
            <li>
              • Provide freedom to the students to learn whatever they want,
              wherever they are and however they want.
            </li>
            <li>
              • Share and forward ideas to enhance the learning experience.
            </li>
            <li>
              • Make readers own an easy access to online study materials.
            </li>
          </ul>
        </div>

        <div className="rounded-xl border bg-[#f9f9f9] p-6 dark:bg-card">
          <h2 className="mb-3 text-lg font-bold text-foreground">Conclusion</h2>
          <p className="text-muted-foreground">
            In case you need something which is not uploaded on this website and
            you fail to get it from other educational websites, please inform us,
            we will try to provide the same within 48 hours. We are working to
            help, not to irritate the students, parents and teachers, so if you
            find any difficulty in getting contents, please specify us, we will
            try to resolve it.
          </p>
          <p className="mt-3 text-muted-foreground">
            Also, if you have any doubt, suggestions or feedback about our
            services, then please feel free to contact us. You can contact us
            from the{" "}
            <a href="/contact" className="font-semibold text-primary hover:underline">
              Contact Page
            </a>
            . We will be happy to read your feedback and suggestions.
          </p>
          <p className="mt-3 text-muted-foreground">
            Additionally, you can also check our{" "}
            <a href="/privacy" className="font-semibold text-primary hover:underline">
              Privacy Policy
            </a>{" "}
            if you want to know about how we may use your data generated from
            visiting this website.
          </p>
        </div>
      </div>
    </div>
  );
}
