import { cvData } from './cv-data';
import type { ExperienceItem, ImpactData } from './types';
import { formatMonthYear } from '@/lib/format-date';

/*
 * Numbers for the hidden /impact page. The page is unlisted on purpose: no navbar
 * link, not in the sitemap or llms.txt, and `noindex`. Share it by URL only.
 *
 * Only the owner's own activity and numbers already public on the CV belong here.
 * No account counts, customer names or internal repo or team names.
 *
 * Sources (collected 2026-12-11, period 2021-12-11 to 2026-12-11):
 * - Pull requests: GitHub search on the work account, Procore organization only,
 *   merged PRs by merge date and reviewed PRs (others' PRs) by creation date.
 * - Jira: resolved tickets assigned to the owner, by resolution date.
 */

function findExperience(company: string): ExperienceItem {
  const item = cvData.experience.find((experience) => experience.company.en === company);
  if (!item) throw new Error(`No CV experience at "${company}"`);
  return item;
}

const fullStackLabs = findExperience('FullStack Labs');
const seniorSince = fullStackLabs.roles[0].startDate;

export const impactStart = fullStackLabs.roles.at(-1)!.startDate;

export const impact: ImpactData = {
  asOf: '2026-12-11',
  stats: [
    {
      id: 'merged-prs',
      value: 577,
      roundDownTo: 10,
      label: { en: 'Merged pull requests', es: 'Pull requests fusionados' },
    },
    {
      id: 'reviews',
      value: 1052,
      roundDownTo: 1000,
      label: { en: 'Pull requests reviewed for teammates', es: 'Pull requests revisados a compañeros' },
    },
    {
      id: 'jira-tickets',
      value: 604,
      roundDownTo: 100,
      label: { en: 'Jira tickets resolved', es: 'Tickets de Jira resueltos' },
    },
    {
      id: 'repos',
      value: 47,
      label: { en: 'Repositories with merged work', es: 'Repositorios con cambios fusionados' },
    },
  ],
  series: [
    {
      id: 'merged-prs',
      title: { en: 'Merged pull requests', es: 'Pull requests fusionados' },
      perYear: [
        { year: 2022, value: 68 },
        { year: 2023, value: 194 },
        { year: 2024, value: 116 },
        { year: 2025, value: 94 },
        { year: 2026, value: 105 },
      ],
    },
    {
      id: 'reviews',
      title: { en: 'Pull requests reviewed', es: 'Pull requests revisados' },
      perYear: [
        { year: 2022, value: 74 },
        { year: 2023, value: 230 },
        { year: 2024, value: 339 },
        { year: 2025, value: 244 },
        { year: 2026, value: 165 },
      ],
    },
    {
      id: 'jira-tickets',
      title: { en: 'Jira tickets resolved', es: 'Tickets de Jira resueltos' },
      perYear: [
        { year: 2022, value: 80 },
        { year: 2023, value: 170 },
        { year: 2024, value: 172 },
        { year: 2025, value: 98 },
        { year: 2026, value: 84 },
      ],
    },
  ],
  highlights: [
    {
      en: 'Over 80% of paying customers have turned both legacy portfolio pages off, after I planned and shipped the toggle to the new home experience.',
      es: 'Más del 80 % de los clientes de pago desactivaron ambas páginas heredadas del portafolio, después de que planeé e implementé el cambio a la nueva experiencia de inicio.',
    },
    {
      en: 'Resolved 489 Jira tickets on the onboarding team (2022 – mid-2025) and 111 on the home team (since June 2025). 90 of all tickets were bugs.',
      es: 'Resolví 489 tickets de Jira en el equipo de onboarding (2022 – mediados de 2025) y 111 en el equipo de inicio (desde junio de 2025). 90 de todos los tickets eran errores.',
    },
    {
      en: 'Grew my merged pull requests in the Ruby on Rails monolith from 3 in 2022 to 32 in 2026.',
      es: 'Pasé de 3 pull requests fusionados en el monolito de Ruby on Rails en 2022 a 32 en 2026.',
    },
    {
      en: 'Reviewed 330+ pull requests on the home team since June 2025.',
      es: 'Revisé más de 330 pull requests en el equipo de inicio desde junio de 2025.',
    },
    {
      en: `Promoted from mid-level to senior software engineer in ${formatMonthYear(seniorSince, 'en')}.`,
      es: `Ascendido de ingeniero de nivel intermedio a ingeniero de software senior en ${formatMonthYear(seniorSince, 'es')}.`,
    },
    {
      en: 'Added availability and latency SLOs to 4 services.',
      es: 'Agregué SLOs de disponibilidad y latencia a 4 servicios.',
    },
    {
      en: 'Built a guided setup checklist for all English-language accounts, released in February 2025.',
      es: 'Desarrollé una lista guiada de configuración para todas las cuentas en inglés, lanzada en febrero de 2025.',
    },
  ],
};
