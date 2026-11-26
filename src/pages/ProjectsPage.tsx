import Section from '../components/Section';
import { siteProjects, earlyProjects, earlyProjectsIntro } from '../data/content';
import type { ProjectData } from '../data/content';

function ProjectArticle({ project }: { project: ProjectData }) {
  return (
    <article>
      <h3>{project.title}</h3>
      <div className={project.image ? 'project-layout' : undefined}>
        {project.image && (
          <img
            className="project-image"
            src={project.image}
            alt={project.imageAlt ?? ''}
          />
        )}
        <div>
          <p>
        {project.body}{' '}
        {project.linkHref && (
          <a href={project.linkHref} target="_blank" rel="noreferrer">
            {project.linkLabel ?? project.linkHref}
          </a>
        )}
          </p>
          {project.status && <p className="status">{project.status}</p>}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <Section id="projects" title="Projects">
        {siteProjects.map((project) => (
          <ProjectArticle key={project.title} project={project} />
        ))}
      </Section>
      <Section id="early-projects" title="Earlier Projects">
        <p>{earlyProjectsIntro}</p>
        {earlyProjects.map((project) => (
          <ProjectArticle key={project.title} project={project} />
        ))}
      </Section>
    </>
  );
}
