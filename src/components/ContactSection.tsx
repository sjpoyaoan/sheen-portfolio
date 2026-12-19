import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { useRef } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

type SocialPlatform =
  | "github"
  | "linkedin"
  | "facebook"
  | "gmail"
  | "instagram"
  | "tiktok";

const socialLinks: {
  label: string;
  href: string;
  platform: SocialPlatform;
  external: boolean;
}[] = [
  {
    label: "GitHub",
    href: "https://github.com/sjpoyaoan",
    platform: "github",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sheen-poyaoan-684a393b4/",
    platform: "linkedin",
    external: true,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/sheen.poyaoan",
    platform: "facebook",
    external: true,
  },
  {
    label: "Gmail",
    href: "mailto:sheenpoyaoan@gmail.com",
    platform: "gmail",
    external: false,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/_.shnpyn/",
    platform: "instagram",
    external: true,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@shn_poyaoan?lang=en",
    platform: "tiktok",
    external: true,
  },
];

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.11.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.305-5.467-1.333-5.467-5.93 0-1.31.47-2.38 1.235-3.22-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23.956-.266 1.98-.4 3-.405 1.02.005 2.045.14 3 .405 2.29-1.552 3.296-1.23 3.296-1.23.654 1.653.243 2.874.12 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.807 5.62-5.48 5.92.43.37.814 1.102.814 2.222 0 1.604-.014 2.896-.014 3.29 0 .32.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4.5 8.5h3v11h-3zM6 3.5a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5zM10 8.5h2.9V10c.4-.8 1.5-1.8 3.4-1.8 3.2 0 3.8 2.1 3.8 5v6.3h-3v-5.6c0-1.35-.25-2.85-1.9-2.85s-2.2 1.3-2.2 2.75v5.7h-3z" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M13.4 21v-8.2h2.8l.42-3.2H13.4V7.56c0-.93.26-1.56 1.6-1.56h1.7V3.14c-.3-.04-1.36-.14-2.58-.14-2.55 0-4.3 1.55-4.3 4.4v2.2H7v3.2h2.82V21h3.58Z" />
        </svg>
      );
    case "gmail":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819v-9.148L12 18.5l-6.545-6.646v9.148H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.035 2.32-3.178 3.927-1.934L12 9.818l8.073-6.295C21.68 2.279 24 3.422 24 5.457Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5.2" />
          <circle cx="12" cy="12" r="4.1" />
          <circle className="contact__social-icon-dot" cx="17.7" cy="6.5" r="1" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M12.525.02c1.31-.02 2.62-.01 3.93-.02.08 2.58 1.14 5.12 3.07 6.83 1.93 1.87 4.44 2.75 6.96 2.75v4.32c-2.32-.07-4.65-.64-6.66-1.77-.7-.4-1.37-.87-2.04-1.34-.01 3.93.01 7.87-.02 11.8-.1 1.88-.74 3.75-1.91 5.24-1.89 2.45-5.18 3.74-8.24 3.24-3.06-.5-5.72-2.76-6.69-5.7-1.01-2.98-.25-6.52 1.92-8.73 2.23-2.3 5.7-3.16 8.8-2.28.03 1.58.02 3.16.02 4.74-1.76-.57-3.83-.41-5.17.87-.95.86-1.4 2.22-1.16 3.48.2 1.37 1.24 2.57 2.57 2.97 1.33.4 2.85.02 3.8-.98.64-.67 1.02-1.6 1.02-2.53.04-4.96.02-9.92.02-14.88z" />
        </svg>
      );
  }
}

function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef);

  return (
    <section
      className="contact"
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-title"
    >
      <div className="contact__inner" data-reveal>
        <p className="eyebrow contact__eyebrow">
          <span className="contact__marker" aria-hidden="true" />
          Let&apos;s connect
        </p>
        <h2 className="contact__title" id="contact-title">
          Have an idea?
          <br />
          <em>Let&apos;s talk.</em>
        </h2>
        <motion.a
          className="button button--accent contact__action"
          href="mailto:sheenpoyaoan@gmail.com"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          <span>sheenpoyaoan@gmail.com</span>
          <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.8} />
        </motion.a>

        <div className="contact__social">
          <div className="contact__social-copy">
            <p className="eyebrow contact__social-eyebrow">Find me elsewhere</p>
            <h3 className="contact__social-title">Let&apos;s connect.</h3>
          </div>
          <nav className="contact__social-links" aria-label="Social media links">
            {socialLinks.map(({ label, href, platform, external }) => (
              <a
                className="contact__social-link"
                href={href}
                key={platform}
                aria-label={label}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
              >
                <SocialIcon platform={platform} />
                <span className="contact__social-tooltip" aria-hidden="true">
                  {label}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </div>

      <footer className="site-footer">
        <p>Sheen Poyaoan</p>
        <p>BSIT Student / Aspiring Full-Stack Developer</p>
        <a href="#home">Back to top</a>
      </footer>
    </section>
  );
}

export default ContactSection;
