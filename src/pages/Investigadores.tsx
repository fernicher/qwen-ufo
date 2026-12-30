import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Globe, BookOpen, Award, FileText } from 'lucide-react';
import { investigators, credLabels } from '../data/investigators';
import { expedientes } from '../data/expedientes';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageHero from '../components/PageHero';
import { useWikiPoster } from '../hooks/useWikiPoster';
import type { Investigator } from '../data/investigators';

/**
 * Clasificación editorial de credibilidad, traducida a la paleta del archivo.
 * Los datos traen sus propias clases de color anteriores; el mapeo vive aquí
 * para no tocar `src/data`.
 */
const CRED_TONE: Record<string, string> = {
  referente: 'border-field/25 bg-field/[0.07] text-field',
  activo: 'border-signal/30 bg-signal-soft text-signal-dark',
  histórico: 'border-brass/40 bg-brass/10 text-[#745623]',
  controvertido: 'border-ink/25 bg-paper-deep text-ink-soft',
};

const credTone = (credibility: string) => CRED_TONE[credibility] ?? 'border-ink/20 bg-paper text-ink-soft';

const pad = (n: number) => String(n + 1).padStart(2, '0');

/** Retrato desde Wikipedia; si no hay artículo o foto, cae al monograma serif. */
function InvestigatorAvatar({ inv }: { inv: Investigator }) {
  const { poster } = useWikiPoster(inv.wiki || '');
  const initials = inv.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2);
  return (
    <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden border border-ink/15 bg-paper-deep">
      {poster ? (
        <img src={poster} alt={inv.name} loading="lazy" className="h-full w-full object-cover" />
      ) : (
        <span className="font-display text-2xl leading-none text-field" aria-hidden="true">
          {initials}
        </span>
      )}
    </div>
  );
}

export default function Investigadores() {
  useDocumentTitle('Investigadores');
  const [searchParams] = useSearchParams();
  const highlightId = searchParams.get('highlight');
  const [countryFilter, setCountryFilter] = useState<string>('todos');
  const refs = useRef<Record<string, HTMLElement | null>>({});

  const relatedCasesByInvestigator = useMemo(() => {
    const map: Record<string, { id: string; title: string }[]> = {};
    Object.values(expedientes).forEach((exp) => {
      exp.relatedInvestigators.forEach((invId) => {
        if (!map[invId]) map[invId] = [];
        map[invId].push({ id: exp.id, title: exp.title });
      });
    });
    return map;
  }, []);

  const countries = useMemo(() => {
    const set = new Set(investigators.map((i) => i.country));
    return ['todos', ...Array.from(set)];
  }, []);

  const filtered = countryFilter === 'todos' ? investigators : investigators.filter((i) => i.country === countryFilter);

  useEffect(() => {
    if (highlightId && refs.current[highlightId]) {
      refs.current[highlightId]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [highlightId]);

  return (
    <div className="bg-paper pb-20 sm:pb-28">
      <PageHero
        scene="investigadores"
        accent="#12342E"
        badge="Mentes detrás del fenómeno"
        title="Investigadores"
        subtitle="Las figuras que documentaron, analizaron o divulgaron el fenómeno OVNI/UAP"
      />

      <section className="shell pt-10 sm:pt-14" aria-labelledby="fichas-investigadores">
        <div className="flex flex-col gap-6 border-b border-ink/15 pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Índice de referencia</p>
            <h2
              id="fichas-investigadores"
              className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-normal leading-[1.02] tracking-[-0.03em] text-ink"
            >
              Fichas de investigadores
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
              País, obra y vínculo con los expedientes de cada figura. La clasificación es editorial y orienta la
              lectura; no es una acreditación institucional.
            </p>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted" aria-live="polite">
            {filtered.length} de {investigators.length} fichas
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-2 pt-5"
          role="group"
          aria-label="Filtrar investigadores por país"
        >
          <span className="eyebrow mr-2">País</span>
          {countries.map((c) => {
            const active = countryFilter === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCountryFilter(c)}
                aria-pressed={active}
                className={`chip ${active ? 'chip-active' : ''}`}
              >
                {c === 'todos' ? 'Todos' : c}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-8 border border-ink/15 bg-paper-light p-6 sm:p-9">
            <p className="eyebrow">Sin fichas</p>
            <h3 className="mt-3 font-display text-[1.8rem] leading-[1.06] tracking-[-0.025em] text-ink">
              No hay investigadores para este país
            </h3>
            <button type="button" onClick={() => setCountryFilter('todos')} className="btn btn-outline btn-sm mt-5">
              Ver todos los países
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((inv, index) => {
              const label = credLabels[inv.credibility] || inv.credibility;
              const relatedCases = relatedCasesByInvestigator[inv.id] || [];
              const isHighlighted = highlightId === inv.id;
              return (
                <article
                  key={inv.id}
                  ref={(el) => {
                    refs.current[inv.id] = el;
                  }}
                  className={`flex h-full scroll-mt-28 flex-col border transition-colors duration-200 ${
                    isHighlighted
                      ? 'border-signal bg-signal-soft/30'
                      : 'border-ink/15 bg-paper-light hover:border-ink/40'
                  }`}
                >
                  <div
                    className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b px-5 py-3.5 sm:px-6 ${
                      isHighlighted ? 'border-signal/30' : 'border-ink/10'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                        Ficha {pad(index)}
                      </span>
                      {isHighlighted && (
                        <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-signal-dark">
                          <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                          Señalada
                        </span>
                      )}
                    </span>
                    <span className={`tag ${credTone(inv.credibility)}`}>
                      <Award className="h-3 w-3" aria-hidden="true" />
                      {label}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-start gap-4">
                      <InvestigatorAvatar inv={inv} />
                      <div className="min-w-0">
                        <h3 className="font-display text-[1.5rem] leading-[1.06] tracking-[-0.02em] text-ink">
                          <Link
                            to={`/investigadores/${inv.id}`}
                            className="decoration-signal/60 decoration-1 underline-offset-[5px] transition-colors duration-200 hover:text-signal-dark hover:underline"
                          >
                            {inv.name}
                          </Link>
                        </h3>
                        <p className="mt-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                          <Globe className="h-3 w-3 shrink-0" aria-hidden="true" />
                          {inv.country}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-field">
                      {inv.specialty}
                    </p>
                    <p className="mt-2.5 text-[14px] leading-[1.7] text-ink-soft">{inv.bio}</p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {inv.works.map((w) => (
                        <span
                          key={w}
                          className="inline-flex items-start gap-1.5 border border-ink/10 bg-paper px-2 py-1.5 font-mono text-[9.5px] leading-snug text-ink-soft"
                        >
                          <BookOpen className="mt-px h-3 w-3 shrink-0 text-ink-muted" aria-hidden="true" />
                          {w}
                        </span>
                      ))}
                    </div>

                    {relatedCases.length > 0 && (
                      <div className="mt-5 border-t border-ink/10 pt-4">
                        <p className="eyebrow">Casos relacionados</p>
                        <ul className="mt-2.5 space-y-1.5">
                          {relatedCases.map((c) => (
                            <li key={c.id}>
                              <Link
                                to={`/expedientes/${c.id}`}
                                className="group inline-flex items-start gap-2 text-[13px] leading-snug text-ink-soft transition-colors hover:text-ink"
                              >
                                <FileText
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-faint"
                                  aria-hidden="true"
                                />
                                <span className="underline decoration-ink/20 underline-offset-2 group-hover:decoration-signal">
                                  {c.title}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
