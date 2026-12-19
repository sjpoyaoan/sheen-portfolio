import { useRef } from "react";
import ProjectCard, { type Project } from "./ProjectCard";
import { useScrollReveal } from "../hooks/useScrollReveal";

const projects: Project[] = [
  {
    id: "bcc-school-management-system",
    title: "BCC School Management System",
    description:
      "A school management system designed for Binalatongan Community College, with features for managing school-related information and administrative workflows.",
    technologies: ["React", "TypeScript", "Vite", "Supabase", "PostgreSQL"],
  },
];

function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef, 0.08);

  return (
    <section
      className="projects"
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-title"
    >
      <div className="projects__inner" id="work">
        <header className="projects__header" data-reveal>
          <div>
            <p className="eyebrow projects__eyebrow">
              <span className="projects__marker" aria-hidden="true" />
              Selected projects
            </p>
            <h2 className="projects__title" id="projects-title">
              Built for
              <br />
              <em>real workflows.</em>
            </h2>
          </div>
          <p className="projects__intro">
            A closer look at a system designed to support the information and
            administrative workflows of a college community.
          </p>
        </header>

        <div className="projects__list">
          {projects.map((project, index) => (
            <ProjectCard
              index={index}
              key={project.id}
              project={project}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
