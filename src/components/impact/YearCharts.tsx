import React from 'react';
import type { ImpactSeries } from '@/data/types';
import { formatCount } from '@/lib/format-number';

interface YearChartsProps {
  series: ImpactSeries[];
  locale: string;
}

/** Top of the shared y-scale: the largest value rounded up to the next 50. */
export function scaleMax(series: ImpactSeries[]): number {
  const largest = Math.max(...series.flatMap((s) => s.perYear.map((point) => point.value)));
  return Math.max(50, Math.ceil(largest / 50) * 50);
}

/** Gridline values: every 100 from 0 up to `max`. */
export function scaleTicks(max: number): number[] {
  const ticks: number[] = [];
  for (let tick = 0; tick <= max; tick += 100) ticks.push(tick);
  return ticks;
}

/**
 * Small multiples: one column chart per charted series, all on the same y-scale so
 * the heights compare across charts. Only the peak is labeled; hover shows the rest.
 * Milestones sit under their year, and a series note explains its shape.
 * The table below lists every series, charted or not.
 */
export function YearCharts({ series, locale }: YearChartsProps) {
  const isEs = locale === 'es';
  const lang = isEs ? 'es' : 'en';
  const charted = series.filter((s) => s.charted);
  const max = scaleMax(charted);
  const ticks = scaleTicks(max);
  const years = series[0]?.perYear.map((point) => point.year) ?? [];
  const perYearLabel = isEs ? 'por año' : 'per year';

  return (
    <>
      <div className="grid gap-10 sm:grid-cols-2 sm:gap-8">
        {charted.map((s) => {
          const peak = Math.max(...s.perYear.map((point) => point.value));
          const milestoneIn = (year: number) => s.milestones?.find((milestone) => milestone.year === year);
          const description = `${s.title[lang]} ${perYearLabel}: ${s.perYear
            .map((point) => {
              const milestone = milestoneIn(point.year);
              return `${point.year}: ${formatCount(point.value, locale)}${milestone ? ` (${milestone.label[lang]})` : ''}`;
            })
            .join(', ')}`;

          return (
            <figure key={s.id} className="m-0">
              <figcaption className="mb-3 text-sm font-semibold text-zinc-900">
                {s.title[lang]} <span className="font-normal text-zinc-500">{perYearLabel}</span>
              </figcaption>
              <div role="img" aria-label={description} className="flex gap-2 pt-5">
                {/* Y-axis ticks */}
                <div className="relative h-36 w-7 shrink-0 text-right text-[11px] tabular-nums text-zinc-500">
                  {ticks.map((tick) => (
                    <span
                      key={tick}
                      className="absolute right-0 translate-y-1/2"
                      style={{ bottom: `${(tick / max) * 100}%` }}
                    >
                      {formatCount(tick, locale)}
                    </span>
                  ))}
                </div>
                <div className="flex-1">
                  {/* Plot: gridlines behind, columns on a single baseline */}
                  <div className="relative h-36 border-b border-zinc-300">
                    {ticks
                      .filter((tick) => tick > 0)
                      .map((tick) => (
                        <div
                          key={tick}
                          className="absolute inset-x-0 border-t border-zinc-200"
                          style={{ bottom: `${(tick / max) * 100}%` }}
                        />
                      ))}
                    <div className="absolute inset-0 flex items-end">
                      {s.perYear.map((point) => (
                        <div key={point.year} className="group relative flex h-full flex-1 items-end justify-center">
                          <div
                            className="w-6 rounded-t bg-blue-600 transition-colors group-hover:bg-blue-500"
                            style={{ height: `${(point.value / max) * 100}%` }}
                          />
                          {point.value === peak && (
                            <span
                              className="absolute text-xs font-semibold text-zinc-700 group-hover:hidden"
                              style={{ bottom: `calc(${(point.value / max) * 100}% + 2px)` }}
                            >
                              {formatCount(point.value, locale)}
                            </span>
                          )}
                          <span
                            className="pointer-events-none absolute z-10 hidden whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2 py-1 text-xs text-zinc-600 shadow-md group-hover:block"
                            style={{ bottom: `calc(${(point.value / max) * 100}% + 4px)` }}
                          >
                            <strong className="font-semibold text-zinc-900">{formatCount(point.value, locale)}</strong>{' '}
                            {point.year}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* X-axis years, with any milestone under its year */}
                  <div className="mt-1.5 flex text-[11px] text-zinc-500">
                    {s.perYear.map((point) => {
                      const milestone = milestoneIn(point.year);
                      return (
                        <div key={point.year} className="flex-1 px-0.5 text-center">
                          <span className="tabular-nums">{point.year}</span>
                          {milestone && (
                            <span className="mt-1 block border-t border-zinc-300 pt-1 leading-tight text-zinc-700">
                              {milestone.label[lang]}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
              {s.note && <p className="mt-4 text-xs leading-relaxed text-zinc-600">{s.note[lang]}</p>}
            </figure>
          );
        })}
      </div>

      <details className="mt-6 text-sm">
        <summary className="cursor-pointer font-medium text-blue-700 underline underline-offset-2 hover:text-blue-900">
          {isEs ? 'Ver los números en una tabla' : 'Show the numbers as a table'}
        </summary>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-left tabular-nums">
            <caption className="sr-only">{isEs ? 'Conteos por año' : 'Counts per year'}</caption>
            <thead>
              <tr className="border-b border-zinc-300 text-zinc-600">
                <th scope="col" className="py-2 pr-4 font-medium">
                  {isEs ? 'Año' : 'Year'}
                </th>
                {series.map((s) => (
                  <th key={s.id} scope="col" className="py-2 pr-4 text-right font-medium">
                    {s.title[lang]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {years.map((year) => (
                <tr key={year} className="border-b border-zinc-200">
                  <th scope="row" className="py-2 pr-4 font-medium text-zinc-900">
                    {year}
                  </th>
                  {series.map((s) => (
                    <td key={s.id} className="py-2 pr-4 text-right text-zinc-700">
                      {formatCount(s.perYear.find((point) => point.year === year)?.value ?? 0, locale)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </>
  );
}
