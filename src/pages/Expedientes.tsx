import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { ufoCases } from '../data/cases';
import type { CaseType } from '../data/cases';
import { caseTypeMeta } from '../data/caseTypes';
import ExpedienteCard from '../components/ExpedienteCard';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageHero from '../components/PageHero';
import { CASE_TONE } from '../data/caseVisuals';

const TYPE_ORDER: CaseType[] = ['avistamiento', 'aterrizaje', 'contacto', 'radar', 'fotografico'];

export default function Expedientes() {
  useDocumentTitle('Expedientes');
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<CaseType | 'todos'>('todos');

  const typeCounts = useMemo(() => {
    const counts: Record<CaseType, number> = { avistamiento: 0, aterrizaje: 0, contacto: 0, radar: 0, fotografico: 0 };
    ufoCases.forEach((c) => {
      counts[c.type]++;
    });
    return counts;
  }, []);

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = useMemo(
    () =>
      ufoCases.filter((c) => {
        if (typeFilter !== 'todos' && c.type !== typeFilter) return false;
        if (!normalizedQuery) return true;
        return c.title.toLowerCase().includes(normalizedQuery) || c.country.toLowerCase().includes(normalizedQuery);
      }),
    [normalizedQuery, typeFilter],
  );

  const hasFilters = normalizedQuery.length > 0 || typeFilter !== 'todos';
  const clearFilters = () => {
    setQuery('');
    setTypeFilter('todos');
  };

  return (
    <div className="min-h-screen bg-paper">
      <PageHero
        scene="expedientes"
        accent="#D9482B"
        badge="Archivo de casos"
        title={
          <>
            Expedientes <em className="font-normal italic text-signal">desclasificados</em>
          </>
        }
        subtitle="Investigaciones detalladas de los casos más significativos"
      />

      <section className="shell pb-20 pt-8 sm:pb-28 sm:pt-10" aria-labelledby="indice-expedientes">
        <div className="flex flex-col gap-5 border-b border-ink/15 pb-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow">Índice del archivo</p>
              <h2
                id="indice-expedientes"
                className="mt-3 font-display text-[clamp(1.7rem,2.8vw,2.3rem)] font-normal leading-none tracking-[-0.025em] text-ink"
              >
                Todos los expedientes
              </h2>
            </div>

            <div className="w-full lg:max-w-sm">
              <label htmlFor="expedientes-buscar" className="field-label">
                Buscar por título o país
              </label>
              <div className="relative mt-2">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                  aria-hidden="true"
                />
                <input
                  id="expedientes-buscar"
                  type="text"
                  inputMode="search"
                  enterKeyHint="search"
                  autoComplete="off"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Título o país…"
                  className="input py-2.5 pl-10 pr-10"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Limpiar búsqueda"
                    className="absolute right-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center text-ink-muted transition-colors hover:text-ink"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar por tipo de expediente">
              <button
                type="button"
                aria-pressed={typeFilter === 'todos'}
                onClick={() => setTypeFilter('todos')}
                className={`chip ${typeFilter === 'todos' ? 'chip-active' : ''}`}
              >
                Todos
                <span className="tabular-nums opacity-60">{ufoCases.length}</span>
              </button>
              {TYPE_ORDER.map((t) => {
                const active = typeFilter === t;
                return (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTypeFilter(active ? 'todos' : t)}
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

            <div className="flex items-center gap-4">
              <p aria-live="polite" className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                {filtered.length} de {ufoCases.length} expedientes
              </p>
              {hasFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted underline decoration-ink/25 underline-offset-4 transition-colors hover:text-ink"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                  Limpiar
                </button>
              )}
            </div>
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
            {filtered.map((c) => (
              <ExpedienteCard key={c.id} c={c} index={ufoCases.findIndex((x) => x.id === c.id)} />
            ))}
          </div>
        ) : (
          <div className="mt-8 border-y border-ink/15 py-16 text-center sm:py-20">
            <p className="eyebrow">Sin coincidencias</p>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-[clamp(1.8rem,3vw,2.6rem)] font-normal leading-[1.05] tracking-[-0.025em] text-ink">
              Ningún expediente coincide con esta búsqueda.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink-soft">
              Probá con otro título o país, o volvé al índice completo del archivo.
            </p>
            <button type="button" onClick={clearFilters} className="btn btn-outline mt-7">
              <X className="h-4 w-4" aria-hidden="true" />
              Limpiar filtros
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
