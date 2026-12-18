import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  image?: string;
  imageAlt?: string;
  links?: ProjectLink[];
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article
      className="project-card"
      aria-labelledby={`${project.id}-title`}
      data-reveal
    >
      <div
        className="project-card__visual"
        data-image-reveal
        role={project.image ? undefined : "img"}
        aria-label={
          project.image
            ? undefined
            : `${project.title} editorial cover. Actual application screenshots are not yet available.`
        }
      >
        {project.image ? (
          <img
            className="project-card__image"
            src={project.image}
            alt={project.imageAlt ?? `${project.title} application`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="project-card__cover" aria-hidden="true">
            <div className="project-card__cover-top">
              <span>BCC / DIGITAL SYSTEMS</span>
              <span>PROJECT {String(index + 1).padStart(2, "0")}</span>
            </div>
            <div className="project-card__monogram">
              <span>B</span>
              <span className="project-card__monogram-accent">C</span>
              <span>C</span>
            </div>
            <div className="project-card__cover-bottom">
              <span>Binalatongan Community College</span>
              <span>EDITORIAL COVER / SCREENSHOTS PENDING</span>
            </div>
            <span className="project-card__cover-rule" />
          </div>
        )}
      </div>

      <div className="project-card__content">
        <div className="project-card__eyebrow">
          <span>PROJECT {String(index + 1).padStart(2, "0")}</span>
          <span>SCHOOL MANAGEMENT SYSTEM</span>
        </div>

        <h3 className="project-card__title" id={`${project.id}-title`}>
          {project.title}
        </h3>
        <p className="project-card__description">{project.description}</p>

        <ul className="project-card__technologies" aria-label="Technologies">
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>

        {project.links && project.links.length > 0 && (
          <div className="project-card__links">
            {project.links.map((link) => (
              <motion.a
                href={link.href}
                key={link.label}
                rel={link.external ? "noreferrer" : undefined}
                target={link.external ? "_blank" : undefined}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
              >
                {link.label}
                <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.8} />
              </motion.a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
