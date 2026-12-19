import React from 'react';

export function toTelHref(raw: string): string {
  const cleaned = raw.replace(/[^\d+]/g, '');
  return `tel:${cleaned}`;
}

export function renderPhoneLinks(raw: string, linkClassName?: string): React.ReactNode {
  const parts = raw
    .split('/')
    .map((p) => p.trim())
    .filter(Boolean);

  return parts.map((part, idx) => (
    <React.Fragment key={`${part}-${idx}`}>
      {idx > 0 && <span className="text-current/50"> / </span>}
      <a
        href={toTelHref(part)}
        className={linkClassName ?? 'hover:underline underline-offset-2'}
      >
        {part}
      </a>
    </React.Fragment>
  ));
}

export function renderEmailLinks(
  raw: string | string[],
  linkClassName?: string,
  subject?: string,
): React.ReactNode {
  const parts = Array.isArray(raw)
    ? raw.map((p) => p.trim()).filter(Boolean)
    : raw
        .split('/')
        .map((p) => p.trim())
        .filter(Boolean);

  const query = subject ? `?subject=${encodeURIComponent(subject)}` : '';

  return parts.map((part, idx) => (
    <React.Fragment key={`${part}-${idx}`}>
      {idx > 0 && <span className="text-current/50"> / </span>}
      <a
        href={`mailto:${part}${query}`}
        className={linkClassName ?? 'hover:underline underline-offset-2'}
      >
        {part}
      </a>
    </React.Fragment>
  ));
}
