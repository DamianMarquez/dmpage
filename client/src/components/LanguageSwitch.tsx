import { useI18n, localizePath, type Lang } from '../i18n';

const languages: Lang[] = ['es', 'en'];

export default function LanguageSwitch() {
  const { lang, pathname, t } = useI18n();

  // Los juegos solo existen en español
  if (pathname.startsWith('/games')) return null;

  return (
    <span className="lang-switch" role="group" aria-label={t.nav.language}>
      {languages.map((option) => (
        <a
          key={option}
          href={localizePath(pathname, option)}
          hrefLang={option}
          aria-current={option === lang ? 'true' : undefined}
        >
          {option.toUpperCase()}
        </a>
      ))}
    </span>
  );
}
