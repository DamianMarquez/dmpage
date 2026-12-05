import SectionHeader from './SectionHeader';
import { projects } from '../content/projects';
import { useI18n } from '../i18n';

export default function ProjectsSection() {
  const { lang, t } = useI18n();

  return (
    <section id="projects">
      <SectionHeader index="03" title={t.projects.title} />

      <h2>{t.projects.heading}</h2>

      <div className="projects-grid">
        {projects[lang].map((project) => (
          <article className="project-case" key={project.id}>
            <span className="project-case-period">{project.period}</span>
            <h3>{project.name}</h3>

            <dl>
              <dt>{t.projects.problem}</dt>
              <dd>{project.problem}</dd>
              <dt>{t.projects.role}</dt>
              <dd>{project.role}</dd>
              <dt>{t.projects.result}</dt>
              <dd className="project-case-result">{project.result}</dd>
            </dl>

            <div className="tag-row">
              {project.stack.map((item) => (
                <span className="tag" key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
