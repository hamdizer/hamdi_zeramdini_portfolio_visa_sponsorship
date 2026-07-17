import type { ProjectTypes } from "@/data/data";

type ProjectsSectionProps = {
  projects: ProjectTypes[];
};

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <article key={project.id} className="project-card">
          <div className="project-card__head">
            <span className="project-pill">{project.status}</span>
          </div>

          {project.imageUrl ? (
            <div className="project-card__media">
              <img src={project.imageUrl} alt={project.title} />
            </div>
          ) : null}

          <h3 className="project-card__title">{project.title}</h3>
          <p className="project-card__desc">{project.description}</p>

          <div className="project-card__stack">
            {project.technologies.map((tech) => (
              <span key={tech} className="stack-pill">
                {tech}
              </span>
            ))}
          </div>

          <div className="project-card__actions">
            {project.projectLink ? (
              <a
                href={project.projectLink}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost project-btn"
              >
                View project
              </a>
            ) : null}
            {project.githubLink ? (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noreferrer"
                className="btn-main project-btn"
              >
                GitHub
              </a>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}
