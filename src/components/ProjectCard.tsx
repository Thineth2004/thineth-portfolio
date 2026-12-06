
import {
  ArrowUpRight,
  Sparkles,
  Code2,
  Layers3,
} from "lucide-react";

import type { Project } from "../data/projects";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export default function ProjectCard({
  project,
  featured = false,
}: ProjectCardProps) {
  const getIcon = () => {
    if (project.id === 1) return <Sparkles size={22} />;
    if (project.id === 2) return <Layers3 size={22} />;
    return <Code2 size={22} />;
  };

  return (
    <article
      className={`project-card ${featured ? "featured-project" : ""}`}
    >
      <div className="project-card-top">
        <div className="project-icon">{getIcon()}</div>

        <span className="project-status">
          {project.status}
        </span>
      </div>

      <div className="project-category">
        {project.category}
      </div>

      <h3>{project.title}</h3>

      <p className="project-description">
        {project.description}
      </p>

      <div className="project-highlights">
        {project.highlights.map((highlight) => (
          <div key={highlight} className="project-highlight">
            <span className="highlight-dot" />
            {highlight}
          </div>
        ))}
      </div>

      <div className="project-tech">
        {project.technologies.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>

      <div className="project-card-footer">
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="project-github"
        >
          <Code2 size={16} />
          View Repository
          <ArrowUpRight size={15} />
        </a>

        <span className="project-number">
          0{project.id}
        </span>
      </div>
    </article>
  );
}
