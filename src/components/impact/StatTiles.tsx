import React from 'react';
import type { ImpactStat } from '@/data/types';
import { formatDecimal, formatStat } from '@/lib/format-number';

interface StatTilesProps {
  stats: ImpactStat[];
  locale: string;
}

export function StatTiles({ stats, locale }: StatTilesProps) {
  const lang = locale === 'es' ? 'es' : 'en';

  return (
    <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.id} className="flex flex-col-reverse justify-end rounded-xl border border-zinc-200 p-4">
          <dt className="mt-1 text-sm leading-snug text-zinc-600">{stat.label[lang]}</dt>
          <dd className="text-3xl font-semibold tracking-tight text-zinc-900">
            {stat.decimals !== undefined
              ? formatDecimal(stat.value, locale, stat.decimals)
              : formatStat(stat.value, locale, stat.roundDownTo)}
          </dd>
        </div>
      ))}
    </dl>
  );
}
