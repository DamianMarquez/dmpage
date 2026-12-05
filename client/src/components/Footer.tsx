import { useI18n } from '../i18n';

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer>
      <p>© {new Date().getFullYear()} Damian Marquez</p>
      <p>{t.footer.role}</p>
    </footer>
  );
}
