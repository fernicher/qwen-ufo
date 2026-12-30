import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ChevronDown, Crosshair, Filter, RotateCcw } from 'lucide-react';
import InteractiveMap from '../components/Map/InteractiveMap';
import { ufoCases } from '../data/cases';
import type { CaseType, Credibility, HynekScale, UFOCase } from '../data/cases';
import { caseTypeMeta } from '../data/caseTypes';
import { hynekMeta, HYNEK_ORDER } from '../data/hynek';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CASE_TONE, CRED_LABEL, CRED_TONE, HYNEK_TONE } from '../data/caseVisuals';

const TYPE_ORDER: CaseType[] = ['avistamiento', 'aterrizaje', 'contacto', 'radar', 'fotografico'];
const CREDIBILITIES: Credibility[] = ['A', 'B', 'C'];

/** Índice de casos del atlas: cada fila abre la ficha y ofrece ubicar el caso en el mapa. */
function CaseList({
  cases,
  selectedCaseId,
  onLocate,
}: {
  cases: UFOCase[];
  selectedCaseId: string | null;
  onLocate: (id: string) => void;
}) {
  if (cases.length === 0) {
    return (
      <p className="py-8 text-center text-sm leading-relaxed text-ink-muted">
        Ningún caso coincide con los filtros.
      </p>
    );
  }

  return (
    <ol className="divide-y divide-ink/10">
      {cases.map((c) => {
        const isSelected = selectedCaseId === c.id;
        const tone = CASE_TONE[c.type];
        return (
          <li
            key={c.id}
            className={`relative -mx-2 flex items-start gap-2 px-2 py-3 transition-colors ${
              isSelected ? 'bg-paper-deep' : ''
            }`}
          >
            {isSelected && <span className="absolute inset-y-2 left-0 w-[2px] bg-signal" aria-hidden="true" />}
            <Link
              to={`/expedientes/${c.id}`}
              className="group min-w-0 flex-1 py-0.5 pl-1.5"
            >
              <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[9px] uppercase leading-none tracking-[0.1em] text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5" style={{ backgroundColor: tone }} aria-hidden="true" />
                  {c.date.split('-')[0]}
                </span>
                <span aria-hidden="true">·</span>
                <span>{c.country}</span>
                <span aria-hidden="true">·</span>
                <span>Evidencia {c.credibility}</span>
              </span>
              <span className="mt-1.5 block font-display text-[1.08rem] leading-[1.2] text-ink transition-colors group-hover:text-signal-dark">
                {c.title}
              </span>
            </Link>
            <button
              type="button"
              onClick={() => onLocate(c.id)}
              aria-label={`Ubicar ${c.title} en el mapa`}
              aria-pressed={isSelected}
              title="Ubicar en el mapa"
              className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center border transition-colors ${
                isSelected
                  ? 'border-ink bg-ink text-paper'
                  : 'border-ink/15 text-ink-muted hover:border-ink/50 hover:text-ink'
              }`}
            >
              <Crosshair className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </li>
        );
      })}
    </ol>
  );
}

export default function Mapa() {
  useDocumentTitle('Mapa Global');
  const [searchParams] = useSearchParams();
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [typeFilter, setTypeFilter] = useState<CaseType[]>([]);
  const [credFilter, setCredFilter] = useState<Credibility[]>([]);
  const [hynekFilter, setHynekFilter] = useState<HynekScale[]>([]);
  const [countryFilter, setCountryFilter] = useState<string>('todos');
  const mapPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const caseId = searchParams.get('case');
    if (!caseId) return;
    setSelectedCaseId(caseId);
    // Quien llega con ?case= viene a ver el caso en el mapa: lo llevamos a la vista
    // (el popup y el vuelo los abre InteractiveMap cuando cambia la selección).
    const timer = window.setTimeout(() => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const narrow = window.matchMedia('(max-width: 1279px)').matches;
      mapPanelRef.current?.scrollIntoView({
        behavior: reduce ? 'auto' : 'smooth',
        block: narrow ? 'center' : 'start',
      });
    }, 140);
    return () => window.clearTimeout(timer);
  }, [searchParams]);

  const countries = useMemo(() => ['todos', ...Array.from(new Set(ufoCases.map((c) => c.country))).sort()], []);
  const totalCountries = countries.length - 1;

  const filteredCases = useMemo(() => {
    return ufoCases.filter((c) => {
      if (typeFilter.length > 0 && !typeFilter.includes(c.type)) return false;
      if (credFilter.length > 0 && !credFilter.includes(c.credibility)) return false;
      if (hynekFilter.length > 0 && (!c.hynek || !hynekFilter.includes(c.hynek))) return false;
      if (countryFilter !== 'todos' && c.country !== countryFilter) return false;
      return true;
    });
  }, [typeFilter, credFilter, hynekFilter, countryFilter]);

  const typeCounts = useMemo(() => {
    const counts: Record<CaseType, number> = { avistamiento: 0, aterrizaje: 0, contacto: 0, radar: 0, fotografico: 0 };
    ufoCases.forEach((c) => {
      counts[c.type]++;
    });
    return counts;
  }, []);

  const toggleType = (t: CaseType) =>
    setTypeFilter((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));
  const toggleCred = (c: Credibility) =>
    setCredFilter((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));
  const toggleHynek = (h: HynekScale) =>
    setHynekFilter((prev) => (prev.includes(h) ? prev.filter((x) => x !== h) : [...prev, h]));

  const activeFilterCount =
    typeFilter.length + credFilter.length + hynekFilter.length + (countryFilter !== 'todos' ? 1 : 0);
  // En móvil los chips de tipo ya están a la vista; este contador es sólo lo que oculta el botón.
  const extraFilterCount = credFilter.length + hynekFilter.length + (countryFilter !== 'todos' ? 1 : 0);
  const clearFilters = () => {
    setTypeFilter([]);
    setCredFilter([]);
    setHynekFilter([]);
    setCountryFilter('todos');
  };

  /** Ubica un caso desde la lista y lleva el mapa a la vista (arriba en escritorio, centrado en móvil). */
  const locateFromList = (id: string) => {
    setSelectedCaseId(id);
    if (typeof window === 'undefined') return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const narrow = window.matchMedia('(max-width: 1279px)').matches;
    mapPanelRef.current?.scrollIntoView({
      behavior: reduce ? 'auto' : 'smooth',
      block: narrow ? 'center' : 'start',
    });
  };

  const filterPanel = (
    <>
      <div>
        <p className="field-label">Evidencia</p>
        <div className="mt-2.5 flex flex-wrap gap-2" role="group" aria-label="Filtrar por nivel de evidencia">
          {CREDIBILITIES.map((c) => {
            const active = credFilter.includes(c);
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => toggleCred(c)}
                title={`Evidencia ${c}: ${CRED_LABEL[c]}`}
                className={`chip ${active ? 'chip-active' : ''}`}
              >
                <span
                  className="h-1.5 w-1.5 shrink-0"
                  style={{ backgroundColor: active ? 'currentColor' : CRED_TONE[c] }}
                  aria-hidden="true"
                />
                Evidencia {c}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="field-label">Escala de Hynek</p>
        <div
          className="mt-2.5 flex flex-wrap gap-2"
          role="group"
          aria-label="Filtrar por nivel de la escala de Hynek"
        >
          {HYNEK_ORDER.map((h) => {
            const meta = hynekMeta[h];
            const active = hynekFilter.includes(h);
            return (
              <button
                key={h}
                type="button"
                aria-pressed={active}
                onClick={() => toggleHynek(h)}
                title={meta.description}
                className={`chip ${active ? 'chip-active' : ''}`}
              >
                <span
                  className="h-1.5 w-1.5 shrink-0"
                  style={{ backgroundColor: active ? 'currentColor' : HYNEK_TONE[h] }}
                  aria-hidden="true"
                />
                {meta.label}
              </button>
            );
          })}
        </div>
        <details className="mt-3 [&[open]_summary_svg]:rotate-180">
          <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-muted transition-colors hover:text-ink [&::-webkit-details-marker]:hidden">
            <ChevronDown className="h-3 w-3 transition-transform duration-200" aria-hidden="true" />
            Descripción de los niveles
          </summary>
          <ul className="mt-2.5 space-y-2 border-l border-ink/15 pl-3">
            {HYNEK_ORDER.map((h) => (
              <li key={h} className="text-[11px] leading-[1.6] text-ink-muted">
                <span
                  className="font-mono text-[9px] font-medium uppercase tracking-[0.06em]"
                  style={{ color: HYNEK_TONE[h] }}
                >
                  {hynekMeta[h].label}
                </span>{' '}
                — {hynekMeta[h].description}
              </li>
            ))}
          </ul>
          <Link
            to="/escala-hynek"
            className="link-arrow mt-3 text-signal-dark hover:text-signal"
          >
            Ver la escala completa
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </details>
      </div>

      <label className="block xl:w-56">
        <span className="field-label">País</span>
        <span className="relative mt-2 block">
          <select
            value={countryFilter}
            onChange={(e) => setCountryFilter(e.target.value)}
            className="input appearance-none py-2.5 pr-10 text-sm"
          >
            {countries.map((c) => (
              <option key={c} value={c}>
                {c === 'todos' ? 'Todos los países' : c}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
        </span>
      </label>
    </>
  );

  return (
    <div className="min-h-screen bg-paper">
      {/* Cabecera editorial de la sección */}
      <header className="border-b border-ink/15">
        <div className="shell pb-6 pt-7 sm:pb-8 sm:pt-9">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="eyebrow-lg text-ink-soft">
                <span className="inline-block h-2 w-2 bg-signal" aria-hidden="true" />
                Archivo geográfico
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.2rem,3.8vw,3.4rem)] font-normal leading-[0.98] tracking-[-0.035em] text-ink">
                Mapa global de <em className="font-normal italic text-signal">avistamientos</em>
              </h1>
              <p className="deck mt-3 max-w-2xl">
                {ufoCases.length} casos del archivo georreferenciados en {totalCountries} países.
              </p>
            </div>

            <dl className="hidden shrink-0 gap-8 border-t border-ink/15 pt-4 sm:flex lg:border-l lg:border-t-0 lg:pl-9 lg:pt-0">
              <div>
                <dt className="eyebrow">Casos en el archivo</dt>
                <dd className="mt-2 font-display text-[2.6rem] leading-none text-ink tabular-nums">
                  {ufoCases.length}
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Países</dt>
                <dd className="mt-2 font-display text-[2.6rem] leading-none text-ink tabular-nums">
                  {totalCountries}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </header>

      <section className="shell pb-16 pt-6 sm:pb-24" aria-label="Atlas de casos">
        {/* Barra de filtros */}
        <div className="border-y border-ink/15">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 py-3 sm:py-4">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar por tipo de caso">
              <span className="field-label mr-1 hidden sm:inline">Tipo</span>
              <button
                type="button"
                aria-pressed={typeFilter.length === 0}
                onClick={() => setTypeFilter([])}
                className={`chip ${typeFilter.length === 0 ? 'chip-active' : ''}`}
              >
                Todos
              </button>
              {TYPE_ORDER.map((t) => {
                const active = typeFilter.includes(t);
                return (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleType(t)}
                    title={`${caseTypeMeta[t].label}: ${typeCounts[t]} casos`}
                    className={`chip ${active ? 'chip-active' : ''}`}
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0"
                      style={{ backgroundColor: active ? 'currentColor' : CASE_TONE[t] }}
                      aria-hidden="true"
                    />
                    {caseTypeMeta[t].label}
                    <span className="tabular-nums opacity-60">{typeCounts[t]}</span>
                  </button>
                );
              })}
            </div>

            <div className="ml-auto flex items-center gap-3">
              <p
                aria-live="polite"
                className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted sm:block"
              >
                {filteredCases.length} de {ufoCases.length} casos
              </p>
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="hidden items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted underline decoration-ink/25 underline-offset-4 transition-colors hover:text-ink lg:inline-flex"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Limpiar
                </button>
              )}
              <button
                type="button"
                onClick={() => setFiltersOpen((v) => !v)}
                aria-expanded={filtersOpen}
                aria-controls="mapa-mas-filtros"
                className="btn btn-outline btn-sm xl:hidden"
              >
                <Filter className="h-3.5 w-3.5" aria-hidden="true" />
                Filtros{extraFilterCount > 0 ? ` (${extraFilterCount})` : ''}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${filtersOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          <div
            id="mapa-mas-filtros"
            className={`${filtersOpen ? 'grid' : 'hidden'} gap-4 border-t border-ink/10 py-4 sm:grid-cols-2 xl:flex xl:flex-wrap xl:items-start xl:gap-x-8 xl:gap-y-4`}
          >
            {filterPanel}
            {activeFilterCount > 0 && (
              <div className="sm:col-span-2 xl:ml-auto xl:self-center">
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted underline decoration-ink/25 underline-offset-4 transition-colors hover:text-ink xl:hidden"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Limpiar todos los filtros
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Atlas: índice + mapa */}
        <div className="mt-4 border border-ink/15 bg-paper-light sm:mt-5 xl:grid xl:h-[min(820px,calc(100vh-8rem))] xl:min-h-[560px] xl:grid-cols-[356px_minmax(0,1fr)]">
          <aside className="hidden min-h-0 flex-col xl:flex" aria-label="Índice de expedientes del mapa">
            <div className="flex items-baseline justify-between gap-3 border-b border-ink/15 px-5 py-4">
              <div>
                <p className="eyebrow">Índice del atlas</p>
                <h2 className="mt-2 font-display text-[1.55rem] font-normal leading-none tracking-[-0.02em] text-ink">
                  Expedientes
                </h2>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted tabular-nums">
                {filteredCases.length} de {ufoCases.length}
              </span>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-2">
              <CaseList cases={filteredCases} selectedCaseId={selectedCaseId} onLocate={locateFromList} />
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-ink/15 px-5 py-3 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-faint">
              <span>Elegí un punto para abrir su ficha</span>
              <ArrowDown className="h-3 w-3 shrink-0" aria-hidden="true" />
            </div>
          </aside>

          <div
            ref={mapPanelRef}
            className="relative h-[62vh] min-h-[430px] scroll-mt-24 border-ink/15 xl:h-full xl:min-h-0 xl:border-l"
          >
            <InteractiveMap
              cases={filteredCases}
              selectedCaseId={selectedCaseId}
              onSelectCase={setSelectedCaseId}
            />

            {filteredCases.length === 0 && (
              <div className="absolute left-4 top-4 z-[800] max-w-[270px] border border-ink/15 bg-paper-light p-4 shadow-[0_14px_34px_rgba(10,36,32,0.16)]">
                <p className="eyebrow">Sin resultados</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  Ningún caso coincide con los filtros activos. Probá quitando alguno.
                </p>
                <button type="button" onClick={clearFilters} className="btn btn-outline btn-sm mt-3">
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Limpiar filtros
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Índice para móvil y tablet, debajo del mapa */}
        <section className="mt-8 xl:hidden" aria-label="Expedientes filtrados">
          <div className="flex items-baseline justify-between gap-3 border-b border-ink/15 pb-3">
            <h2 className="font-display text-[1.6rem] font-normal leading-none tracking-[-0.02em] text-ink">
              Expedientes en el mapa
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted tabular-nums">
              {filteredCases.length} de {ufoCases.length}
            </span>
          </div>
          <CaseList cases={filteredCases} selectedCaseId={selectedCaseId} onLocate={locateFromList} />
        </section>
      </section>
    </div>
  );
}
