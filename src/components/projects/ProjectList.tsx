import React from 'react';
import { Section } from '@/components/ui/Section';
import { Badge } from '@/components/ui/Badge';
import { projectGroups, projects } from '@/data/projects';
import { formatMonthYear } from '@/lib/format-date';

interface ProjectListProps {
  locale: string;
}

export function ProjectList({ locale }: ProjectListProps) {
  const isEs = locale === 'es';
  const lang = isEs ? 'es' : 'en';

  return (
    <>
      {projectGroups.map((group) => {
        const items = projects.filter((project) => project.group === group.id);
        if (items.length === 0) return null;

        return (
          <Section key={group.id} id={group.id} title={group.title[lang]}>
            {group.startDate && (
              <p className="-mt-3 mb-4 text-xs text-zinc-500 font-mono">
                {formatMonthYear(group.startDate, locale)} –{' '}
                {group.endDate ? formatMonthYear(group.endDate, locale) : isEs ? 'Presente' : 'Present'}
              </p>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              {items.map((project) => (
                <article
                  key={project.slug}
                  id={project.slug}
                  className="flex flex-col rounded-xl border border-zinc-200 p-5"
                >
                  <h3 className="text-base font-bold text-zinc-900">{project.name[lang]}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-700">{project.summary[lang]}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={isEs ? 'Tecnologías' : 'Tech stack'}>
                    {project.stack.map((tech) => (
                      <li key={tech}>
                        <Badge variant="gray">{tech}</Badge>
                      </li>
                    ))}
                  </ul>
                  {project.links && (
                    <p className="mt-4 flex flex-wrap gap-4 text-sm">
                      {project.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          aria-label={`${link.label[lang]}: ${project.name[lang]}`}
                          className="font-medium text-blue-700 underline underline-offset-2 hover:text-blue-900"
                        >
                          {link.label[lang]}
                        </a>
                      ))}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </Section>
        );
      })}
    </>
  );
}
