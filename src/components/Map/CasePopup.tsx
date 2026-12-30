import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { UFOCase } from '../../data/cases';
import { hynekMeta } from '../../data/hynek';
import { caseTypeMeta } from '../../data/caseTypes';
import { CASE_TONE, CRED_LABEL, CRED_TONE, HYNEK_TONE } from '../../data/caseVisuals';

/**
 * Ficha del popup cartográfico. Se renderiza dentro del popup de Leaflet, así
 * que evita fondos translúcidos y sombras propias: la tarjeta la dibuja el CSS
 * del mapa y acá sólo va el contenido editorial.
 */
export default function CasePopup({ caseData }: { caseData: UFOCase }) {
  const tone = CASE_TONE[caseData.type];
  const credTone = CRED_TONE[caseData.credibility];
  const hynek = caseData.hynek ? hynekMeta[caseData.hynek] : null;
  const hynekTone = caseData.hynek ? HYNEK_TONE[caseData.hynek] : null;
  const place = caseData.city
    ? [caseData.city, caseData.region, caseData.country].filter(Boolean).join(', ')
    : caseData.country;
  const dateLabel = new Date(`${caseData.date}T00:00:00`).toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <article className="w-[300px] max-w-[calc(100vw-5.5rem)] bg-paper-light p-5 text-ink">
      <div className="flex items-center justify-between gap-3 border-b border-ink/15 pb-3 pr-6">
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink-muted">Expediente</p>
        <span
          className="inline-flex items-center gap-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.1em]"
          style={{ color: credTone }}
        >
          <span className="h-1.5 w-1.5 shrink-0" style={{ backgroundColor: credTone }} aria-hidden="true" />
          Evidencia {caseData.credibility} · {CRED_LABEL[caseData.credibility]}
        </span>
      </div>

      <h3 className="mt-3.5 font-display text-[1.4rem] font-normal leading-[1.1] tracking-[-0.02em] text-ink">
        {caseData.title}
      </h3>

      <div className="mt-3 flex flex-col gap-1.5 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.08em] text-ink-muted">
        <span className="inline-flex items-start gap-1.5">
          <Calendar className="mt-[2px] h-3 w-3 shrink-0" aria-hidden="true" />
          {dateLabel}
        </span>
        <span className="inline-flex items-start gap-1.5">
          <MapPin className="mt-[2px] h-3 w-3 shrink-0" aria-hidden="true" />
          {place}
        </span>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <span className="tag" style={{ borderColor: `${tone}44`, color: tone }}>
          <span className="h-1.5 w-1.5" style={{ backgroundColor: tone }} aria-hidden="true" />
          {caseTypeMeta[caseData.type].label}
        </span>
        {hynek && hynekTone && (
          <span
            className="tag"
            style={{ borderColor: `${hynekTone}44`, color: hynekTone }}
            title={hynek.description}
          >
            <span className="h-1.5 w-1.5" style={{ backgroundColor: hynekTone }} aria-hidden="true" />
            {hynek.label} · {hynek.name}
          </span>
        )}
      </div>

      <p className="mt-3.5 line-clamp-4 text-[13px] leading-[1.65] text-ink-soft">{caseData.description}</p>

      <Link
        to={`/expedientes/${caseData.id}`}
        className="btn btn-primary mt-4 min-h-[42px] w-full px-4 text-[10px]"
      >
        Ver expediente completo
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </Link>
    </article>
  );
}
