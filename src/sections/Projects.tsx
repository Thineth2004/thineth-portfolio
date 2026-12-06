
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  const featuredProject = projects.find(
    (project) => project.featured
  );

  const otherProjects = projects.filter(
    (project) => !project.featured
  );

  return (
    <section className="projects-section" id="projects">
      <div className="section-heading">
        <div>
          <div className="section-eyebrow">
            <FolderGit2 size={15} />
            SELECTED WORK
          </div>

          <h2>
            Projects & <span>Engineering Work.</span>
          </h2>

          <p>
            A collection of applications demonstrating my
            experience in full-stack development and AI engineering.
          </p>
        </div>

        <a
          href="https://github.com/Thineth2004"
          target="_blank"
          rel="noreferrer"
          className="all-projects-link"
        >
          All Repositories
          <ArrowUpRight size={16} />
        </a>
      </div>

      {featuredProject && (
        <div className="featured-project-wrapper">
          <div className="featured-label">
            <span>✦</span>
            FEATURED PROJECT
          </div>

          <ProjectCard
            project={featuredProject}
            featured
          />
        </div>
      )}

      <div className="other-projects-grid">
        {otherProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </div>
    </section>
  );
}
