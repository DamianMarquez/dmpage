import SectionPageTemplate from '../SectionPageTemplate';
import SeoHead from '../../seo/SeoHead';
import { useI18n } from '../../i18n';

export default function ContactPage() {
  const { t } = useI18n();

  return (
    <>
      <SeoHead page="contact" />
      <SectionPageTemplate index="06" tag={t.contact.title} title={t.contactPage.heading}>
        <p>{t.contactPage.intro}</p>
        <p>{t.contactPage.location}</p>
        <p>
          {t.contactPage.email}{' '}
          <a href="mailto:marquez.damian@outlook.com">
            marquez.damian@outlook.com
          </a>
        </p>
        <p>
          {t.contactPage.profile}{' '}
          <a
            href="https://www.linkedin.com/in/marquez-damian"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          {' · '}
          <a href="https://github.com/DamianMarquez" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </p>
        <p>
          <a href={t.contact.cvFile} download>{t.contact.cv}</a>
        </p>
      </SectionPageTemplate>
    </>
  );
}
