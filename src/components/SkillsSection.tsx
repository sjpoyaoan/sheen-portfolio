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

type SkillStatus = "using" | "familiar" | "learning";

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
    note: "Building backend foundations; no specific framework is listed yet.",
    technologies: [{ name: "Backend development", status: "learning" }],
  },
  {
    title: "Database",
    icon: Database,
    note: "Developing database skills; no specific database engine is listed yet.",
    technologies: [{ name: "Database management", status: "learning" }],
  },
  {
    title: "Programming languages",
    icon: Code2,
    technologies: [
      { name: "TypeScript", status: "using" },
      { name: "JavaScript", status: "familiar" },
    ],
  },
  {
    title: "Tools & workflow",
    icon: Wrench,
    technologies: [
      { name: "Vite", status: "using" },
      { name: "GSAP + ScrollTrigger", status: "using" },
      { name: "Lucide React", status: "using" },
      { name: "Lenis", status: "familiar" },
    ],
  },
];

const statusLabels: Record<SkillStatus, string> = {
  using: "Currently using",
  familiar: "Familiar with",
  learning: "Currently learning",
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
              03 / Tech stack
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
                Currently using
              </li>
              <li>
                <span
                  className="skills__status-dot skills__status-dot--familiar"
                  aria-hidden="true"
                />
                Familiar with
              </li>
              <li>
                <span
                  className="skills__status-dot skills__status-dot--learning"
                  aria-hidden="true"
                />
                Currently learning
              </li>
            </ul>
          </div>
        </header>

        <div className="skills__grid">
          {categories.map((category, index) => {
            const CategoryIcon = category.icon;

            return (
              <article
                className="skills-card"
                data-reveal
                key={category.title}
              >
                <div className="skills-card__topline">
                  <span className="skills-card__index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <CategoryIcon
                    aria-hidden="true"
                    className="skills-card__icon"
                    size={21}
                    strokeWidth={1.6}
                  />
                </div>

                <h3 className="skills-card__title">{category.title}</h3>

                <ul className="skills-card__technologies">
                  {category.technologies.map((technology) => (
                    <li
                      className="skills-card__technology"
                      key={technology.name}
                    >
                      <span className="skills-card__name">
                        {technology.name}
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
