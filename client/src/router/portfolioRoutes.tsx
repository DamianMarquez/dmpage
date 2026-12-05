import type { RouteObject } from 'react-router-dom';

import HomePage from '../pages/HomePage';
import AboutPage from '../pages/sections/AboutPage';
import ExperiencePage from '../pages/sections/ExperiencePage';
import SkillsPage from '../pages/sections/SkillsPage';
import ContactPage from '../pages/sections/ContactPage';
import { localizePath } from '../i18n/paths';

const spanishRoutes = [
  { path: '/', element: <HomePage /> },
  { path: '/sections/about', element: <AboutPage /> },
  { path: '/sections/experience', element: <ExperiencePage /> },
  { path: '/sections/skills', element: <SkillsPage /> },
  { path: '/sections/contact', element: <ContactPage /> },
];

/** Rutas que se prerenderizan, en ambos idiomas. */
export const portfolioRoutes: RouteObject[] = [
  ...spanishRoutes,
  ...spanishRoutes.map((route) => ({ ...route, path: localizePath(route.path, 'en') })),
];
