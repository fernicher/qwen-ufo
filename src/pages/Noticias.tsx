import { useState } from 'react';
import { Link } from 'react-router-dom';
import { RadioTower, RefreshCw, Plus, ArrowRight, RotateCcw } from 'lucide-react';
import { useNews } from '../hooks/useNews';
import type { NewsSource } from '../hooks/useNews';
import NewsCard from '../components/NewsCard';
import { sourceMeta } from '../components/newsMeta';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageHero from '../components/PageHero';

const PAGE = 9;

export default function Noticias() {
  useDocumentTitle('Noticias OVNI / UAP — Radar de señales');
  const { data, isLoading, isError, refetch, isFetching } = useNews();
  const [filter, setFilter] = useState<NewsSource | 'all'>('all');
  const [limit, setLimit] = useState(PAGE);

  const items = data?.items ?? [];
  const available = Array.from(new Set(items.map((i) => i.source)));
  const filtered = filter === 'all' ? items : items.filter((i) => i.source === filter);
  const shown = filtered.slice(0, limit);

  const countFor = (source: NewsSource | 'all') =>
    source === 'all' ? items.length : items.filter((i) => i.source === source).length;

  return (
    <div className="bg-paper pb-20 sm:pb-28">
      <PageHero
        scene="noticias"
        accent="#D9482B"
        badge="Señales en vivo"
        title="Radar de señales"
        subtitle="Noticias y menciones del fenómeno OVNI / UAP agregadas en tiempo casi real desde prensa, Reddit y Bluesky, con las fuentes en español priorizadas."
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <button
            type="button"
            onClick={() => refetch()}
            className="btn btn-outline btn-sm"
            aria-label="Actualizar noticias"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${isFetching ? 'animate-spin motion-reduce:animate-none' : ''}`}
              aria-hidden="true"
            />
            Actualizar
          </button>
          {data?.updatedAt && (
            <p className="font-mono text-[10px] tracking-[0.04em] text-ink-muted">
              Actualizado{' '}
              {new Date(data.updatedAt).toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short' })}
            </p>
          )}
        </div>
      </PageHero>

      <section className="shell pt-10 sm:pt-14" aria-labelledby="indice-senales">
        <div className="flex flex-col gap-6 border-b border-ink/15 pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Sala de prensa</p>
            <h2
              id="indice-senales"
              className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-normal leading-[1.02] tracking-[-0.03em] text-ink"
            >
              Índice de señales
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
              Titulares y menciones recientes, con la fuente, la fecha y el enlace original a la vista. Cada entrada
              abre en su publicación de origen.
            </p>
          </div>
          {!isLoading && !isError && (
            <p
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted"
              aria-live="polite"
            >
              {filtered.length} {filtered.length === 1 ? 'señal' : 'señales'}
              {filter !== 'all' ? ' en la fuente seleccionada' : ' en el índice'}
            </p>
          )}
        </div>

        {available.length > 1 && (
          <div
            className="flex flex-wrap items-center gap-2 pt-5"
            role="group"
            aria-label="Filtrar noticias por fuente"
          >
            <span className="eyebrow mr-2">Fuente</span>
            {(['all', ...available] as (NewsSource | 'all')[]).map((s) => {
              const label = s === 'all' ? 'Todas' : sourceMeta[s].label;
              const active = filter === s;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setFilter(s);
                    setLimit(PAGE);
                  }}
                  aria-pressed={active}
                  className={`chip ${active ? 'chip-active' : ''}`}
                >
                  {label}
                  <span className="font-mono text-[9px] tabular-nums opacity-60">{countFor(s)}</span>
                </button>
              );
            })}
          </div>
        )}

        {isLoading && (
          <div className="mt-6" role="status" aria-live="polite">
            <span className="sr-only">Cargando señales…</span>
            <ul className="border-t border-ink/15" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <li key={i} className="border-b border-ink/10 py-7">
                  <div className="grid animate-pulse grid-cols-[1.75rem_minmax(0,1fr)] gap-x-2 motion-reduce:animate-none sm:grid-cols-[2.5rem_minmax(0,1fr)] sm:gap-x-5">
                    <div className="mt-1 h-2.5 w-5 bg-paper-deep" />
                    <div>
                      <div className="flex gap-3">
                        <div className="h-2.5 w-20 bg-paper-deep" />
                        <div className="h-2.5 w-14 bg-paper-deep" />
                      </div>
                      <div className="mt-4 h-5 w-11/12 bg-paper-deep sm:h-6" />
                      <div className="mt-2.5 h-5 w-2/3 bg-paper-deep sm:h-6" />
                      <div className="mt-4 h-2.5 w-36 bg-paper-deep/70" />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {isError && (
          <div className="mt-8 border border-ink/15 bg-paper-light">
            <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-12">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-ink/15 bg-paper text-signal">
                    <RadioTower className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="eyebrow">Feed fuera de línea</p>
                </div>
                <h3 className="mt-5 font-display text-[clamp(1.9rem,3vw,2.5rem)] font-normal leading-[1.02] tracking-[-0.03em] text-ink">
                  El radar está en silencio por ahora
                </h3>
                <p className="mt-3 max-w-xl text-[15px] leading-[1.72] text-ink-soft">
                  No pudimos consultar las fuentes en este momento. Probá de nuevo en unos minutos o explorá el archivo
                  mientras tanto.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <button
                    type="button"
                    onClick={() => refetch()}
                    className="btn btn-primary btn-sm"
                    aria-label="Reintentar cargar las noticias"
                  >
                    <RefreshCw
                      className={`h-3.5 w-3.5 ${isFetching ? 'animate-spin motion-reduce:animate-none' : ''}`}
                      aria-hidden="true"
                    />
                    Reintentar
                  </button>
                  <Link to="/expedientes" className="link-arrow text-ink hover:text-signal-dark">
                    Explorar expedientes
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="border-t border-ink/10 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-1">
                <p className="eyebrow">Nota de la redacción</p>
                <p className="mt-3 text-[13px] leading-[1.7] text-ink-soft">
                  El archivo no depende del feed: los expedientes, el mapa, la biblioteca y la línea de tiempo siguen
                  disponibles.
                </p>
              </div>
            </div>
          </div>
        )}

        {!isLoading && !isError && filtered.length === 0 && (
          <div className="mt-8 border border-ink/15 bg-paper-light p-6 sm:p-9">
            <p className="eyebrow">Sin registros</p>
            <h3 className="mt-3 font-display text-[1.8rem] leading-[1.06] tracking-[-0.025em] text-ink">
              No hay señales recientes para este filtro
            </h3>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-ink-soft">
              La fuente puede no tener novedades en este momento. Probá con otra fuente o volvé al índice completo.
            </p>
            {filter !== 'all' && (
              <button
                type="button"
                onClick={() => {
                  setFilter('all');
                  setLimit(PAGE);
                }}
                className="btn btn-outline btn-sm mt-5"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Ver todas las fuentes
              </button>
            )}
          </div>
        )}

        {shown.length > 0 && (
          <>
            <ol className="mt-2 border-t border-ink/15">
              {shown.map((item, i) => (
                <li key={item.id} className="border-b border-ink/10">
                  <NewsCard item={item} index={i} variant="wire" />
                </li>
              ))}
            </ol>

            <div className="mt-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              {limit < filtered.length ? (
                <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="btn btn-outline">
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Cargar más ({filtered.length - limit} restantes)
                </button>
              ) : (
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Fin del índice · {filtered.length} {filtered.length === 1 ? 'señal' : 'señales'}
                </p>
              )}
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                Los enlaces abren en la fuente original
              </p>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
