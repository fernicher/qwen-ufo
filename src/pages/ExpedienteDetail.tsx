import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Calendar,
  Shield,
  Users,
  FileText,
  Clock,
  Landmark,
  MonitorPlay,
  BookOpen,
  ExternalLink,
  FlaskConical,
  Plus,
  Minus,
  type LucideIcon,
} from 'lucide-react';
import { getExpediente } from '../data/expedientes';
import { investigators } from '../data/investigators';
import { ufoCases } from '../data/cases';
import { books } from '../data/books';
import { catalog, type CatalogItem, type CatalogType } from '../data/catalog';
import { getExtra } from '../data/expediente-extras';
import { hynekMeta } from '../data/hynek';
import { caseTypeMeta } from '../data/caseTypes';
import CaseTypeIcon from '../components/CaseTypeIcon';
import { CASE_TONE, CRED_LABEL, CRED_TONE, HYNEK_TONE } from '../data/caseVisuals';
import { catalogTypeMeta } from '../data/catalogTypes';
import CaseReactions from '../components/CaseReactions';
import ExpedienteCard from '../components/ExpedienteCard';
import type { Expediente } from '../types/expediente';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useWikiPoster } from '../hooks/useWikiPoster';

const statusLabels: Record<string, string> = {
  abierto: 'Investigación abierta',
  cerrado: 'Caso cerrado',
  'sin resolver': 'Sin resolver',
  clasificado: 'Clasificado',
};

const probabilityTone: Record<string, string> = {
  alta: '#12342E',
  media: '#745623',
  baja: '#B3371E',
  descartada: '#68736B',
};

/** Los acentos del catálogo también se traducen a la paleta editorial. */
const catalogTone: Record<CatalogType, string> = {
  pelicula: '#B3371E',
  serie: '#745623',
  documental: '#12342E',
};

/** Parsea 'YYYY-MM-DD' como fecha local para evitar que timezones detrás de UTC muestren el día anterior. */
const parseLocalDate = (dateStr: string) => new Date(`${dateStr}T00:00:00`);

const formatLongDate = (dateStr: string) =>
  parseLocalDate(dateStr).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });

const formatShortDate = (dateStr: string) =>
  parseLocalDate(dateStr).toLocaleDateString('es-ES', { year: 'numeric', month: 'short', day: 'numeric' });

const formatCoordinates = ([lat, lon]: [number, number]) =>
  `${Math.abs(lat).toFixed(4)}° ${lat >= 0 ? 'N' : 'S'} · ${Math.abs(lon).toFixed(4)}° ${lon >= 0 ? 'E' : 'O'}`;

const typeLabels: Record<string, string> = {
  avistamiento: 'Avistamiento',
  aterrizaje: 'Aterrizaje',
  contacto: 'Contacto',
  radar: 'Detección por radar',
  fotografico: 'Registro fotográfico',
};

export default function ExpedienteDetail() {
  const { id } = useParams<{ id: string }>();
  const exp = id ? getExpediente(id) : undefined;
  useDocumentTitle(exp ? exp.title : 'Expediente no encontrado');

  // Hooks siempre antes del retorno temprano: si se navega a un id inexistente
  // no debe cambiar el número de hooks entre renders.
  const extra = getExtra(exp?.id ?? '');
  const { poster } = useWikiPoster(extra.wiki || extra.wikiPlace || '');

  if (!exp) {
    return (
      <div className="shell flex min-h-[62vh] flex-col justify-center py-20 sm:py-28">
        <p className="eyebrow-lg text-ink-soft">
          <span className="inline-block h-2 w-2 bg-signal" aria-hidden="true" />
          Archivo de casos
        </p>
        <h1 className="mt-5 max-w-[16ch] font-display text-[clamp(2.4rem,5.4vw,4.4rem)] font-normal leading-[0.98] tracking-[-0.035em] text-ink">
          Expediente no encontrado
        </h1>
        <p className="deck mt-5 max-w-xl">
          El enlace puede haber cambiado o el expediente no forma parte del archivo. El índice reúne todos
          los casos disponibles.
        </p>
        <div className="mt-8">
          <Link to="/expedientes" className="btn btn-primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Volver al índice
          </Link>
        </div>
      </div>
    );
  }

  const place = exp.city
    ? [exp.city, exp.region, exp.country].filter(Boolean).join(', ')
    : `${exp.location}, ${exp.country}`;
  const isPlace = !extra.wiki && !!extra.wikiPlace;

  const relatedInvestigators = investigators.filter((inv) => exp.relatedInvestigators.includes(inv.id));

  const relatedCases = ufoCases
    .filter((c) => c.id !== exp.id && (c.type === exp.type || c.country === exp.country))
    .sort((a, b) =>
      a.type === exp.type && b.type !== exp.type
        ? -1
        : a.country === exp.country && b.country !== exp.country
          ? -1
          : 0,
    )
    .slice(0, 3);

  const relatedBooks = books.filter((b) => Array.isArray(b.relatedCases) && b.relatedCases.includes(exp.id));
  // Cine y documentales del catálogo que tratan justamente este caso
  const relatedTitles = catalog.filter((c) => c.caseId === exp.id);

  // Los sumarios muy largos se componen como entradilla de cuerpo, no como
  // standfirst serif: así la cabecera no se convierte en un muro de texto.
  const isLongLead = exp.fullDescription.length > 420;
  const hasResponse = Boolean(exp.officialResponse || exp.culturalImpact);
  const visibleSections: string[] = [
    exp.witnesses.length > 0 ? 'testigos' : '',
    exp.hypotheses.length > 0 ? 'hipotesis' : '',
    exp.documents.length > 0 ? 'documentos' : '',
    exp.timeline.length > 0 ? 'cronologia' : '',
    hasResponse ? 'respuesta' : '',
    'videos',
    relatedBooks.length > 0 ? 'bibliografia' : '',
  ].filter(Boolean);
  const num = (key: string) => String(visibleSections.indexOf(key) + 1).padStart(2, '0');

  const typeTone = CASE_TONE[exp.type];
  const credTone = CRED_TONE[exp.credibility];
  const hynekTone = exp.hynek ? HYNEK_TONE[exp.hynek] : null;
  const typeLabel = typeLabels[exp.type] ?? caseTypeMeta[exp.type as keyof typeof caseTypeMeta].longLabel;

  return (
    <article className="min-h-screen bg-paper">
      <ReadingProgress />

      <div className="shell pt-6 sm:pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-4">
          <Link
            to="/expedientes"
            className="inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink-soft transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Volver a expedientes
          </Link>
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink-faint">Exp. {exp.id}</p>
        </div>
      </div>

      <div className="shell pb-16 pt-8 sm:pt-10">
        <div className="grid gap-x-10 gap-y-8 lg:grid-cols-12 lg:gap-x-12">
          {/* Cabecera editorial */}
          <header className="min-w-0 lg:col-span-7 lg:col-start-1 lg:row-start-1 xl:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="tag"
                style={{ borderColor: `${credTone}55`, backgroundColor: `${credTone}10`, color: credTone }}
              >
                <Shield className="h-3 w-3" aria-hidden="true" />
                Evidencia {exp.credibility} · {CRED_LABEL[exp.credibility]}
              </span>
              <span className="tag">{statusLabels[exp.investigationStatus] ?? exp.investigationStatus}</span>
              <span className="tag" style={{ borderColor: `${typeTone}44`, color: typeTone }}>
                <span className="h-1.5 w-1.5" style={{ backgroundColor: typeTone }} aria-hidden="true" />
                {typeLabel}
              </span>
              {exp.hynek && hynekTone && (
                <span
                  className="tag"
                  style={{ borderColor: `${hynekTone}44`, color: hynekTone }}
                  title={hynekMeta[exp.hynek].description}
                >
                  <span className="h-1.5 w-1.5" style={{ backgroundColor: hynekTone }} aria-hidden="true" />
                  {hynekMeta[exp.hynek].label} · {hynekMeta[exp.hynek].name}
                </span>
              )}
            </div>

            <h1 className="mt-6 max-w-[18ch] text-balance font-display text-[clamp(2.6rem,5vw,4.7rem)] font-normal leading-[0.98] tracking-[-0.035em] text-ink">
              {exp.title}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase leading-none tracking-[0.12em] text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                {formatLongDate(exp.date)}
              </span>
              <span className="hidden h-3 w-px bg-ink/15 sm:block" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                {place}
              </span>
            </div>

            <p
              className={
                isLongLead
                  ? 'mt-6 max-w-[68ch] text-[16px] leading-[1.8] text-ink-soft sm:text-[17px]'
                  : 'mt-6 max-w-[64ch] font-display text-[clamp(1.25rem,1.75vw,1.5rem)] font-normal leading-[1.5] tracking-[-0.005em] text-ink-soft'
              }
            >
              {exp.fullDescription}
            </p>
          </header>

          {/* Imagen principal o lámina de archivo */}
          <figure className="min-w-0 lg:col-span-7 lg:col-start-1 lg:row-start-2 xl:col-span-8">
            {poster ? (
              <div className="relative overflow-hidden border border-ink/10 bg-paper-deep">
                <img
                  src={poster}
                  alt={isPlace && extra.placeLabel ? `${extra.placeLabel}, lugar del caso` : exp.title}
                  className="aspect-[16/9] w-full object-cover"
                />
                {isPlace && (
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 border border-ink/15 bg-paper-light/95 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-ink">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    Imagen del lugar, no del suceso
                  </span>
                )}
              </div>
            ) : (
              <CasePlate exp={exp} />
            )}
            <figcaption className="mt-3 flex items-start gap-2 font-mono text-[9px] uppercase leading-[1.7] tracking-[0.12em] text-ink-muted">
              <span className="mt-[5px] h-1.5 w-1.5 shrink-0 bg-signal" aria-hidden="true" />
              <span>
                {poster
                  ? isPlace
                    ? `Imagen del lugar del caso: ${extra.placeLabel ?? 'ubicación'}. No es una imagen del suceso. Fuente: Wikipedia.`
                    : 'Imagen de referencia del expediente. Fuente: Wikipedia.'
                  : 'Lámina de archivo del tipo de caso. Sin imagen de referencia disponible.'}
              </span>
            </figcaption>
          </figure>

          {/* Ficha técnica y material de referencia */}
          <aside className="min-w-0 lg:col-span-5 lg:col-start-8 lg:row-span-3 lg:row-start-1 xl:col-span-4 xl:col-start-9">
            <div className="space-y-6 lg:sticky lg:top-[96px]">
              <div className="border border-ink/15 bg-paper-light">
                <div className="flex items-center justify-between gap-3 border-b border-ink/15 px-5 py-4">
                  <h2 className="eyebrow text-ink">Ficha técnica</h2>
                  <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-ink-faint">
                    {String(parseLocalDate(exp.date).getFullYear())}
                  </span>
                </div>
                <dl className="px-5 py-1">
                  <FichaRow label="Fecha" value={formatLongDate(exp.date)} />
                  <FichaRow label="Lugar" value={place} />
                  <FichaRow label="Tipo" value={typeLabel} />
                  <FichaRow label="Evidencia" value={`${exp.credibility} · ${CRED_LABEL[exp.credibility]}`} />
                  <FichaRow
                    label="Escala Hynek"
                    value={
                      exp.hynek
                        ? `${hynekMeta[exp.hynek].label} · ${hynekMeta[exp.hynek].name}`
                        : 'Sin nivel asignado'
                    }
                  />
                  <FichaRow label="Estado" value={statusLabels[exp.investigationStatus] ?? exp.investigationStatus} />
                  <FichaRow label="Coordenadas" value={formatCoordinates(exp.coordinates)} mono />
                </dl>
                <div className="border-t border-ink/15 p-5">
                  <Link to={`/mapa?case=${exp.id}`} className="btn btn-primary w-full">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    Ver en el mapa
                  </Link>
                </div>
              </div>

              {exp.tags.length > 0 && (
                <div className="border-t border-ink/15 pt-5">
                  <h2 className="eyebrow text-ink">Etiquetas</h2>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {exp.tags.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {relatedInvestigators.length > 0 && (
                <div className="border-t border-ink/15 pt-5">
                  <h2 className="eyebrow text-ink">Investigadores relacionados</h2>
                  <ul className="mt-1 divide-y divide-ink/10">
                    {relatedInvestigators.map((inv) => (
                      <li key={inv.id}>
                        <Link
                          to={`/investigadores?highlight=${inv.id}`}
                          className="group flex items-start justify-between gap-3 py-3"
                        >
                          <span className="min-w-0">
                            <span className="block font-display text-[1.12rem] leading-tight text-ink transition-colors group-hover:text-signal-dark">
                              {inv.name}
                            </span>
                            <span className="mt-1 block text-xs leading-snug text-ink-muted">{inv.specialty}</span>
                          </span>
                          <ArrowUpRight
                            className="mt-1 h-3.5 w-3.5 shrink-0 text-ink-faint transition-colors group-hover:text-signal-dark"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>

          {/* Cuerpo del expediente */}
          <div className="min-w-0 space-y-12 lg:col-span-7 lg:col-start-1 lg:row-start-3 lg:space-y-14 xl:col-span-8">
            {exp.witnesses.length > 0 && (
              <section aria-label="Testigos">
                <SectionHead
                  index={num('testigos')}
                  title="Testigos"
                  icon={Users}
                  meta={`${exp.witnesses.length} ${exp.witnesses.length === 1 ? 'testimonio' : 'testimonios'}`}
                />
                <ol className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
                  {exp.witnesses.map((w, i) => (
                    <li
                      key={i}
                      className="grid gap-3 py-6 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] sm:gap-8"
                    >
                      <div>
                        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink-faint">
                          Testigo {String(i + 1).padStart(2, '0')}
                        </p>
                        <p className="mt-2 font-display text-[1.2rem] font-normal leading-[1.15] tracking-[-0.01em] text-ink">
                          {w.name}
                        </p>
                        <p className="mt-1 text-xs leading-snug text-ink-muted">{w.role}</p>
                        <span className="tag mt-3">Credibilidad {w.credibility}</span>
                      </div>
                      <div className="min-w-0">
                        {w.testimony ? (
                          <blockquote className="border-l-2 border-signal/50 pl-4 text-[15px] leading-[1.8] text-ink-soft sm:pl-5">
                            {w.testimony}
                          </blockquote>
                        ) : (
                          <p className="text-sm leading-relaxed text-ink-muted">
                            Sin testimonio textual en el archivo.
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {exp.hypotheses.length > 0 && (
              <section aria-label="Hipótesis">
                <SectionHead
                  index={num('hipotesis')}
                  title="Hipótesis"
                  icon={FlaskConical}
                  meta={`${exp.hypotheses.length} hipótesis`}
                />
                <div className="mt-6 border-t border-ink/10">
                  {exp.hypotheses.map((h) => {
                    const tone = probabilityTone[h.probability] ?? '#68736B';
                    return (
                      <article key={h.id} className="border-b border-ink/10 py-7">
                        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                          <h3 className="max-w-[34ch] font-display text-[1.35rem] font-normal leading-[1.15] tracking-[-0.015em] text-ink sm:text-[1.5rem]">
                            {h.title}
                          </h3>
                          <span
                            className="tag shrink-0"
                            style={{ borderColor: `${tone}55`, color: tone }}
                          >
                            <span className="h-1.5 w-1.5" style={{ backgroundColor: tone }} aria-hidden="true" />
                            Probabilidad {h.probability}
                          </span>
                        </div>
                        <p className="mt-3 max-w-[68ch] text-[15px] leading-[1.8] text-ink-soft">{h.description}</p>

                        <div className="mt-5 grid gap-5 border-t border-ink/10 pt-5 sm:grid-cols-2 sm:gap-8">
                          <div>
                            <p className="eyebrow flex items-center gap-1.5 text-field">
                              <Plus className="h-3 w-3" aria-hidden="true" />
                              A favor
                            </p>
                            <ul className="mt-2.5 space-y-2">
                              {h.evidence.map((e, i) => (
                                <li key={i} className="flex gap-2 text-[13.5px] leading-[1.65] text-ink-soft">
                                  <span className="mt-[9px] h-1 w-1 shrink-0 bg-field" aria-hidden="true" />
                                  <span>{e}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="eyebrow flex items-center gap-1.5 text-signal-dark">
                              <Minus className="h-3 w-3" aria-hidden="true" />
                              En contra
                            </p>
                            <ul className="mt-2.5 space-y-2">
                              {h.counterEvidence.map((e, i) => (
                                <li key={i} className="flex gap-2 text-[13.5px] leading-[1.65] text-ink-soft">
                                  <span className="mt-[9px] h-1 w-1 shrink-0 bg-signal-dark" aria-hidden="true" />
                                  <span>{e}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-muted">
                          Fuente: {h.source}
                        </p>
                      </article>
                    );
                  })}
                </div>
              </section>
            )}

            {exp.documents.length > 0 && (
              <section aria-label="Documentos">
                <SectionHead
                  index={num('documentos')}
                  title="Documentos"
                  icon={FileText}
                  meta={`${exp.documents.length} ${exp.documents.length === 1 ? 'documento' : 'documentos'}`}
                />
                <ol className="mt-6 border-t border-ink/10">
                  {exp.documents.map((d) => (
                    <li
                      key={d.id}
                      className="grid gap-4 border-b border-ink/10 py-6 sm:grid-cols-[2.5rem_minmax(0,1fr)] sm:gap-5"
                    >
                      <span
                        className="hidden h-9 w-9 items-center justify-center border border-ink/15 bg-paper-deep text-ink-soft sm:flex"
                        aria-hidden="true"
                      >
                        <FileText className="h-4 w-4" strokeWidth={1.5} />
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                          <h3 className="max-w-[40ch] font-display text-[1.2rem] font-normal leading-[1.2] tracking-[-0.01em] text-ink sm:text-[1.3rem]">
                            {d.title}
                          </h3>
                          <span className="tag shrink-0">{d.classification}</span>
                        </div>
                        <p className="mt-2 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.12em] text-ink-muted">
                          {[d.agency, String(parseLocalDate(d.date).getFullYear()), `${d.pages} pág.`]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                        <p className="mt-2.5 max-w-[68ch] text-[14px] leading-[1.75] text-ink-soft">{d.summary}</p>
                        {d.downloadUrl && (
                          <a
                            href={d.downloadUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link-arrow mt-3 text-signal-dark hover:text-signal"
                          >
                            Descargar documento
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {exp.timeline.length > 0 && (
              <section aria-label="Cronología">
                <SectionHead
                  index={num('cronologia')}
                  title="Cronología"
                  icon={Clock}
                  meta={`${exp.timeline.length} ${exp.timeline.length === 1 ? 'hito' : 'hitos'}`}
                />
                <ol className="mt-7 border-l border-ink/15 pl-6 sm:pl-8">
                  {exp.timeline.map((t, i) => (
                    <li
                      key={i}
                      className="relative grid grid-cols-[4.75rem_minmax(0,1fr)] items-baseline gap-3 pb-6 last:pb-0 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-5"
                    >
                      <span
                        className="absolute -left-[28px] top-[6px] h-2 w-2 rounded-full bg-ink ring-4 ring-paper sm:-left-[36px]"
                        aria-hidden="true"
                      />
                      <time
                        dateTime={t.date}
                        className="font-mono text-[10px] uppercase leading-[1.7] tracking-[0.06em] text-ink-muted tabular-nums"
                      >
                        {formatShortDate(t.date)}
                      </time>
                      <p className="text-[14.5px] leading-[1.75] text-ink-soft">{t.event}</p>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {hasResponse && (
              <section aria-label="Respuesta oficial e impacto">
                <SectionHead
                  index={num('respuesta')}
                  title="Respuesta oficial e impacto"
                  icon={Landmark}
                />
                <div className="surface-dark blueprint-dark mt-6 p-6 sm:p-8">
                  {exp.officialResponse && (
                    <div>
                      <p className="eyebrow-lg text-sand">
                        <span className="inline-block h-2 w-2 bg-signal" aria-hidden="true" />
                        Postura oficial
                      </p>
                      <p className="mt-4 max-w-[62ch] font-display text-[clamp(1.2rem,1.8vw,1.45rem)] font-normal leading-[1.5] text-paper">
                        {exp.officialResponse}
                      </p>
                    </div>
                  )}
                  {exp.culturalImpact && (
                    <div className={exp.officialResponse ? 'mt-7 border-t border-paper/15 pt-6' : ''}>
                      <p className="eyebrow-lg text-sand">
                        <span className="inline-block h-2 w-2 bg-sand/60" aria-hidden="true" />
                        Impacto cultural
                      </p>
                      <p className="mt-3 max-w-[64ch] text-[15px] leading-[1.8] text-paper/80">{exp.culturalImpact}</p>
                    </div>
                  )}
                </div>
              </section>
            )}

            <CaseReactions caso={exp.id} />

            <section aria-label="Videos y documentales">
              <SectionHead index={num('videos')} title="Videos y documentales" icon={MonitorPlay} />
              <div className="mt-6">
                {relatedTitles.length > 0 && (
                  <>
                    <p className="max-w-[64ch] text-sm leading-relaxed text-ink-soft">
                      {relatedTitles.length === 1 ? 'Este título del catálogo trata' : 'Estos títulos del catálogo tratan'}{' '}
                      el caso.
                    </p>
                    <ul className="mt-4 border-t border-ink/10">
                      {relatedTitles.map((t) => (
                        <li key={t.id}>
                          <CatalogRow item={t} />
                        </li>
                      ))}
                    </ul>
                    <Link to="/catalogo" className="link-arrow mt-5 text-ink-soft hover:text-ink">
                      Ver todo el catálogo
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </>
                )}

                <p className="mt-6 max-w-[64ch] text-sm leading-relaxed text-ink-soft">
                  {relatedTitles.length > 0 ? 'Más material' : 'Documentales, análisis y material de archivo'} sobre
                  este caso en YouTube.
                </p>
                <a
                  href={extra.youtubeQuery}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline mt-4"
                >
                  <MonitorPlay className="h-4 w-4" aria-hidden="true" />
                  Ver videos sobre este caso
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </section>

            {relatedBooks.length > 0 && (
              <section aria-label="Bibliografía relacionada">
                <SectionHead
                  index={num('bibliografia')}
                  title="Bibliografía relacionada"
                  icon={BookOpen}
                  meta={`${relatedBooks.length} ${relatedBooks.length === 1 ? 'título' : 'títulos'}`}
                />
                <ul className="mt-6 border-t border-ink/10">
                  {relatedBooks.map((b) => (
                    <li key={b.id}>
                      <a
                        href={b.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-start justify-between gap-4 border-b border-ink/10 py-4"
                      >
                        <span className="flex min-w-0 items-start gap-3">
                          <BookOpen className="mt-1 h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                          <span className="min-w-0">
                            <span className="block font-display text-[1.15rem] leading-snug text-ink transition-colors group-hover:text-signal-dark">
                              {b.title}
                            </span>
                            <span className="mt-1 block font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink-muted">
                              {b.authors.join(', ')} · {b.year}
                            </span>
                          </span>
                        </span>
                        <ExternalLink
                          className="mt-1.5 h-3.5 w-3.5 shrink-0 text-ink-faint transition-colors group-hover:text-ink"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
                <Link to="/biblioteca" className="link-arrow mt-5 text-ink-soft hover:text-ink">
                  Ver toda la biblioteca
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </section>
            )}
          </div>
        </div>
      </div>

      {relatedCases.length > 0 && (
        <section className="border-t border-ink/15 bg-paper-deep">
          <div className="shell py-14 sm:py-20">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">Seguir leyendo</p>
                <h2 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.8rem)] font-normal leading-none tracking-[-0.03em] text-ink">
                  Casos relacionados
                </h2>
              </div>
              <Link to="/expedientes" className="link-arrow text-ink-soft hover:text-ink">
                Ver todo el archivo
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {relatedCases.map((c) => (
                <ExpedienteCard key={c.id} c={c} index={ufoCases.findIndex((x) => x.id === c.id)} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}

/** Barra fina de progreso de lectura, fuera del contenedor animado de la página. */
function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return createPortal(
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px]" aria-hidden="true">
      <div
        className="h-full bg-signal transition-[width] duration-150 ease-out motion-reduce:transition-none"
        style={{ width: `${progress * 100}%` }}
      />
    </div>,
    document.body,
  );
}

/** Fila de la ficha técnica: etiqueta en mono, valor en tinta. */
function FichaRow({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="grid grid-cols-[6.25rem_minmax(0,1fr)] items-baseline gap-3 border-b border-ink/10 py-3 last:border-b-0">
      <dt className="field-label">{label}</dt>
      <dd
        className={`min-w-0 break-words text-right text-[13px] leading-snug text-ink ${
          mono ? 'font-mono text-[11px] tracking-[0.01em]' : ''
        }`}
      >
        {value}
      </dd>
    </div>
  );
}

/** Título de sección con número de orden, icono y contador. */
function SectionHead({
  index,
  title,
  icon: Icon,
  meta,
}: {
  index: string;
  title: string;
  icon: LucideIcon;
  meta?: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 border-t border-ink/15 pt-5">
      <div className="flex items-center gap-3">
        <span className="font-mono text-[10px] font-medium tracking-[0.18em] text-signal" aria-hidden="true">
          {index}
        </span>
        <Icon className="h-[18px] w-[18px] shrink-0 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
        <h2 className="font-display text-[clamp(1.65rem,2.5vw,2.1rem)] font-normal leading-none tracking-[-0.02em] text-ink">
          {title}
        </h2>
      </div>
      {meta && (
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-muted">{meta}</span>
      )}
    </div>
  );
}

/** Lámina abstracta para expedientes sin imagen: coordenadas, tipo de caso y registro. */
function CasePlate({ exp }: { exp: Expediente }) {
  return (
    <div className="blueprint-dark relative overflow-hidden border border-ink/15 bg-field-deep">
      <svg
        className="pointer-events-none absolute -right-16 top-1/2 h-[400px] w-[400px] -translate-y-1/2 text-paper sm:-right-10"
        viewBox="0 0 200 200"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" strokeOpacity="0.12" />
        <circle cx="100" cy="100" r="64" fill="none" stroke="currentColor" strokeOpacity="0.16" />
        <circle cx="100" cy="100" r="36" fill="none" stroke="currentColor" strokeOpacity="0.22" />
        <path d="M100 0v200M0 100h200" stroke="currentColor" strokeOpacity="0.1" />
      </svg>
      <div className="relative flex min-h-[230px] flex-col justify-between gap-8 p-6 sm:min-h-[290px] sm:flex-row sm:items-center sm:p-9">
        <div className="min-w-0">
          <p className="eyebrow-lg text-sand">
            <span className="inline-block h-2 w-2 bg-signal" aria-hidden="true" />
            Registro de archivo
          </p>
          <p className="mt-4 font-display text-[clamp(2rem,4.2vw,3.2rem)] font-normal leading-[1.02] tracking-[-0.03em] text-paper">
            {caseTypeMeta[exp.type as keyof typeof caseTypeMeta].longLabel}
          </p>
          <p className="mt-4 font-mono text-[10px] uppercase leading-[1.9] tracking-[0.14em] text-paper/60">
            Exp. {exp.id}
            <br />
            {formatCoordinates(exp.coordinates)}
          </p>
        </div>
        <CaseTypeIcon
          type={exp.type}
          color="#D7C6A8"
          size={128}
          className="relative shrink-0 opacity-90"
        />
      </div>
    </div>
  );
}

/**
 * Ficha compacta de una película o documental que trata este caso.
 *
 * El catálogo sigue siendo el listado completo; esto es una referencia cruzada,
 * igual que la bibliografía relacionada: quien está leyendo el expediente no
 * tiene por qué salir a buscar entre 51 títulos cuál habla de lo que acaba de
 * leer. Por eso el bloque cierra con un enlace al catálogo entero.
 */
function CatalogRow({ item }: { item: CatalogItem }) {
  const { poster } = useWikiPoster(item.wiki);
  const meta = catalogTypeMeta[item.type];
  const Icon = meta.icon;
  const tone = catalogTone[item.type];
  const justWatch = `https://www.justwatch.com/ar/buscar?q=${encodeURIComponent(item.title)}`;

  return (
    <a
      href={justWatch}
      target="_blank"
      rel="noopener noreferrer"
      className="group grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-4 border-b border-ink/10 py-4 transition-colors hover:border-ink/30 sm:grid-cols-[3rem_minmax(0,1fr)_auto]"
    >
      <div className="flex h-[4.5rem] w-12 items-center justify-center overflow-hidden rounded-[2px] border border-ink/10 bg-paper-deep">
        {poster ? (
          <img src={poster} alt={item.title} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <Icon className="h-5 w-5" style={{ color: tone }} strokeWidth={1.5} aria-hidden="true" />
        )}
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="tag" style={{ borderColor: `${tone}44`, color: tone }}>
            {meta.label}
          </span>
          <span className="font-mono text-[10px] tracking-[0.08em] text-ink-muted">{item.year}</span>
        </div>
        <p className="mt-1.5 truncate font-display text-[1.12rem] leading-tight text-ink transition-colors group-hover:text-signal-dark">
          {item.title}
        </p>
        <p className="mt-0.5 truncate text-xs text-ink-muted">{item.director}</p>
      </div>

      <span className="hidden items-center gap-1 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-muted transition-colors group-hover:text-ink sm:inline-flex">
        Dónde ver
        <ExternalLink className="h-3 w-3" aria-hidden="true" />
      </span>
    </a>
  );
}
