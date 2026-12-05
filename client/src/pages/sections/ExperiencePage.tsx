import Experience from '../../components/carrousel/Experience';
import { getCompanies } from '../../components/carrousel/experienceData';
import FloatingBackButton from '../../components/FloatingBackButton';
import LanguageSwitch from '../../components/LanguageSwitch';
import SeoHead from '../../seo/SeoHead';
import { useI18n } from '../../i18n';
import '../../components/Navbar.css';

export default function ExperiencePage() {
  const { lang, t, to } = useI18n();

  return (
    <>
      <SeoHead page="experience" />
      <div className="experience-page">
        <FloatingBackButton to={to('/')} label={t.common.backHome} />
        <div className="page-lang-switch"><LanguageSwitch /></div>
        <Experience companies={getCompanies(lang)} />
      </div>
    </>
  );
}
