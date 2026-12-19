import { useRef } from "react";
import {
  Code2,
  Database,
  PanelsTopLeft,
  Server,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

type SkillStatus = "using" | "familiar" | "learning" | "exploring";

interface Technology {
  name: string;
  status: SkillStatus;
}

interface SkillCategory {
  title: string;
  icon: LucideIcon;
  note?: string;
  technologies: Technology[];
}

function TechnologyIcon({ name }: { name: string }) {
  const iconLabel = name.toLowerCase();

  if (iconLabel.includes("react")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="1.4">
          <ellipse cx="12" cy="12" rx="10" ry="4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        </g>
        <circle cx="12" cy="12" r="1.7" fill="currentColor" />
      </svg>
    );
  }

  if (iconLabel === "scss") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 17.5c2.2 2.4 7.2 3.2 11.2 1.2 3.1-1.5 3.6-4.9 1.2-6.7-1.7-1.3-5.2-1.5-5.2-3.4 0-1.3 1.6-2.1 3.7-1.7 1.9.3 3.3 1.3 4.1 2.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <text x="12" y="12" textAnchor="middle" fill="currentColor" fontSize="7" fontWeight="800">S</text>
      </svg>
    );
  }

  if (iconLabel === "motion") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 17V7l5 10V7l5 10V7l6 10V7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      </svg>
    );
  }

  if (iconLabel.includes("node")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m12 2 8.2 4.7v10.6L12 22l-8.2-4.7V6.7Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8.2 15.6V8.4l7.6 7.2V8.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (iconLabel.includes("express")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2.5" y="4.5" width="19" height="15" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7 15V9m-3 3h6m3-3 5 6m0-6-5 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (iconLabel.includes("supabase")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13.2 2.5 3.8 14h7l-.2 7.5 9.6-12.1h-7Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      </svg>
    );
  }

  if (iconLabel.includes("postgres")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.5 5.2c1.6-2 5.1-2.7 8.1-1.3 3.3 1.5 4.3 5.2 2.4 8.4-1 1.7-2.6 2.6-4.1 2.8.1 2.1-.2 4.2-1.5 5.2-1.2-.2-1.9-1.3-1.9-3.1-1.7.1-3.1-.6-3.8-2.1-1-2.1-.7-7.9.8-9.9Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="10.2" cy="8.1" r=".8" fill="currentColor" />
        <circle cx="14.4" cy="8.1" r=".8" fill="currentColor" />
      </svg>
    );
  }

  if (iconLabel.includes("typescript")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7 10h7m-3.5 0v7M16.5 10v7m0-5.5c.7-1.1 3.3-1.1 3.3.7 0 2.2-3.3 1.6-3.3 3.7 0 1.5 2 1.8 3.4.8" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
      </svg>
    );
  }

  if (iconLabel.includes("javascript")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <text x="12" y="16.8" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="800">JS</text>
      </svg>
    );
  }

  if (iconLabel === "java") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 15c-2.3 1.4-1.1 3.2 4.1 3.2 4.2 0 6.2-1.4 5.2-3.1M8.7 11.8c-2.2 1.2-.8 2.8 3.6 2.8 3.7 0 5.4-1.2 4.4-2.7M10.3 8.8c1.8.7 3.6.7 5.4-.1M12.8 3.7c2.2 1.5-.4 2.5.8 3.8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (iconLabel === "vite") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 5.2 11.8 21l9.2-15.8-8.1 2.2Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="m13 3.2 2.2 5.1-3.3 1.2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    );
  }

  if (iconLabel.includes("gsap")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 17.5c3.5-1.2 4.4-8.6 8-8.6 2.5 0 2.7 4.2 5.2 4.2 1.2 0 2.1-.8 2.8-2.1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="4" cy="17.5" r="1.3" fill="currentColor" />
      </svg>
    );
  }

  if (iconLabel === "lenis") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 5v14m0-4 6-6 4 4 6-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (iconLabel.includes("lucide")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 3.5a8.5 8.5 0 0 1 8.5 8.5H12Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }

  if (iconLabel === "git") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.8 21.2 12 12 21.2 2.8 12Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="8.5" cy="12" r="1.2" fill="currentColor" />
        <circle cx="12" cy="8.5" r="1.2" fill="currentColor" />
        <circle cx="15.5" cy="12" r="1.2" fill="currentColor" />
        <path d="M9.5 12h2.1l2.7-2.7" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }

  if (iconLabel === "github") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.8c-3 .7-3.6-1.2-3.6-1.2-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.4-.3-4.9-1.2-4.9-5.4 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.4.1-3 0 0 .9-.3 3.1 1.1a10.7 10.7 0 0 1 5.6 0c2.2-1.4 3.1-1.1 3.1-1.1.6 1.6.2 2.7.1 3 .7.8 1.1 1.8 1.1 3 0 4.2-2.5 5.1-4.9 5.4.4.3.7 1 .7 2v3c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5Z" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
    );
  }

  if (iconLabel === "vs code") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m3 5 12-2v18L3 19l12-7Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="m15 5 6-2v18l-6-2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    );
  }

  if (iconLabel === "docker") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 14h18c-.5 4.2-3.8 6-7.5 6H9.2C5.4 20 3.2 17.6 3 14Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 11V8m3 3V7m3 4V7m3 4v-3M3 14h18" fill="none" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const categories: SkillCategory[] = [
  {
    title: "Frontend",
    icon: PanelsTopLeft,
    technologies: [
      { name: "React", status: "using" },
      { name: "SCSS", status: "using" },
      { name: "Motion", status: "familiar" },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    technologies: [
      { name: "Node.js", status: "exploring" },
      { name: "Express", status: "learning" },
    ],
  },
  {
    title: "Database",
    icon: Database,
    technologies: [
      { name: "Supabase", status: "familiar" },
      { name: "PostgreSQL", status: "learning" },
    ],
  },
  {
    title: "Programming languages",
    icon: Code2,
    technologies: [
      { name: "TypeScript", status: "using" },
      { name: "JavaScript", status: "familiar" },
      { name: "Java", status: "familiar" },
    ],
  },
  {
    title: "Tools & workflow",
    icon: Wrench,
    technologies: [
      { name: "Vite", status: "using" },
      { name: "GSAP", status: "using" },
      { name: "ScrollTrigger", status: "using" },
      { name: "Lenis", status: "familiar" },
      { name: "Lucide React", status: "using" },
      { name: "Git", status: "familiar" },
      { name: "GitHub", status: "familiar" },
      { name: "VS Code", status: "using" },
      { name: "Docker", status: "exploring" },
    ],
  },
];

const statusLabels: Record<SkillStatus, string> = {
  using: "Currently Using",
  familiar: "Familiar With",
  learning: "Currently Learning",
  exploring: "Exploring",
};

function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef, 0.06);

  return (
    <section
      className="skills"
      id="skills"
      ref={sectionRef}
      aria-labelledby="skills-title"
    >
      <div className="skills__inner">
        <header className="skills__header" data-reveal>
          <div>
            <p className="eyebrow skills__eyebrow">
              <span className="skills__marker" aria-hidden="true" />
              Tech stack
            </p>
            <h2 className="skills__title" id="skills-title">
              Tools in use.
              <br />
              Skills in <em>progress.</em>
            </h2>
          </div>

          <div
            className="skills__legend"
            role="group"
            aria-label="Technology familiarity"
          >
            <p className="skills__legend-title">A practical snapshot, not a rating.</p>
            <ul>
              <li>
                <span
                  className="skills__status-dot skills__status-dot--using"
                  aria-hidden="true"
                />
                Currently Using
              </li>
              <li>
                <span
                  className="skills__status-dot skills__status-dot--familiar"
                  aria-hidden="true"
                />
                Familiar With
              </li>
              <li>
                <span
                  className="skills__status-dot skills__status-dot--learning"
                  aria-hidden="true"
                />
                Currently Learning
              </li>
              <li>
                <span
                  className="skills__status-dot skills__status-dot--exploring"
                  aria-hidden="true"
                />
                Exploring
              </li>
            </ul>
          </div>
        </header>

        <div className="skills__grid">
          {categories.map((category) => {
            const CategoryIcon = category.icon;

            return (
              <article
                className="skills-card"
                data-reveal
                key={category.title}
              >
                <div className="skills-card__topline">
                  <span className="skills-card__category-icon" aria-hidden="true">
                    <CategoryIcon size={21} strokeWidth={1.6} />
                  </span>
                </div>

                <h3 className="skills-card__title">{category.title}</h3>

                <ul
                  className={`skills-card__technologies ${
                    category.title === "Tools & workflow"
                      ? "skills-card__technologies--workflow"
                      : ""
                  }`}
                >
                  {category.technologies.map((technology) => (
                    <li
                      className="skills-card__technology"
                      key={technology.name}
                    >
                      <span className="skills-card__identity">
                        <span className="skills-card__tech-icon">
                          <TechnologyIcon name={technology.name} />
                        </span>
                        <span className="skills-card__name">
                          {technology.name}
                        </span>
                      </span>
                      <span
                        className={`skills-card__status skills-card__status--${technology.status}`}
                      >
                        <span className="skills__status-dot" aria-hidden="true" />
                        {statusLabels[technology.status]}
                      </span>
                    </li>
                  ))}
                </ul>

                {category.note && (
                  <p className="skills-card__note">{category.note}</p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
