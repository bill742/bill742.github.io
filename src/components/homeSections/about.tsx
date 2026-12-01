import { FaUser } from "react-icons/fa6";

import ContactLink from "@/components/contact-link";

const About = () => {
  return (
    <section className="section" id="about">
      <h3 className="header">
        <FaUser className="text-primary" aria-label="About Me" /> About Me
      </h3>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">
        {/* ── Left: Bio + CTA ── */}
        <div className="flex flex-col gap-6">
          <p>
            I&apos;m a front-end developer with 15+ years of building for the
            web, most recently 7 years at ASL19 shipping accessible,
            multilingual React and Next.js products in both LTR and RTL. Since
            2025 I've been building full-stack products under 742 Studios,
            including NextStarter and Corner Video.
          </p>
          <p>
            Feel free to reach out regarding a role in your organization or to
            discuss your next project.
          </p>
          <div className="pt-2">
            <ContactLink showResume={false} />
          </div>
        </div>

        {/* ── Right: Currently Working On ── */}
        <div className="flex flex-col gap-4">
          <p className="text-muted-foreground font-700 text-xs tracking-widest uppercase">
            Currently Working On
          </p>
          <ul className="flex flex-col gap-3">
            {[
              "Recently launched the open-source and Pro versions of the NextStarter app",
              "Android and iOS versions of Corner Video",
              "Adding an AI recommendation system to Corner Video ",
            ].map((item) => (
              <li
                key={item}
                className="card-hover bg-card flex items-start gap-3 p-4 text-sm"
              >
                {/* Accent dot */}
                <span
                  className="bg-primary mt-1.5 size-1.5 shrink-0"
                  aria-hidden="true"
                />
                <span className="text-muted-foreground leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

About.displayName = "About";

export default About;
