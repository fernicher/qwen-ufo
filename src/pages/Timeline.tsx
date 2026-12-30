import { Link } from 'react-router-dom';
import { ArrowUpRight, FileText, Unlock, Sparkles, Milestone } from 'lucide-react';
import { timelineEvents } from '../data/timeline';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageHero from '../components/PageHero';
import { getExtra } from '../data/expediente-extras';
import { useWikiPoster } from '../hooks/useWikiPoster';

type TimelineEvent = (typeof timelineEvents)[number];

const categoryStyles: Record<string, { dot: string; tag: string; icon: typeof Sparkles }> = {
  caso: { dot: 'bg-signal', tag: 'tag-signal', icon: FileText },
  desclasificacion: { dot: 'bg-field', tag: 'tag-field', icon: Unlock },
  cultura: { dot: 'bg-brass', tag: 'tag-brass', icon: Sparkles },
  hito: { dot: 'bg-ink', tag: '', icon: Milestone },
};

const categoryLabels: Record<string, string> = {
  hito: 'Hito',
  caso: 'Caso',
  desclasificacion: 'Desclasificación',
  cultura: 'Cultura',
};

const categoryOrder = ['caso', 'desclasificacion', 'hito', 'cultura'] as const;

/** Miniatura del caso enlazado; sin caso o sin foto, un icono por categoría. */
function TimelineThumb({ caseId, category }: { caseId?: string; category: string }) {
  const extra = caseId ? getExtra(caseId) : undefined;
  const { poster } = useWikiPoster(extra?.wiki || extra?.wikiPlace || '');
  const style = categoryStyles[category] ?? categoryStyles.hito;
  const Icon = style.icon;
  return (
    <div
      className="hidden h-[72px] w-[72px] shrink-0 items-center justify-center overflow-hidden border border-ink/15 bg-paper-deep sm:flex"
      aria-hidden="true"
    >
      {poster ? (
        <img src={poster} alt="" loading="lazy" className="h-full w-full object-cover" />
      ) : (
        <Icon className="h-6 w-6 text-ink-muted" />
      )}
    </div>
  );
}

export default function Timeline() {
  useDocumentTitle('Línea de tiempo');
  const sorted = [...timelineEvents].sort((a, b) => a.year - b.year);

  const decades = sorted.reduce<{ decade: number; events: TimelineEvent[] }[]>((acc, event) => {
    const decade = Math.floor(event.year / 10) * 10;
    const last = acc[acc.length - 1];
    if (last && last.decade === decade) last.events.push(event);
    else acc.push({ decade, events: [event] });
    return acc;
  }, []);

  return (
    <div className="bg-paper pb-20 sm:pb-28">
      <PageHero
        scene="timeline"
        accent="#12342E"
        badge="Línea temporal"
        title={`${sorted[0]?.year}—${sorted[sorted.length - 1]?.year}`}
        subtitle="Casos, desclasificaciones e hitos culturales del fenómeno OVNI/UAP"
      />

      <section className="shell pt-10 sm:pt-14" aria-labelledby="cronologia-archivo">
        <div className="flex flex-col gap-6 border-b border-ink/15 pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Índice cronológico</p>
            <h2
              id="cronologia-archivo"
              className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-normal leading-[1.02] tracking-[-0.03em] text-ink"
            >
              Cronología del archivo
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
              {sorted.length} entradas ordenadas de menor a mayor año. Las que tienen expediente enlazan a su ficha;
              el resto se conserva como referencia de contexto.
            </p>
          </div>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2" aria-label="Categorías de la línea de tiempo">
            {categoryOrder.map((cat) => (
              <li
                key={cat}
                className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted"
              >
                <span className={`h-2 w-2 ${categoryStyles[cat].dot}`} aria-hidden="true" />
                {categoryLabels[cat]}
              </li>
            ))}
          </ul>
        </div>

        <div>
          {decades.map(({ decade, events }) => (
            <section
              key={decade}
              aria-labelledby={`decada-${decade}`}
              className="grid gap-6 border-b border-ink/15 py-8 lg:grid-cols-12 lg:gap-8 lg:py-10"
            >
              <div className="lg:col-span-3">
                <div className="lg:sticky lg:top-28">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">Década</p>
                  <h3
                    id={`decada-${decade}`}
                    className="mt-2 font-display text-[clamp(2.4rem,4.2vw,3.3rem)] font-normal leading-[0.9] tracking-[-0.04em] tabular-nums text-ink"
                  >
                    {decade}
                    <span className="ml-1 font-mono text-[11px] font-normal tracking-[0.02em] text-ink-muted">
                      —{decade + 9}
                    </span>
                  </h3>
                  <p className="mt-3 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    <span className="h-px w-5 bg-ink/25" aria-hidden="true" />
                    {events.length} {events.length === 1 ? 'entrada' : 'entradas'}
                  </p>
                </div>
              </div>

              <ol className="lg:col-span-9">
                {events.map((event) => {
                  const style = categoryStyles[event.category] ?? categoryStyles.hito;
                  const catLabel = categoryLabels[event.category] ?? event.category;
                  return (
                    <li
                      key={`${event.year}-${event.title}`}
                      className="grid gap-4 border-t border-ink/10 py-6 first:border-t-0 first:pt-0 last:pb-0 sm:grid-cols-[minmax(0,1fr)_72px] sm:gap-6"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                          <span className="font-display text-[1.65rem] leading-none tracking-[-0.02em] tabular-nums text-ink">
                            {event.year}
                          </span>
                          <span className={`tag ${style.tag}`}>
                            <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
                            {catLabel}
                          </span>
                        </div>
                        <h4 className="mt-2.5 font-display text-[1.35rem] leading-[1.12] tracking-[-0.02em] text-ink sm:text-[1.5rem]">
                          {event.title}
                        </h4>
                        <p className="mt-2 max-w-[62ch] text-[14px] leading-[1.65] text-ink-soft">
                          {event.description}
                        </p>
                        {event.caseId && (
                          <Link
                            to={`/expedientes/${event.caseId}`}
                            className="link-arrow mt-3.5 text-signal-dark hover:text-signal"
                          >
                            Ver expediente
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                      <TimelineThumb caseId={event.caseId} category={event.category} />
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            Fin de la línea · {sorted.length} entradas · {sorted[0]?.year}—{sorted[sorted.length - 1]?.year}
          </p>
          <Link to="/expedientes" className="link-arrow text-ink hover:text-signal-dark">
            Explorar los expedientes
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
