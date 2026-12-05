import SectionHeader from './SectionHeader';
import { useI18n } from '../i18n';

export default function ContactSection() {
  const { t } = useI18n();

  return (
    <section id="contact">
      <SectionHeader index="06" title={t.contact.title} />

      <div className="contact-card">
        <h2>{t.contact.heading}</h2>

        <p>
          {t.contact.line1}
          <br />
          {t.contact.line2}
        </p>

        <div className="contact-links">
          <a
            href="mailto:marquez.damian@outlook.com"
            className="btn btn-primary"
          >
            {t.contact.email}
          </a>

          <a
            href="https://www.linkedin.com/in/marquez-damian"
            target="_blank"
            className="btn btn-ghost"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/DamianMarquez"
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost"
          >
            GitHub
          </a>

          <a href={t.contact.cvFile} download className="btn btn-ghost">
            {t.contact.cv}
          </a>
        </div>
      </div>
    </section>
  );
}