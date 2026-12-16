import { cvData } from '@/data/cv-data';
import { projectGroups, projects } from '@/data/projects';
import { formatMonthYear } from '@/lib/format-date';

export const dynamic = 'force-static';

const BASE_URL = 'https://samuel-arenas-cv.vercel.app';
const LOCATION = 'La Ceja, Antioquia, Colombia (UTC−5, works US Eastern hours)';

// Built from the same data as the page so the file cannot drift from the CV.
export function GET() {
  const { personal, summary, experience, skills, certifications, education, languages, hobbies } = cvData;

  const roleLines = (roles: (typeof experience)[number]['roles']) =>
    roles.map((role) => {
      const end = role.endDate ? formatMonthYear(role.endDate, 'en') : 'Present';
      return `- ${role.title.en} (${formatMonthYear(role.startDate, 'en')} – ${end})`;
    });

  const experienceBlocks = experience.map((item) =>
    [
      `### ${item.company.en}`,
      `Location: ${item.location.en}`,
      ...roleLines(item.roles),
      ...(item.overview ? ['', item.overview.en] : []),
      '',
      ...item.achievements.en.map((line) => `- ${line}`),
    ].join('\n'),
  );

  const projectLines = projectGroups.flatMap((group) => {
    const items = projects.filter((project) => project.group === group.id);
    return [
      `### ${group.title.en}`,
      ...items.map((project) => {
        const links = (project.links ?? []).map((link) => `${link.label.en}: ${link.url}`);
        return `- ${project.name.en}: ${project.summary.en} Stack: ${project.stack.join(', ')}.${
          links.length > 0 ? ` ${links.join('; ')}.` : ''
        }`;
      }),
      '',
    ];
  });

  const body = [
    `# ${personal.fullName} — ${personal.title.en}`,
    '',
    '## Summary',
    summary.en,
    '',
    '## Contact',
    `- Location: ${LOCATION}`,
    `- Email: ${personal.email}`,
    `- LinkedIn: ${personal.linkedin}`,
    `- GitHub: ${personal.githubPersonal}`,
    `- Web: ${BASE_URL}/en (English), ${BASE_URL}/es (Spanish)`,
    `- Projects: ${BASE_URL}/en/projects (English), ${BASE_URL}/es/projects (Spanish)`,
    '',
    '## Experience',
    ...experienceBlocks.flatMap((block) => [block, '']),
    '## Projects',
    ...projectLines,
    '## Skills',
    `- Now: ${skills.now.join(', ')}`,
    `- Earlier: ${skills.earlier.join(', ')}`,
    '',
    '## Courses & Certificates',
    ...certifications.map((cert) => {
      const issued = cert.issuedAt ? formatMonthYear(cert.issuedAt, 'en') : null;
      const expires = cert.expiresAt ? formatMonthYear(cert.expiresAt, 'en') : null;
      const when = issued && expires ? `${issued} – ${expires}` : issued;
      const id = cert.credentialId ? `ID ${cert.credentialId}` : null;
      const details = [when, id].filter(Boolean).join(', ');
      return `- ${cert.name}${cert.issuer ? `, ${cert.issuer}` : ''}${details ? ` (${details})` : ''}`;
    }),
    '',
    '## Education',
    `- ${education.degree.en}, ${education.institution} (${formatMonthYear(education.startDate, 'en')} – ${formatMonthYear(education.endDate, 'en')})`,
    `- ${education.note.en}`,
    '',
    '## Languages',
    ...languages.map((language) => `- ${language.name.en}: ${language.level.en}`),
    '',
    '## Interests',
    hobbies.en.join('; '),
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
