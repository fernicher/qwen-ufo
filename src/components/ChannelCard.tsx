import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { monogram } from '../lib/visual';
import type { Channel } from '../data/channels';

/**
 * Ficha de directorio para un canal. El banner de color y el avatar circular
 * del tema anterior se reemplazan por una entrada tipográfica: número de
 * índice, idioma, avatar en placa de verde profundo y enlace externo visible.
 */
export default function ChannelCard({
  c,
  avatar,
  index,
}: {
  c: Channel;
  avatar?: string;
  index?: number;
}) {
  const langLabel = c.lang === 'es' ? 'Español' : 'Inglés';
  const ordinal = typeof index === 'number' ? String(index + 1).padStart(2, '0') : null;

  return (
    <a
      href={c.query}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col border border-ink/10 bg-paper-light p-5 transition-[border-color,transform] duration-200 hover:border-ink/40 motion-safe:hover:-translate-y-0.5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-ink-muted">
          {ordinal ? (
            <>
              <span className="tabular-nums text-ink">{ordinal}</span>
              <span className="h-px w-5 bg-ink/25" aria-hidden="true" />
            </>
          ) : (
            <span className="h-px w-5 bg-ink/25" aria-hidden="true" />
          )}
          <span>Directorio</span>
        </span>
        <span className="tag shrink-0">{langLabel}</span>
      </div>

      <div className="mt-6 flex items-start gap-4">
        <span
          className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden border border-ink/15 bg-field font-display text-lg leading-none text-paper"
          aria-hidden="true"
        >
          {avatar ? (
            <img src={avatar} alt="" loading="lazy" className="h-full w-full object-cover" />
          ) : (
            monogram(c.name)
          )}
        </span>
        <div className="min-w-0 flex-1">
          <span className="eyebrow block">Canal de YouTube</span>
          <h3 className="mt-1.5 font-display text-[1.35rem] leading-[1.12] tracking-[-0.015em] text-ink transition-colors duration-150 group-hover:text-signal-dark sm:text-[1.5rem]">
            {c.name}
          </h3>
        </div>
      </div>

      <p className="mt-4 flex-1 text-[13.5px] leading-[1.65] text-ink-soft">{c.description}</p>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-ink/10 pt-4">
        <span className="inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase leading-none tracking-[0.1em] text-ink transition-colors group-hover:text-signal-dark">
          Abrir en YouTube
          <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span className="sr-only"> (se abre en una pestaña nueva)</span>
        </span>
        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-ink-muted transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </div>
    </a>
  );
}
