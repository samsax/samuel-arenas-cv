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
          <Section
            key={group.id}
            id={group.id}
            title={group.title[lang]}
            subtitle={
              group.startDate &&
              `${formatMonthYear(group.startDate, locale)} – ${
                group.endDate ? formatMonthYear(group.endDate, locale) : isEs ? 'Presente' : 'Present'
              }`
            }
          >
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
                  {project.links && project.links.length > 0 && (
                    <p className="mt-4 flex flex-wrap gap-4 text-sm">
                      {project.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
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
