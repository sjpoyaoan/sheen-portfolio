import { useRef } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const principles = [
  { title: "DESIGN", description: "Thoughtful interfaces" },
  { title: "DEVELOPMENT", description: "Building with purpose" },
  { title: "LEARNING", description: "Always improving" },
  { title: "MINDSET", description: "Curiosity first" },
];

function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef, 0.06);

  return (
    <section
      className="projects"
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-title"
    >
      <div className="projects__inner" id="work">
        <p className="eyebrow projects__eyebrow" data-reveal>
          A LITTLE ABOUT HOW I BUILD
        </p>

        <div className="projects__intro">
          <h2 className="projects__title" id="projects-title" data-reveal>
            I BUILD DIGITAL EXPERIENCES
            <br className="projects__desktop-break" /> THAT SOLVE{" "}
            <em>REAL PROBLEMS.</em>
          </h2>
          <p className="projects__description" data-reveal>
            I'm a BSIT student exploring the intersection of design, technology,
            and problem-solving. I enjoy turning ideas into functional,
            thoughtful, and user-friendly digital experiences.
          </p>
        </div>

        <ul className="projects__principles" aria-label="How I build">
          {principles.map((principle) => (
            <li
              className="projects__principle"
              data-reveal
              key={principle.title}
            >
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default ProjectsSection;
