import { Link } from 'react-router-dom';
import SectionPageTemplate from '../SectionPageTemplate';
import SeoHead from '../../seo/SeoHead';
import { useI18n } from '../../i18n';

export default function SkillsPage() {
  const { t, to } = useI18n();

  return (
    <>
      <SeoHead page="skills" />
      <SectionPageTemplate index="05" tag={t.skills.title} title={t.skillsPage.heading}>
        <p>{t.skillsPage.intro}</p>
        <h2>{t.skillsPage.areasTitle}</h2>
        <ul>
          {t.skillsPage.areas.map((area) => (
            <li key={area}>{area}</li>
          ))}
        </ul>
        <p>
          {t.skillsPage.outro}{' '}
          <Link to={to('/sections/experience')}>{t.skillsPage.outroLink}</Link>.
        </p>
      </SectionPageTemplate>
    </>
  );
}
