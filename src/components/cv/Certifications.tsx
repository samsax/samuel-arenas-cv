import Image from 'next/image';
import React from 'react';
import { Section } from '@/components/ui/Section';
import { cvData } from '@/data/cv-data';
import type { Certification } from '@/data/types';
import { formatMonthYear } from '@/lib/format-date';

interface CertificationsProps {
  locale: string;
}

function certificationDates(cert: Certification, locale: string): string | null {
  if (!cert.issuedAt) return null;
  const issued = formatMonthYear(cert.issuedAt, locale);
  if (!cert.expiresAt) return locale === 'es' ? `Emitido ${issued}` : `Issued ${issued}`;
  const expires = formatMonthYear(cert.expiresAt, locale);
  return locale === 'es'
    ? `Emitido ${issued} · Vence ${expires}`
    : `Issued ${issued} · Expires ${expires}`;
}

export function Certifications({ locale }: CertificationsProps) {
  const isEs = locale === 'es';
  const sectionTitle = isEs ? 'Cursos y certificados' : 'Courses & Certificates';

  return (
    <Section id="certifications" title={sectionTitle}>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 print:gap-x-4 print:gap-y-1 text-sm">
        {cvData.certifications.map((cert, index) => {
          const dates = certificationDates(cert, locale);
          const meta = [cert.issuer, dates].filter(Boolean).join(' • ');

          return (
            <li
              key={index}
              className="flex items-start gap-2.5 p-3 rounded-lg border border-zinc-200 bg-white shadow-xs print:p-0 print:border-0 print:shadow-none print:break-inside-avoid"
            >
              {cert.logo && cert.issuerUrl ? (
                <a
                  href={cert.issuerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={cert.issuer}
                  className="mt-0.5 shrink-0"
                >
                  <Image src={cert.logo} alt="" width={20} height={16} className="h-4 w-5 object-contain" />
                </a>
              ) : cert.logo ? (
                <Image src={cert.logo} alt="" width={20} height={16} className="mt-0.5 h-4 w-5 object-contain shrink-0" />
              ) : (
                <span className="text-blue-600 mt-0.5">📜</span>
              )}
              <div className="flex-1">
                <span className="font-semibold text-zinc-900 block leading-tight">
                  {cert.name}
                </span>
                {meta && (
                  <span className="text-xs text-zinc-500 mt-0.5 block">
                    {meta}
                  </span>
                )}
                {/* Hidden in print so the PDF stays at two pages. */}
                {cert.credentialId && (
                  <span className="text-xs text-zinc-500 mt-0.5 block break-all print:hidden">
                    {isEs ? 'ID de credencial' : 'Credential ID'} {cert.credentialId}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
