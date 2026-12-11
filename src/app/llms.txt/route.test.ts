import { describe, expect, it } from 'vitest';
import { cvData } from '@/data/cv-data';
import { projects } from '@/data/projects';
import { findForbiddenTerms } from '@/test/public-copy';
import { GET } from './route';

describe('GET /llms.txt', () => {
  it('returns plain text', async () => {
    const response = GET();
    expect(response.headers.get('content-type')).toBe('text/plain; charset=utf-8');
  });

  it('lists the sections in order', async () => {
    const text = await GET().text();
    const headings = text.match(/^## .+$/gm);
    expect(headings).toEqual([
      '## Summary',
      '## Contact',
      '## Experience',
      '## Projects',
      '## Skills',
      '## Courses & Certificates',
      '## Education',
      '## Languages',
      '## Interests',
    ]);
    expect(text.startsWith('# Samuel David Arenas Pareja — Senior Full-Stack Engineer')).toBe(true);
  });

  it('is built from the CV data', async () => {
    const text = await GET().text();
    expect(text).toContain(cvData.summary.en);
    expect(text).toContain('- Senior Software Engineer (Apr 2024 – Present)');
    expect(text).toContain('- Mid-Level Software Engineer (Jan 2022 – Apr 2024)');
    for (const line of cvData.experience.flatMap((item) => item.achievements.en)) {
      expect(text).toContain(line);
    }
    for (const cert of cvData.certifications) expect(text).toContain(cert.name);
    expect(text).toContain(`- Now: ${cvData.skills.now.join(', ')}`);
  });

  it('lists every project with its stack', async () => {
    const text = await GET().text();
    for (const project of projects) {
      expect(text).toContain(`- ${project.name.en}: ${project.summary.en} Stack: ${project.stack.join(', ')}.`);
    }
    expect(text).toContain('https://samuel-arenas-cv.vercel.app/en/projects');
    expect(text).toContain('https://samuel-arenas-cv.vercel.app/es/projects');
  });

  it('lists the links of personal projects', async () => {
    const text = await GET().text();
    for (const link of projects.flatMap((project) => project.links ?? [])) {
      expect(text).toContain(`${link.label.en}: ${link.url}`);
    }
  });

  it('points to both language versions of the site', async () => {
    const text = await GET().text();
    expect(text).toContain('https://samuel-arenas-cv.vercel.app/en');
    expect(text).toContain('https://samuel-arenas-cv.vercel.app/es');
  });

  it('contains no forbidden public terms', async () => {
    expect(findForbiddenTerms(await GET().text())).toEqual([]);
  });

  it('does not mention the hidden impact page', async () => {
    expect(await GET().text()).not.toContain('/impact');
  });
});
