// @vitest-environment jsdom
import React from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import { projectGroups, projects } from '@/data/projects';
import { ProjectList } from './ProjectList';

afterEach(cleanup);

describe('ProjectList', () => {
  it('renders one section per group and one article per project', () => {
    const { container } = render(<ProjectList locale="en" />);
    for (const group of projectGroups) {
      expect(screen.getByRole('heading', { level: 2, name: group.title.en })).toBeTruthy();
    }
    expect(container.querySelectorAll('article')).toHaveLength(projects.length);
  });

  it('shows the name, summary and stack of each project', () => {
    render(<ProjectList locale="en" />);
    for (const project of projects) {
      const article = screen.getByRole('heading', { level: 3, name: project.name.en }).closest('article')!;
      expect(within(article).getByText(project.summary.en)).toBeTruthy();
      const stack = within(article).getByRole('list', { name: 'Tech stack' });
      expect(within(stack).getAllByRole('listitem')).toHaveLength(project.stack.length);
    }
  });

  it('renders the Spanish copy and localized dates', () => {
    render(<ProjectList locale="es" />);
    expect(screen.getByRole('heading', { level: 2, name: 'Procore (a través de FullStack Labs)' })).toBeTruthy();
    expect(screen.getByText(/ene de 2022 – Presente/)).toBeTruthy();
    for (const project of projects) expect(screen.getByText(project.summary.es)).toBeTruthy();
  });

  it('names each link after its project, starting with the visible label', () => {
    render(<ProjectList locale="en" />);
    expect(screen.getByRole('link', { name: 'Source code: This CV website' }).getAttribute('href')).toBe(
      'https://github.com/samsax/samuel-arenas-cv',
    );
    const links = projects.flatMap((project) => project.links ?? []);
    expect(screen.getAllByRole('link')).toHaveLength(links.length);
  });
});
