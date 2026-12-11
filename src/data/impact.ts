import { findExperience } from './projects';
import type { ImpactData, ImpactSeries } from './types';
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
 *
 * To refresh: rerun the export script kept outside this repo (it names the work
 * account, which must not be public), recount the Jira tickets, then update the
 * per-year values, `asOf` and the highlights below. Totals are computed.
 */

const fullStackLabs = findExperience('fullstack-labs');
const seniorSince = fullStackLabs.roles[0].startDate;

/** When the move to the home team happened (stated on the CV as "since June 2025"). */
export const homeTeamSince = '2025-06';

export const impactStart = fullStackLabs.roles.at(-1)!.startDate;

const series: ImpactSeries[] = [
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
    charted: true,
    milestones: [
      {
        year: Number(seniorSince.slice(0, 4)),
        label: { en: 'Promoted to senior', es: 'Ascenso a senior' },
      },
      {
        year: Number(homeTeamSince.slice(0, 4)),
        label: { en: 'Joined the home team', es: 'Equipo de inicio' },
      },
    ],
  },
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
    charted: true,
    note: {
      en: '2023 was the peak: I helped set up new services (deploy charts, Argo CD, infrastructure). Later, Procore changed how new services are set up, so a new service now takes fewer pull requests.',
      es: '2023 fue el pico: ayudé a configurar servicios nuevos (charts de despliegue, Argo CD, infraestructura). Después, Procore cambió la forma de crear servicios nuevos, así que ahora cada uno necesita menos pull requests.',
    },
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
    charted: false,
  },
];

/**
 * Resolved Jira tickets per team. Home includes 4 tickets from the production-defects
 * board, all home team work resolved in 2026. Must add up to the Jira series total.
 */
export const jiraTicketsByTeam = { onboarding: 489, home: 115 };

/** Sum of a series over all years. */
export function seriesTotal(id: string): number {
  const found = series.find((item) => item.id === id);
  if (!found) throw new Error(`No impact series with id "${id}"`);
  return found.perYear.reduce((total, point) => total + point.value, 0);
}

export const impact: ImpactData = {
  asOf: '2026-12-11',
  hero: {
    value: { en: '80%+', es: '80 %+' },
    label: {
      en: 'of paying customers turned both legacy portfolio pages off, after I planned and shipped the switch to the new home experience.',
      es: 'de los clientes de pago desactivaron ambas páginas heredadas del portafolio, después de que planeé e implementé el cambio a la nueva experiencia de inicio.',
    },
  },
  stats: [
    {
      id: 'reviews',
      value: seriesTotal('reviews'),
      roundDownTo: 1000,
      label: { en: 'Pull requests reviewed for teammates', es: 'Pull requests revisados a compañeros' },
    },
    {
      id: 'review-ratio',
      value: seriesTotal('reviews') / seriesTotal('merged-prs'),
      decimals: 1,
      label: { en: 'Reviews per pull request I merged', es: 'Revisiones por cada pull request mío fusionado' },
    },
    {
      id: 'merged-prs',
      value: seriesTotal('merged-prs'),
      roundDownTo: 10,
      label: { en: 'Merged pull requests', es: 'Pull requests fusionados' },
    },
    {
      id: 'repos',
      value: 47,
      label: { en: 'Repositories with merged work', es: 'Repositorios con cambios fusionados' },
    },
  ],
  series,
  highlights: [
    {
      en: 'Reviewed 330+ pull requests on the home team since June 2025.',
      es: 'Revisé más de 330 pull requests en el equipo de inicio desde junio de 2025.',
    },
    {
      en: 'Moved into the Ruby on Rails monolith: 3 merged pull requests in 2022, 32 in 2026.',
      es: 'Pasé al monolito de Ruby on Rails: 3 pull requests fusionados en 2022, 32 en 2026.',
    },
    {
      en: `Resolved ${jiraTicketsByTeam.onboarding} Jira tickets on the onboarding team (2022 – mid-2025) and ${jiraTicketsByTeam.home} on the home team (since June 2025).`,
      es: `Resolví ${jiraTicketsByTeam.onboarding} tickets de Jira en el equipo de onboarding (2022 – mediados de 2025) y ${jiraTicketsByTeam.home} en el equipo de inicio (desde junio de 2025).`,
    },
    {
      en: `Promoted from mid-level to senior software engineer in ${formatMonthYear(seniorSince, 'en', 'long')}.`,
      es: `Ascendido de ingeniero de nivel intermedio a ingeniero de software senior en ${formatMonthYear(seniorSince, 'es', 'long')}.`,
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
