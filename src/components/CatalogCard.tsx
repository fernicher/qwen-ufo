import { Link } from 'react-router-dom';
import { Heart, ExternalLink, MapPin, Loader2 } from 'lucide-react';
import type { CatalogItem, CatalogType } from '../data/catalog';
import { catalogTypeMeta } from '../data/catalogTypes';
import { useWikiPoster } from '../hooks/useWikiPoster';
import { useAuroraStore } from '../store/useStore';

/**
 * Ficha de filmoteca. La carátula manda; si Wikipedia no devuelve póster,
 * el marcador de posición se compone como una sobrecubierta de papel con
 * el título en serif, para que la retícula nunca quede vacía.
 */
const typeRules: Record<CatalogType, string> = {
  pelicula: 'bg-signal',
  serie: 'bg-field',
  documental: 'bg-brass',
};

export default function CatalogCard({ item }: { item: CatalogItem }) {
  const { poster, loading } = useWikiPoster(item.wiki);
  const { favorites, toggleFavorite } = useAuroraStore();
  const isFav = favorites.some((f) => f.id === item.id);
  const meta = catalogTypeMeta[item.type];
  const Icon = meta.icon;
  const justWatch = `https://www.justwatch.com/ar/buscar?q=${encodeURIComponent(item.title)}`;

  return (
    <article className="group flex h-full flex-col border border-ink/10 bg-paper-light transition-[border-color,transform] duration-200 hover:border-ink/40 motion-safe:hover:-translate-y-0.5">
      <div className="relative aspect-[2/3] overflow-hidden border-b border-ink/10 bg-paper-deep">
        {poster ? (
          <>
            <img
              src={poster}
              alt={`Póster de ${item.title}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.025]"
            />
            <span className="pointer-events-none absolute left-2 top-2 inline-flex items-center gap-1.5 border border-ink/15 bg-paper-light/95 px-2 py-1 font-mono text-[9px] font-medium uppercase leading-none tracking-[0.12em] text-ink">
              <Icon className="h-3 w-3 text-ink-soft" strokeWidth={1.75} aria-hidden="true" />
              {meta.label}
            </span>
          </>
        ) : (
          <div className="relative flex h-full w-full flex-col justify-between overflow-hidden p-3 sm:p-4">
            <div className="grid-lines pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
            <span className={`absolute inset-y-0 left-0 w-[3px] ${typeRules[item.type]}`} aria-hidden="true" />
            <span
              className="pointer-events-none absolute -bottom-3 right-1 select-none font-display text-[3.4rem] leading-none tracking-[-0.04em] text-ink/[0.07] sm:text-[4rem]"
              aria-hidden="true"
            >
              {item.year}
            </span>
            <div className="relative flex items-center gap-2 pl-1 pr-11">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-ink/20 bg-paper-light/70 text-ink-soft">
                <Icon className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="truncate font-mono text-[9px] uppercase tracking-[0.14em] text-ink-muted">{meta.label}</span>
            </div>
            <div className="relative pl-1">
              <span className="eyebrow block text-ink-muted">Archivo {item.year}</span>
              <p className="mt-2 font-display text-[1.05rem] leading-[1.12] tracking-[-0.01em] text-ink sm:text-[1.22rem]">
                {item.title}
              </p>
            </div>
            <div className="relative flex items-center justify-between gap-2 border-t border-ink/20 pt-2 pl-1 font-mono text-[9px] uppercase leading-none tracking-[0.1em] text-ink-muted">
              {loading ? (
                <span className="inline-flex items-center gap-1.5">
                  <Loader2 className="h-3 w-3 animate-spin" strokeWidth={1.75} aria-hidden="true" />
                  Buscando portada
                </span>
              ) : (
                <span className="truncate">{item.director}</span>
              )}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => toggleFavorite({ id: item.id, title: item.title, type: item.type })}
          aria-label={isFav ? `Quitar ${item.title} de favoritos` : `Agregar ${item.title} a favoritos`}
          aria-pressed={isFav}
          title={isFav ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          className={`absolute right-2 top-2 inline-flex h-9 w-9 items-center justify-center border transition-colors duration-150 ${
            isFav
              ? 'border-signal bg-signal text-paper-light hover:border-signal-dark hover:bg-signal-dark'
              : 'border-ink/20 bg-paper-light/95 text-ink-soft hover:border-ink hover:text-signal-dark'
          }`}
        >
          <Heart
            className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase leading-none tracking-[0.14em] text-ink-muted">
            {item.year}
          </span>
          <span className={`h-[3px] w-5 shrink-0 ${typeRules[item.type]}`} aria-hidden="true" />
        </div>

        <h3 className="mt-2.5 font-display text-[1.08rem] leading-[1.15] tracking-[-0.01em] text-ink transition-colors duration-150 group-hover:text-signal-dark sm:text-[1.22rem]">
          {item.title}
        </h3>
        <p className="mt-1.5 text-[12px] leading-snug text-ink-muted">
          Dir. {item.director}
        </p>

        <p className="mt-2.5 line-clamp-3 flex-1 text-[12.5px] leading-[1.55] text-ink-soft">
          {item.synopsis}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-ink/10 pt-3">
          <a
            href={justWatch}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 py-1 font-mono text-[10px] font-medium uppercase leading-none tracking-[0.08em] text-ink transition-colors hover:text-signal-dark sm:tracking-[0.1em]"
          >
            Dónde ver
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span className="sr-only"> (abre en una pestaña nueva)</span>
          </a>
          {item.caseId && (
            <Link
              to={`/expedientes/${item.caseId}`}
              className="inline-flex items-center gap-1 py-1 font-mono text-[10px] font-medium uppercase leading-none tracking-[0.08em] text-ink-muted transition-colors hover:text-ink sm:tracking-[0.1em]"
            >
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              Caso
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
