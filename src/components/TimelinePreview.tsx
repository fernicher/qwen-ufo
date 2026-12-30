import { useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { timelineEvents } from '../data/timeline';

const categoryTone: Record<string, { dot: string; label: string }> = {
  hito: { dot: 'bg-ink', label: 'Hito' },
  caso: { dot: 'bg-signal', label: 'Caso' },
  desclasificacion: { dot: 'bg-field', label: 'Desclasificación' },
  cultura: { dot: 'bg-brass', label: 'Cultura' },
};

export default function TimelinePreview() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const sorted = [...timelineEvents].sort((a, b) => a.year - b.year);
  const span = (sorted[sorted.length - 1]?.year ?? 0) - (sorted[0]?.year ?? 0);

  const scroll = (dir: 'left' | 'right') => {
    scrollRef.current?.scrollBy({ left: dir === 'left' ? -360 : 360, behavior: 'smooth' });
  };

  return (
    <section className="border-t border-ink/15" aria-labelledby="home-timeline-title">
      <div className="shell py-16 sm:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow-lg text-ink-soft">
              <span className="inline-block h-2 w-2 bg-field" aria-hidden="true" />
              Línea temporal
            </p>
            <h2
              id="home-timeline-title"
              className="mt-4 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-normal leading-[1] tracking-[-0.03em] text-ink"
            >
              {span} años de fenómeno
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-soft">
              Casos, desclasificaciones e hitos culturales en orden cronológico. Deslizá el índice para recorrerlo.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link to="/timeline" className="link-arrow text-ink hover:text-signal-dark">
              Ver línea completa
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <div className="hidden items-center gap-2 sm:flex">
              <button
                type="button"
                onClick={() => scroll('left')}
                aria-label="Desplazar la línea de tiempo hacia la izquierda"
                className="inline-flex h-10 w-10 items-center justify-center border border-ink/20 text-ink-soft transition-colors duration-200 hover:border-ink hover:text-ink"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scroll('right')}
                aria-label="Desplazar la línea de tiempo hacia la derecha"
                className="inline-flex h-10 w-10 items-center justify-center border border-ink/20 text-ink-soft transition-colors duration-200 hover:border-ink hover:text-ink"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="relative mt-10">
          <div
            className="pointer-events-none absolute left-0 right-0 top-[22px] h-px bg-ink/15"
            aria-hidden="true"
          />
          <div
            ref={scrollRef}
            className="no-scrollbar snap-rail relative flex gap-5 overflow-x-auto pb-2"
            role="region"
            aria-label="Hitos de la línea de tiempo en desplazamiento horizontal"
            tabIndex={0}
          >
            {sorted.map((event) => {
              const tone = categoryTone[event.category] ?? categoryTone.hito;
              return (
                <article
                  key={`${event.year}-${event.title}`}
                  className="flex w-[250px] shrink-0 snap-start flex-col sm:w-[282px]"
                >
                  <div className="flex h-11 shrink-0 items-center">
                    <span
                      className={`relative z-10 h-3 w-3 border-2 border-paper ${tone.dot}`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex flex-1 flex-col border border-ink/15 bg-paper-light p-5 transition-colors duration-200 hover:border-ink/40">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-display text-[1.9rem] leading-none tracking-[-0.03em] tabular-nums text-ink">
                        {event.year}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-muted">
                        <span className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} aria-hidden="true" />
                        {tone.label}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-[1.2rem] leading-[1.18] tracking-[-0.015em] text-ink">
                      {event.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-[13px] leading-[1.65] text-ink-soft">{event.description}</p>
                    {event.caseId && (
                      <Link
                        to={`/mapa?case=${event.caseId}`}
                        className="link-arrow mt-auto self-start pt-4 text-signal-dark hover:text-signal"
                      >
                        Ver en mapa
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
