import SectionHeader from './SectionHeader';
import ButtonLink from './ButtonLink';
import { useI18n } from '../i18n';
import { rich } from '../i18n/rich';

export default function AboutSection() {
  const { t, to } = useI18n();

  return (
    <section id="about">
      <SectionHeader index="01" title={t.about.title} />

      <h2>
        {t.about.headingLine1}
        <br />
        {t.about.headingLine2}
      </h2>

      <div className="about-grid">

        <div className="about-text">
          {t.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{rich(paragraph)}</p>
          ))}
        </div>

        <div className="about-details">
          {t.about.details.map((detail) => (
            <div key={detail.label} className="detail-item">
              <div className="detail-icon">{detail.icon}</div>
              <div>
                <div className="detail-label">{detail.label}</div>
                <div className="detail-value">{detail.value}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '1rem' }}>
          <ButtonLink to={to('/sections/about')} label={t.common.seeMore} />
        </div>

      </div>
    </section>
  );
}
