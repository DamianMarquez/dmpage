import SectionHeader from './SectionHeader';

import ButtonLink from './ButtonLink';
import { useI18n } from '../i18n';

interface SkillCategory {
  icon: string;
  tags: {
    label: string;
    variant?: string;
  }[];
}

const skills: SkillCategory[] = [
  {
    icon: '⚙️',
    tags: [
      { label: 'Go', variant: 'go' },
      { label: 'Java', variant: 'java' },
      { label: 'Spring Boot', variant: 'java' },
      { label: 'Node.js' },
      { label: 'gRPC' },
      { label: 'REST APIs' },
    ],
  },

  {
    icon: '🎨',
    tags: [
      { label: 'React', variant: 'react' },
      { label: 'TypeScript', variant: 'react' },
      { label: 'Vite' },
      { label: 'HTML/CSS' },
      { label: 'JavaScript' },
    ],
  },

  {
    icon: '🗄️',
    tags: [
      { label: 'MongoDB' },
      { label: 'SQL Server' },
      { label: 'PostgreSQL' },
      { label: 'RabbitMQ' },
      { label: 'QlikView' },
    ],
  },

  {
    icon: '☁️',
    tags: [
      { label: 'Docker' },
      { label: 'Google Cloud Run' },
      { label: 'GitLab CI' },
      { label: 'OKTA' },
    ],
  },

  {
    icon: '🤖',
    tags: [
      { label: 'Power Automate' },
      { label: 'Copilot Studio' },
      { label: 'N8N' },
      { label: 'Low-code' },
    ],
  },

  {
    icon: '🧑‍🏫',
    tags: [
      { label: 'Technical Mentoring' },
      { label: 'Code Review' },
      { label: 'Architecture' },
      { label: 'Team Lead' },
    ],
  },
];

export default function SkillsSection() {
  const { t, to } = useI18n();

  return (
    <section id="skills">

      <SectionHeader
        index="05"
        title={t.skills.title}
      />

      <h2>{t.skills.heading}</h2>

      <div className="skills-grid">

        {skills.map((skill, index) => (

          <div
            key={skill.icon}
            className="skill-card"
          >

            <div className="skill-card-icon">
              {skill.icon}
            </div>

            <div className="skill-card-title">
              {t.skills.cards[index].title}
            </div>

            <p className="skill-card-description">
              {t.skills.cards[index].description}
            </p>

            <div className="skill-card-tags">

              {skill.tags.map((tag) => (
                <span
                  key={tag.label}
                  className={`tag ${tag.variant || ''}`}
                >
                  {tag.label}
                </span>
              ))}

            </div>

          </div>

        ))}

      </div>
        <div style={{ marginTop: '1rem' }}>
          <ButtonLink to={to('/sections/skills')} label={t.common.seeMore} />
        </div>
    </section>
  );
}