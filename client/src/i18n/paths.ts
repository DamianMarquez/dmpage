export type Lang = 'es' | 'en';

export function langFromPath(pathname: string): Lang {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'es';
}

/** Ruta equivalente en el idioma pedido. Los juegos solo existen en español. */
export function localizePath(path: string, lang: Lang): string {
  const base = path.replace(/^\/en(?=\/|$)/, '') || '/';
  if (lang === 'es' || base.startsWith('/games')) return base;
  return base === '/' ? '/en' : `/en${base}`;
}
