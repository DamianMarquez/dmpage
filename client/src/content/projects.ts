import type { Lang } from '../i18n';

export interface CaseStudy {
  id: string;
  name: string;
  period: string;
  problem: string;
  role: string;
  stack: string[];
  result: string;
}

// Solo se agregan casos con datos confirmados: lo que está acá se publica.
// Pendiente: Harvey (falta el resultado y el permiso para contarlo).
export const projects: Record<Lang, CaseStudy[]> = {
  es: [
    {
      id: 'adamat-cloud',
      name: 'ADAMAT a la nube',
      period: '2018',
      problem: 'El uso del sistema de gestión (Tango) generaba grandes pérdidas de tiempo en los procesos de la empresa.',
      role: 'Gerente de Administración y Sistemas: evalué la situación y llevé adelante la migración.',
      stack: ['Tango', 'Migración a la nube'],
      result: '68% menos de tiempo en los procesos, que quedó disponible para tareas que antes no se hacían.',
    },
    {
      id: 'teamcubation-talent',
      name: 'Programa de talento en Teamcubation',
      period: '2022 - Actualidad',
      problem: 'Formar nuevos desarrolladores trabajando en proyectos internos reales.',
      role: 'Squad Senior y mentor técnico: diseñé los learning paths y guié la entrega de las herramientas internas, como una aplicación de cálculo de riesgo.',
      stack: ['GoLang', 'Java', 'React', 'TypeScript', 'MongoDB', 'RabbitMQ'],
      result: '36+ personas mentoreadas en 6 waves, desde perfiles iniciales hasta cerca de Semi-Senior.',
    },
  ],
  en: [
    {
      id: 'adamat-cloud',
      name: 'Moving ADAMAT to the cloud',
      period: '2018',
      problem: 'The way the company’s management system (Tango) was used caused major time losses in its processes.',
      role: 'Systems Administration Manager: I assessed the situation and carried out the migration.',
      stack: ['Tango', 'Cloud migration'],
      result: '68% less time spent on processes, freeing the company for work it had not been doing before.',
    },
    {
      id: 'teamcubation-talent',
      name: 'Talent program at Teamcubation',
      period: '2022 - Present',
      problem: 'Training new developers while they worked on real internal projects.',
      role: 'Squad Senior and technical mentor: I designed the learning paths and guided delivery of internal tools, such as a risk calculation application.',
      stack: ['GoLang', 'Java', 'React', 'TypeScript', 'MongoDB', 'RabbitMQ'],
      result: '36+ people mentored across 6 waves, from entry level to near Semi-Senior.',
    },
  ],
};
