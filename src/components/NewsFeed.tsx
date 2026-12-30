import { useState } from 'react';
import { Link } from 'react-router-dom';
import { RadioTower, RefreshCw, ArrowRight, RotateCcw } from 'lucide-react';
import { useNews } from '../hooks/useNews';
import type { NewsSource } from '../hooks/useNews';
import NewsCard from './NewsCard';
import { sourceMeta } from './newsMeta';

function Skeleton() {
  return (
    <div
      className="flex h-full animate-pulse flex-col border border-ink/10 bg-paper-light p-5 motion-reduce:animate-none"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between border-b border-ink/10 pb-3">
        <div className="h-2.5 w-16 bg-paper-deep" />
        <div className="h-2.5 w-12 bg-paper-deep" />
      </div>
      <div className="mt-5 space-y-2.5">
        <div className="h-3.5 w-11/12 bg-paper-deep" />
        <div className="h-3.5 w-4/5 bg-paper-deep" />
        <div className="h-3.5 w-2/3 bg-paper-deep" />
      </div>
      <div className="mt-5 space-y-2">
        <div className="h-2.5 w-full bg-paper-deep/70" />
        <div className="h-2.5 w-3/4 bg-paper-deep/70" />
      </div>
      <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-4">
        <div className="h-2.5 w-20 bg-paper-deep" />
        <div className="h-2.5 w-14 bg-paper-deep" />
      </div>
    </div>
  );
}

export default function NewsFeed() {
  const { data, isLoading, isError, refetch, isFetching } = useNews();
  const [filter, setFilter] = useState<NewsSource | 'all'>('all');

  const items = data?.items ?? [];
  const available = Array.from(new Set(items.map((i) => i.source)));
  const shown = (filter === 'all' ? items : items.filter((i) => i.source === filter)).slice(0, 6);

  const countFor = (source: NewsSource | 'all') =>
    source === 'all' ? items.length : items.filter((i) => i.source === source).length;

  return (
    <section className="border-t border-ink/15" aria-labelledby="home-noticias-title">
      <div className="shell py-16 sm:py-24">
        <div className="flex flex-col gap-7 border-b border-ink/15 pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow-lg text-ink-soft">
              <span className="inline-block h-2 w-2 bg-signal" aria-hidden="true" />
              Sala de prensa
            </p>
            <h2
              id="home-noticias-title"
              className="mt-4 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-normal leading-[1] tracking-[-0.03em] text-ink"
            >
              Radar de señales
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
              Últimas noticias y menciones sobre OVNIs / UAP, en tiempo casi real desde múltiples fuentes.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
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
            <Link to="/noticias" className="btn btn-primary btn-sm">
              Ver todas las noticias
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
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
                  onClick={() => setFilter(s)}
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
          <div className="mt-8" role="status" aria-live="polite">
            <span className="sr-only">Cargando señales…</span>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} />
              ))}
            </div>
          </div>
        )}

        {isError && (
          <div className="mt-8 border border-ink/15 bg-paper-light">
            <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-start sm:gap-6 sm:p-8">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-ink/15 bg-paper text-signal">
                <RadioTower className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="eyebrow">Feed fuera de línea</p>
                <h3 className="mt-3 font-display text-[1.7rem] leading-[1.08] tracking-[-0.025em] text-ink">
                  El radar está en silencio por ahora
                </h3>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-ink-soft">
                  No pudimos consultar las fuentes en este momento. Probá de nuevo en unos minutos.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 bg-paper px-6 py-4 sm:px-8">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-muted">
                El archivo sigue disponible mientras tanto
              </p>
              <button
                type="button"
                onClick={() => refetch()}
                className="link-arrow text-ink hover:text-signal-dark"
                aria-label="Reintentar cargar las noticias"
              >
                <RotateCcw
                  className={`h-3.5 w-3.5 ${isFetching ? 'animate-spin motion-reduce:animate-none' : ''}`}
                  aria-hidden="true"
                />
                Reintentar
              </button>
            </div>
          </div>
        )}

        {!isLoading && !isError && shown.length === 0 && (
          <div className="mt-8 border border-ink/15 bg-paper-light p-6 sm:p-8">
            <p className="eyebrow">Sin resultados</p>
            <h3 className="mt-3 font-display text-[1.7rem] leading-[1.08] tracking-[-0.025em] text-ink">
              No hay señales recientes para este filtro
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
              La fuente puede no tener novedades en este momento. Probá con otra fuente o volvé al índice completo.
            </p>
            {filter !== 'all' && (
              <button type="button" onClick={() => setFilter('all')} className="btn btn-outline btn-sm mt-5">
                Ver todas las fuentes
              </button>
            )}
          </div>
        )}

        {shown.length > 0 && (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((item) => (
              <NewsCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
