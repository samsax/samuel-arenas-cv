import { describe, expect, it } from 'vitest';
import { collectStrings, findForbiddenTerms } from '@/test/public-copy';
import { cvData } from './cv-data';
import { findExperience, projectGroups, projects } from './projects';

describe('projects public copy', () => {
  it('does not name internal products, work hours or the professional GitHub account', () => {
    for (const text of collectStrings({ projectGroups, projects })) {
      expect(findForbiddenTerms(text), text).toEqual([]);
    }
  });

  it('only links to https URLs', () => {
    for (const link of projects.flatMap((project) => project.links ?? [])) {
      expect(link.url).toMatch(/^https:\/\//);
    }
  });
});

describe('projects data', () => {
  it('finds CV experience by id, not by position', () => {
    expect(findExperience('fullstack-labs').company.en).toBe('FullStack Labs');
    expect(findExperience('datahome').company.en).toContain('DataHome');
    expect(() => findExperience('missing')).toThrow();
  });

  it('gives every CV experience a unique id', () => {
    const ids = cvData.experience.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });


  it('has unique slugs that are safe to use in URLs', () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it('puts every project in a known group, and every group has a project', () => {
    const groupIds = projectGroups.map((group) => group.id);
    for (const project of projects) expect(groupIds).toContain(project.group);
    for (const id of groupIds) expect(projects.some((project) => project.group === id), id).toBe(true);
  });

  it('has a name and summary in both languages and a non-empty stack', () => {
    for (const project of projects) {
      for (const text of [project.name.en, project.name.es, project.summary.en, project.summary.es]) {
        expect(text.trim().length, project.slug).toBeGreaterThan(0);
      }
      expect(project.stack.length, project.slug).toBeGreaterThan(0);
      expect(new Set(project.stack).size, project.slug).toBe(project.stack.length);
    }
  });

  it('takes the employer and university dates from the CV', () => {
    const byId = Object.fromEntries(projectGroups.map((group) => [group.id, group]));
    expect(byId.procore.startDate).toBe('2022-01');
    expect(byId.procore.endDate).toBeNull();
    const dataHome = findExperience('datahome');
    expect(byId.datahome.startDate).toBe(dataHome.roles.at(-1)!.startDate);
    expect(byId.datahome.endDate).toBe(dataHome.roles[0].endDate);
    expect(byId.university.endDate).toBe(cvData.education.endDate);
  });
});
