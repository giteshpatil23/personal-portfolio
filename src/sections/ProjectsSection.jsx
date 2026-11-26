import { ExternalLink, FolderGit2 } from 'lucide-react';
import { projects } from '../data/projects';
import { SectionHeader } from '../components/SectionHeader';

export function ProjectsSection() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <SectionHeader
          id="projects-heading"
          number="04"
          kicker="CASE STUDIES · PROTOTYPES & DEPLOYED TOOLS"
          title="SELECTED PROJECTS"
        />

        <div className="projects-list">
          {projects.map((project) => (
            <article key={project.id} className="project-case reveal-section">
              <div className="project-case__top">
                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <span className="pill pill--mint">{project.code}</span>
                    <span className="pill">{project.badge}</span>
                    <span className="pill">{project.status}</span>
                  </div>
                  <h3 className="project-case__name">{project.name}</h3>
                  <p className="project-case__subtitle">{project.subtitle}</p>
                </div>

                <div className="project-case__actions">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-btn link-btn--primary"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  )}
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-btn"
                    >
                      <FolderGit2 size={14} aria-hidden="true" />
                      <span>Repository</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="pill pill--placeholder">{project.repoPlaceholder}</span>
                  )}
                </div>
              </div>

              <div className="project-case__body">
                <div>
                  <p className="contrib-block__label">Overview &amp; Problem</p>
                  <p className="contrib-block__text" style={{ marginBottom: '0.85rem' }}>
                    {project.overview}
                  </p>
                  <p className="contrib-block__text">{project.problem}</p>
                </div>

                <div>
                  <p className="contrib-block__label">Solution &amp; Architecture</p>
                  <p className="contrib-block__text" style={{ marginBottom: '0.85rem' }}>
                    {project.solution}
                  </p>
                  <p className="contrib-block__text">{project.architecture}</p>
                </div>

                <div>
                  <p className="contrib-block__label">Individual Contribution</p>
                  <p className="contrib-block__text">{project.individualContribution}</p>
                </div>

                <div>
                  <p className="contrib-block__label">Technology Stack</p>
                  <div className="tag-list">
                    {project.stack.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {project.implementedVsRoadmap && (
                <div className="project-roadmap">
                  <div>
                    <p className="contrib-block__label">Implemented Prototype</p>
                    <ul>
                      {project.implementedVsRoadmap.implemented.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="contrib-block__label">Planned Roadmap (Not Yet Built)</p>
                    <ul>
                      {project.implementedVsRoadmap.roadmap.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
