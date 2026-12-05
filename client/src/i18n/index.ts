import { useLocation } from 'react-router-dom';
import es, { type Dictionary } from './es';
import en from './en';
import { langFromPath, localizePath, type Lang } from './paths';

export { langFromPath, localizePath, type Lang, type Dictionary };

export const dictionaries: Record<Lang, Dictionary> = { es, en };

export function useI18n() {
  const { pathname } = useLocation();
  const lang = langFromPath(pathname);

  return {
    lang,
    pathname,
    t: dictionaries[lang],
    to: (path: string) => localizePath(path, lang),
  };
}
