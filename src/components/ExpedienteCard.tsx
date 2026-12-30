import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, MapPin, Shield } from 'lucide-react';
import CaseTypeIcon from './CaseTypeIcon';
import { CASE_TONE, CRED_TONE } from '../data/caseVisuals';
import { getExtra } from '../data/expediente-extras';
import { caseTypeMeta } from '../data/caseTypes';
import { useWikiPoster } from '../hooks/useWikiPoster';
import type { UFOCase } from '../data/cases';

/**
 * Ficha de expediente para el índice y para los casos relacionados.
 *
 * `index` es opcional: si se pasa, la tarjeta muestra el número de orden dentro
 * del archivo (01, 02…). Las demás vistas pueden seguir usando sólo `c`.
 */
export default function ExpedienteCard({ c, index }: { c: UFOCase; index?: number }) {
  const meta = caseTypeMeta[c.type as keyof typeof caseTypeMeta];
  const tone = CASE_TONE[c.type];
  const credTone = CRED_TONE[c.credibility];
  const extra = getExtra(c.id);
  // Si el caso no tiene artículo propio, se recurre a la foto del lugar, etiquetada como tal
  const isPlace = !extra.wiki && !!extra.wikiPlace;
  const { poster } = useWikiPoster(extra.wiki || extra.wikiPlace || '');
  const year = c.date.split('-')[0];
  const number = typeof index === 'number' ? String(index + 1).padStart(2, '0') : null;
  const imageAlt = poster && isPlace && extra.placeLabel ? `${extra.placeLabel}, lugar del caso` : c.title;

  return (
    <Link
      to={`/expedientes/${c.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-[2px] border border-ink/10 bg-paper-light transition-colors duration-200 hover:border-ink/40 focus-visible:border-ink"
    >
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden border-b border-ink/10 bg-paper-deep">
        {poster ? (
          <img
            src={poster}
            alt={imageAlt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        ) : (
          <>
            <div className="grid-lines absolute inset-0 opacity-70" aria-hidden="true" />
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 400 250"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <circle cx="200" cy="125" r="46" fill="none" stroke={tone} strokeOpacity="0.28" />
              <circle cx="200" cy="125" r="82" fill="none" stroke={tone} strokeOpacity="0.16" />
              <circle cx="200" cy="125" r="118" fill="none" stroke={tone} strokeOpacity="0.1" />
              <path d="M200 0v250M0 125h400" stroke={tone} strokeOpacity="0.12" />
              <path
                d="M200 36v14M200 104v14M200 132v14M200 200v14M46 125h14M104 125h14M282 125h14M338 125h14"
                stroke={tone}
                strokeOpacity="0.3"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <CaseTypeIcon
                type={c.type}
                color={tone}
                size={78}
                className="opacity-90 transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
              />
            </div>
          </>
        )}

        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          {number && (
            <span className="inline-flex h-6 min-w-[24px] items-center justify-center border border-ink/15 bg-paper-light/95 px-1.5 font-mono text-[9px] font-medium tracking-[0.08em] text-ink">
              {number}
            </span>
          )}
          <span
            className="ml-auto inline-flex items-center gap-1 border bg-paper-light/95 px-2 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.1em]"
            style={{ borderColor: `${credTone}66`, color: credTone }}
          >
            <Shield className="h-3 w-3" aria-hidden="true" />
            Evidencia {c.credibility}
          </span>
        </div>

        <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 border border-ink/15 bg-paper-light/95 px-2 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.1em] text-ink">
            <span className="h-1.5 w-1.5 shrink-0" style={{ backgroundColor: tone }} aria-hidden="true" />
            {meta.longLabel}
          </span>
          {poster && isPlace && extra.placeLabel && (
            <span className="inline-flex min-w-0 max-w-[55%] items-center gap-1 border border-ink/15 bg-paper-light/95 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-ink-soft">
              <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span className="truncate">{extra.placeLabel}</span>
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase leading-none tracking-[0.12em] text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3 w-3" aria-hidden="true" />
            {year}
          </span>
          <span className="h-2.5 w-px bg-ink/15" aria-hidden="true" />
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3 w-3" aria-hidden="true" />
            {c.country}
          </span>
        </div>

        <h3 className="mt-3 font-display text-[1.45rem] font-normal leading-[1.12] tracking-[-0.02em] text-ink transition-colors duration-200 group-hover:text-signal-dark sm:text-[1.55rem]">
          {c.title}
        </h3>
        <p className="mt-2.5 line-clamp-3 text-[13.5px] leading-[1.65] text-ink-soft">{c.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {c.tags.slice(0, 3).map((t: string) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-1 items-end">
          <div className="flex w-full items-center justify-between gap-3 border-t border-ink/10 pt-4">
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-faint">
              {number ? `Ficha ${number}` : 'Expediente'}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-ink-soft transition-colors duration-200 group-hover:text-signal-dark">
              Leer
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
