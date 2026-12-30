import { ArrowUpRight, ArrowUp, Heart, MessageSquare, Clock } from 'lucide-react';
import type { NewsItem } from '../hooks/useNews';
import { sourceHost, sourceMeta, timeAgo } from './newsMeta';

interface NewsCardProps {
  item: NewsItem;
  /** Posición en el índice, para la numeración editorial. */
  index?: number;
  /**
   * `grid`: tarjeta para la portada y el radar de la home.
   * `wire`: fila numerada para la sala de prensa de /noticias.
   */
  variant?: 'grid' | 'wire';
}

const pad = (n: number) => String(n + 1).padStart(2, '0');

/** Etiqueta de fuente: el icono lleva el color, el texto queda en tinta. */
function SourceTag({ item }: { item: NewsItem }) {
  const meta = sourceMeta[item.source];
  const Icon = meta.Icon;
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-soft">
      <Icon className="h-3 w-3 shrink-0" style={{ color: meta.color }} aria-hidden="true" />
      {meta.label}
    </span>
  );
}

/** Señales de participación de la fuente, solo si la fuente las aporta. */
function Metrics({ item }: { item: NewsItem }) {
  const { score, comments, likes } = item.meta;
  if (typeof score !== 'number' && typeof comments !== 'number' && typeof likes !== 'number') return null;
  return (
    <span className="inline-flex items-center gap-3 font-mono text-[10px] tabular-nums text-ink-muted">
      {typeof score === 'number' && (
        <span className="inline-flex items-center gap-1" aria-label={`${score} puntos`}>
          <ArrowUp className="h-3 w-3" aria-hidden="true" />
          {score}
        </span>
      )}
      {typeof comments === 'number' && (
        <span className="inline-flex items-center gap-1" aria-label={`${comments} comentarios`}>
          <MessageSquare className="h-3 w-3" aria-hidden="true" />
          {comments}
        </span>
      )}
      {typeof likes === 'number' && (
        <span className="inline-flex items-center gap-1" aria-label={`${likes} me gusta`}>
          <Heart className="h-3 w-3" aria-hidden="true" />
          {likes}
        </span>
      )}
    </span>
  );
}

function TimeStamp({ date }: { date: string }) {
  const label = timeAgo(date);
  if (!label) return null;
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-ink-muted">
      <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
      {label}
    </span>
  );
}

function ExternalCue() {
  return (
    <>
      <span className="sr-only"> (abre en una pestaña nueva)</span>
      <ArrowUpRight
        className="h-4 w-4 shrink-0 text-ink-faint transition-colors duration-200 group-hover:text-signal"
        aria-hidden="true"
      />
    </>
  );
}

export default function NewsCard({ item, index, variant = 'grid' }: NewsCardProps) {
  const author = item.author?.trim();
  const host = variant === 'wire' ? sourceHost(item.url) : '';

  if (variant === 'wire') {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group grid grid-cols-[1.75rem_minmax(0,1fr)_auto] items-start gap-x-2 py-6 transition-colors duration-200 hover:bg-paper-light/70 sm:grid-cols-[2.5rem_minmax(0,1fr)_auto] sm:gap-x-5 sm:py-7"
      >
        <span className="pt-1 font-mono text-[10px] tabular-nums text-ink-faint" aria-hidden="true">
          {typeof index === 'number' ? pad(index) : ''}
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <SourceTag item={item} />
            <span className="hidden h-3 w-px bg-ink/20 sm:inline-block" aria-hidden="true" />
            <TimeStamp date={item.date} />
            {host && (
              <>
                <span className="hidden h-3 w-px bg-ink/20 sm:inline-block" aria-hidden="true" />
                <span className="max-w-[16rem] truncate font-mono text-[10px] text-ink-muted">{host}</span>
              </>
            )}
          </div>

          <h3 className="mt-3 font-display text-[1.4rem] leading-[1.16] tracking-[-0.02em] text-ink decoration-signal/60 decoration-1 underline-offset-[6px] transition-colors duration-200 group-hover:text-signal-dark group-hover:underline sm:text-[1.7rem]">
            {item.title}
          </h3>

          {item.excerpt && (
            <p className="mt-2.5 line-clamp-2 max-w-[68ch] text-[14px] leading-[1.7] text-ink-soft">{item.excerpt}</p>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            {author && (
              <span className="max-w-full truncate font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                {author}
              </span>
            )}
            {author && <span className="hidden h-3 w-px bg-ink/20 sm:inline-block" aria-hidden="true" />}
            <Metrics item={item} />
          </div>
        </div>
        <span className="mt-1">
          <ExternalCue />
        </span>
      </a>
    );
  }

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col border border-ink/15 bg-paper-light p-5 transition duration-200 hover:-translate-y-0.5 hover:border-ink/40 motion-reduce:hover:translate-y-0"
    >
      <div className="flex items-center justify-between gap-3 border-b border-ink/10 pb-3">
        <SourceTag item={item} />
        <TimeStamp date={item.date} />
      </div>

      <div className="flex flex-1 items-start gap-3 pb-5 pt-4">
        {typeof index === 'number' && (
          <span className="pt-1.5 font-mono text-[10px] tabular-nums text-ink-faint" aria-hidden="true">
            {pad(index)}
          </span>
        )}
        <div className="min-w-0">
          <h3 className="font-display text-[1.18rem] leading-[1.24] tracking-[-0.015em] text-ink decoration-signal/60 decoration-1 underline-offset-[5px] transition-colors duration-200 group-hover:text-signal-dark group-hover:underline">
            {item.title}
          </h3>
          {item.excerpt && (
            <p className="mt-2.5 line-clamp-3 text-[13px] leading-[1.65] text-ink-soft">{item.excerpt}</p>
          )}
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-ink/10 pt-4">
        {author ? (
          <span className="min-w-0 truncate font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
            {author}
          </span>
        ) : (
          <span />
        )}
        <span className="flex shrink-0 items-center gap-3">
          <Metrics item={item} />
          <ExternalCue />
        </span>
      </div>
    </a>
  );
}
