import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Film, Tv, Radio, LayoutGrid, X, RotateCcw } from 'lucide-react';
import { catalog } from '../data/catalog';
import type { CatalogType, CatalogTheme } from '../data/catalog';
import { collections } from '../data/collections';
import CatalogCard from '../components/CatalogCard';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageHero from '../components/PageHero';

type Filter = 'todos' | CatalogType;

const filters: { id: Filter; label: string; icon: typeof Film }[] = [
  { id: 'todos', label: 'Todo', icon: LayoutGrid },
  { id: 'pelicula', label: 'Películas', icon: Film },
  { id: 'serie', label: 'Series', icon: Tv },
  { id: 'documental', label: 'Documentales', icon: Radio },
];

export default function Catalogo() {
  useDocumentTitle('Catálogo');
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [filter, setFilter] = useState<Filter>(() => {
    const t = searchParams.get('tipo');
    return t === 'pelicula' || t === 'serie' || t === 'documental' ? t : 'todos';
  });
  const [theme, setTheme] = useState<string | null>(() => searchParams.get('tema'));

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const handleQuery = (value: string) => {
    setQuery(value);
    setTheme(null);
    if (value) setSearchParams({ q: value }); else setSearchParams({});
  };

  const clearTheme = () => { setTheme(null); setSearchParams({}); };

  const resetFilters = () => {
    setQuery('');
    setFilter('todos');
    setTheme(null);
    setSearchParams({});
  };

  const activeCollection = theme ? collections.find((c) => c.route === `/catalogo?tema=${theme}`) : null;

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog.filter((item) => {
      if (filter !== 'todos' && item.type !== filter) return false;
      if (theme && !item.themes?.includes(theme as CatalogTheme)) return false;
      if (!q) return true;
      return item.title.toLowerCase().includes(q) || item.director.toLowerCase().includes(q) || item.synopsis.toLowerCase().includes(q) || String(item.year).includes(q);
    });
  }, [query, filter, theme]);

  const counts = useMemo(() => ({
    pelicula: catalog.filter((c) => c.type === 'pelicula').length,
    serie: catalog.filter((c) => c.type === 'serie').length,
    documental: catalog.filter((c) => c.type === 'documental').length,
  }), []);

  const emptyTitle = query.trim()
    ? `No hay títulos que coincidan con «${query.trim()}».`
    : activeCollection
      ? `No hay títulos disponibles en «${activeCollection.title}» con este formato.`
      : 'No hay títulos con esta combinación de filtros.';

  return (
    <div className="min-h-screen">
      <PageHero
        scene="catalogo"
        accent="#D9482B"
        badge="Archivo Multimedia"
        title={<>Cine <em className="italic">OVNI / UAP</em></>}
        subtitle={`Selección curada de ${catalog.length} títulos: ${counts.pelicula} películas, ${counts.serie} series y ${counts.documental} documentales`}
      />

      <section className="shell pb-20 pt-10 sm:pt-14" aria-labelledby="catalogo-indice">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className="eyebrow flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 shrink-0 bg-signal" aria-hidden="true" />
              Índice del archivo audiovisual
            </p>
            <h2
              id="catalogo-indice"
              className="mt-3 font-display text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1] tracking-[-0.03em] text-ink"
            >
              Sala de proyección
            </h2>
          </div>

          <div className="w-full lg:w-[400px]">
            <label htmlFor="catalogo-buscar" className="field-label">
              Buscar en el catálogo
            </label>
            <div className="relative mt-2">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <input
                id="catalogo-buscar"
                type="search"
                value={query}
                onChange={(e) => handleQuery(e.target.value)}
                placeholder="Título, director o año…"
                autoComplete="off"
                className="input h-12 pl-10 pr-11 [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => handleQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-1.5 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[2px] text-ink-muted transition-colors hover:bg-paper hover:text-ink"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-4 border-y border-ink/15 py-5 md:flex-row md:items-center md:justify-between">
          <div role="group" aria-label="Filtrar por formato" className="flex flex-wrap items-center gap-2">
            {filters.map((f) => {
              const Icon = f.icon;
              const active = filter === f.id;
              const count = f.id === 'todos' ? catalog.length : counts[f.id];
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  aria-pressed={active}
                  className={`chip ${active ? 'chip-active' : ''}`}
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  {f.label}
                  <span
                    className={`ml-0.5 font-mono text-[9px] tabular-nums ${
                      active ? 'text-paper/65' : 'text-ink-muted'
                    }`}
                  >
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>

          <p
            role="status"
            aria-live="polite"
            className="font-mono text-[10px] uppercase leading-none tracking-[0.14em] text-ink-muted"
          >
            {String(results.length).padStart(2, '0')} {results.length === 1 ? 'título' : 'títulos'} en pantalla
          </p>
        </div>

        {activeCollection && (
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 border-l-2 border-signal bg-signal-soft px-4 py-3">
            <span className="eyebrow text-signal-dark">Colección activa</span>
            <span className="hidden h-3 w-px bg-signal/30 sm:block" aria-hidden="true" />
            <span className="font-display text-[1.05rem] leading-none text-ink">
              {activeCollection.title}
            </span>
            <button
              type="button"
              onClick={clearTheme}
              className="ml-auto inline-flex min-h-[32px] items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-signal-dark underline decoration-signal/40 underline-offset-4 transition-colors hover:text-ink"
            >
              Quitar filtro
              <X className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        )}

        <div className="mt-8">
          {results.length === 0 ? (
            <div className="relative overflow-hidden border border-field bg-field-deep text-paper blueprint-dark">
              <div className="relative grid gap-6 p-8 sm:grid-cols-[auto_1fr] sm:items-start sm:gap-10 sm:p-12">
                <p
                  className="font-display text-[4rem] leading-[0.8] tracking-[-0.04em] text-brass sm:text-[6rem]"
                  aria-hidden="true"
                >
                  00
                </p>
                <div className="min-w-0">
                  <p className="eyebrow-lg text-paper/60">Sin coincidencias</p>
                  <h3 className="mt-4 max-w-2xl break-words font-display text-[clamp(1.7rem,3vw,2.5rem)] leading-[1.05] tracking-[-0.025em] text-paper">
                    {emptyTitle}
                  </h3>
                  <p className="mt-4 max-w-xl text-[14px] leading-[1.7] text-paper/75">
                    Probá con otro título, director o año, o quitá los filtros para volver al índice
                    completo de {catalog.length} títulos.
                  </p>
                  <button type="button" onClick={resetFilters} className="btn btn-light mt-6">
                    <RotateCcw className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    Ver todo el catálogo
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <ul
              role="list"
              className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-6 xl:grid-cols-5"
            >
              {results.map((item) => (
                <li key={item.id} className="min-w-0">
                  <CatalogCard item={item} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
