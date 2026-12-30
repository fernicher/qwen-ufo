import { useEffect, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Book,
  Headphones,
  Search,
  Star,
  ExternalLink,
  MonitorPlay,
  Users,
  Globe,
  Lock,
  Landmark,
  X,
  RotateCcw,
} from 'lucide-react';
import { books } from '../data/books';
import { podcasts } from '../data/podcasts';
import { divulgadores } from '../data/divulgadores';
import { declassifications } from '../data/declassifications';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useWikiPoster } from '../hooks/useWikiPoster';
import BookCard from '../components/BookCard';
import PageHero from '../components/PageHero';
import type { Divulgador } from '../data/divulgadores';

type Podcast = (typeof podcasts)[number];

type Tab = 'libros' | 'podcasts' | 'divulgadores' | 'desclasificaciones';

/** Tono editorial por tipo de figura: el color señaliza, el texto explica. */
const tagTone: Record<Divulgador['tag'], string> = {
  divulgador: 'tag tag-field',
  periodista: 'tag',
  militar: 'tag tag-field',
  'científico': 'tag',
  testigo: 'tag tag-brass',
  controvertido: 'tag tag-signal',
};

const tagLabels: Record<string, string> = {
  divulgador: 'Divulgador', periodista: 'Periodista', militar: 'Ex militar / inteligencia',
  científico: 'Científico', testigo: 'Testigo', controvertido: 'Controvertido',
};

function PodcastCard({ p, index }: { p: Podcast; index: number }) {
  return (
    <article className="group flex h-full flex-col border border-ink/10 bg-paper-light p-5 transition-[border-color,transform] duration-200 hover:border-ink/40 motion-safe:hover:-translate-y-0.5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-ink/15 bg-field text-paper"
            aria-hidden="true"
          >
            <Headphones className="h-4 w-4" strokeWidth={1.5} />
          </span>
          <span className="font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-ink-muted">
            Podcast {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        {p.essential && (
          <span className="tag tag-brass shrink-0">
            <Star className="h-3 w-3 fill-current" strokeWidth={1.5} aria-hidden="true" />
            Esencial
          </span>
        )}
      </div>

      <h3 className="mt-5 font-display text-[1.45rem] leading-[1.1] tracking-[-0.015em] text-ink sm:text-[1.55rem]">
        {p.title}
      </h3>
      <p className="mt-1.5 text-[13px] leading-[1.5] text-ink-muted">{p.host}</p>

      <p className="mt-4 line-clamp-3 flex-1 text-[13.5px] leading-[1.65] text-ink-soft">{p.description}</p>

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-ink/10 pt-4 font-mono text-[10px] uppercase leading-none tracking-[0.1em] text-ink-muted">
        <span>{p.frequency}</span>
        {p.episodes && <span>{p.episodes} episodios</span>}
        {p.rating && (
          <span className="inline-flex items-center gap-1.5 text-ink">
            <Star className="h-3 w-3 fill-brass text-brass" strokeWidth={1.5} aria-hidden="true" />
            <span className="font-medium tabular-nums">{p.rating}</span>
            <span className="text-ink-muted">/ 10</span>
            <span className="sr-only"> de valoración</span>
          </span>
        )}
      </div>

      {p.platforms && p.platforms.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {p.platforms.map((pl) => (
            <a
              key={pl.name}
              href={pl.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[34px] items-center gap-1.5 border border-ink/15 px-2.5 py-1.5 font-mono text-[10px] font-medium uppercase leading-none tracking-[0.08em] text-ink-soft transition-colors duration-150 hover:border-ink hover:bg-paper hover:text-ink"
            >
              {pl.name}
              <ExternalLink className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

function DivulgadorCard({ d, index }: { d: Divulgador; index: number }) {
  const { poster } = useWikiPoster(d.wiki);
  const initials = d.name.replace(/"[^"]*"/g, '').split(' ').filter(Boolean).map((n: string) => n[0]).slice(0, 2).join('');
  return (
    <article className="group flex h-full flex-col border border-ink/10 bg-paper-light p-5 transition-[border-color,transform] duration-200 hover:border-ink/40 motion-safe:hover:-translate-y-0.5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-ink-muted">
          Ficha {String(index + 1).padStart(2, '0')}
        </span>
        <span className={`${tagTone[d.tag]} shrink-0`}>{tagLabels[d.tag]}</span>
      </div>

      <div className="mt-5 flex items-start gap-4">
        <div className="relative h-24 w-20 shrink-0 overflow-hidden border border-ink/15 bg-paper-deep">
          {poster ? (
            <img
              src={poster}
              alt={`Retrato de ${d.name}`}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          ) : (
            <span
              className="flex h-full w-full items-center justify-center bg-field font-display text-xl leading-none text-paper"
              aria-hidden="true"
            >
              {initials}
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-[1.35rem] leading-[1.12] tracking-[-0.015em] text-ink">
            {d.name}
          </h3>
          <p className="mt-1.5 text-[12.5px] leading-[1.5] text-ink-muted">{d.role}</p>
          <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase leading-none tracking-[0.1em] text-ink-soft">
            <Globe className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
            {d.country}
          </p>
        </div>
      </div>

      <p className="mt-4 flex-1 text-[13.5px] leading-[1.65] text-ink-soft">{d.bio}</p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-ink/10 pt-4">
        <span className="font-mono text-[10px] uppercase leading-none tracking-[0.1em] text-ink-muted">
          {d.lang === 'es' ? 'En español' : 'En inglés'}
        </span>
        <a
          href={`https://www.youtube.com/results?search_query=${encodeURIComponent(d.name)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 py-1 font-mono text-[10px] font-medium uppercase leading-none tracking-[0.1em] text-ink transition-colors hover:text-signal-dark"
        >
          <MonitorPlay className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
          Ver videos
          <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span className="sr-only"> (se abre en una pestaña nueva)</span>
        </a>
      </div>
    </article>
  );
}

function EmptyLibrary({
  query,
  section,
  onClear,
}: {
  query: string;
  section: string;
  onClear: () => void;
}) {
  const trimmed = query.trim();
  return (
    <div className="relative overflow-hidden border border-field bg-field-deep text-paper blueprint-dark">
      <div className="relative grid gap-6 p-8 sm:grid-cols-[auto_1fr] sm:items-start sm:gap-10 sm:p-12">
        <p
          className="font-display text-[4rem] leading-[0.8] tracking-[-0.04em] text-brass sm:text-[6rem]"
          aria-hidden="true"
        >
          00
        </p>
        <div className="min-w-0">
          <p className="eyebrow-lg text-paper/60">Sin resultados</p>
          <h3 className="mt-4 max-w-2xl break-words font-display text-[clamp(1.7rem,3vw,2.5rem)] leading-[1.05] tracking-[-0.025em] text-paper">
            {trimmed ? (
              <>Nada coincide con «{trimmed}» en {section}.</>
            ) : (
              <>No hay entradas disponibles en {section}.</>
            )}
          </h3>
          <p className="mt-4 max-w-xl text-[14px] leading-[1.7] text-paper/75">
            Probá con otro término o limpiá la búsqueda para ver el índice completo de la sección.
          </p>
          {trimmed && (
            <button type="button" onClick={onClear} className="btn btn-light mt-6">
              <RotateCcw className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              Limpiar búsqueda
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Biblioteca() {
  useDocumentTitle('Biblioteca');
  const [searchParams, setSearchParams] = useSearchParams();
  const [tab, setTab] = useState<Tab>('libros');
  const [query, setQuery] = useState(searchParams.get('q') || '');

  useEffect(() => { setQuery(searchParams.get('q') || ''); }, [searchParams]);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    if (value) setSearchParams({ q: value }); else setSearchParams({});
  };

  const q = query.trim().toLowerCase();
  const fBooks = books.filter((b) => b.title.toLowerCase().includes(q) || b.authors.some((a: string) => a.toLowerCase().includes(q)));
  const fPodcasts = podcasts.filter((p) => p.title.toLowerCase().includes(q) || p.host.toLowerCase().includes(q));
  const fDivulgadores = divulgadores.filter((d) => d.name.toLowerCase().includes(q) || d.role.toLowerCase().includes(q));
  const fDeclassifications = declassifications.filter((d) => d.country.toLowerCase().includes(q) || d.title.toLowerCase().includes(q) || d.agency.toLowerCase().includes(q));

  const tabsDef = [
    { id: 'libros' as Tab, label: 'Libros', icon: Book, count: books.length },
    { id: 'podcasts' as Tab, label: 'Podcasts', icon: Headphones, count: podcasts.length },
    { id: 'divulgadores' as Tab, label: 'Divulgadores', icon: Users, count: divulgadores.length },
    { id: 'desclasificaciones' as Tab, label: 'Desclasificaciones', icon: Lock, count: declassifications.length },
  ];

  const handleTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % tabsDef.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + tabsDef.length) % tabsDef.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabsDef.length - 1;
    const target = tabsDef[next].id;
    setTab(target);
    requestAnimationFrame(() => document.getElementById(`biblioteca-tab-${target}`)?.focus());
  };

  const activeCount =
    tab === 'libros' ? fBooks.length
      : tab === 'podcasts' ? fPodcasts.length
        : tab === 'divulgadores' ? fDivulgadores.length
          : fDeclassifications.length;

  const clearQuery = () => handleQueryChange('');

  const panel = (() => {
    if (tab === 'libros') {
      return fBooks.length > 0 ? (
        <ul role="list" className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {fBooks.map((book) => (
            <li key={book.id} className="min-w-0">
              <BookCard book={book} />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyLibrary query={query} section="libros" onClear={clearQuery} />
      );
    }

    if (tab === 'podcasts') {
      return fPodcasts.length > 0 ? (
        <ul role="list" className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {fPodcasts.map((p, i) => (
            <li key={p.id} className="min-w-0">
              <PodcastCard p={p} index={i} />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyLibrary query={query} section="podcasts" onClear={clearQuery} />
      );
    }

    if (tab === 'divulgadores') {
      return fDivulgadores.length > 0 ? (
        <ul role="list" className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {fDivulgadores.map((d, i) => (
            <li key={d.id} className="min-w-0">
              <DivulgadorCard d={d} index={i} />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyLibrary query={query} section="divulgadores" onClear={clearQuery} />
      );
    }

    return fDeclassifications.length > 0 ? (
      <ul role="list" className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {fDeclassifications.map((d, i) => (
          <li key={d.id} className="min-w-0">
            <a
              href={d.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col border border-ink/10 bg-paper-light p-5 transition-[border-color,transform] duration-200 hover:border-ink/40 motion-safe:hover:-translate-y-0.5 sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center border border-ink/15 bg-field text-paper"
                  aria-hidden="true"
                >
                  <Landmark className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <span className="tag shrink-0">
                  <Globe className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
                  {d.country}
                </span>
              </div>

              <span className="mt-5 font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-ink-muted">
                Archivo oficial {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-2.5 font-display text-[1.35rem] leading-[1.14] tracking-[-0.015em] text-ink transition-colors duration-150 group-hover:text-signal-dark">
                {d.title}
              </h3>
              <p className="mt-2.5 font-mono text-[10px] uppercase leading-[1.6] tracking-[0.08em] text-signal-dark">
                {d.agency} · {d.period}
              </p>
              <p className="mt-3 flex-1 text-[13.5px] leading-[1.65] text-ink-soft">{d.description}</p>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-ink/10 pt-4">
                <span className="font-mono text-[10px] font-medium uppercase leading-none tracking-[0.1em] text-ink">
                  Ver archivo oficial
                  <span className="sr-only"> (se abre en una pestaña nueva)</span>
                </span>
                <ExternalLink
                  className="h-3.5 w-3.5 shrink-0 text-ink-muted transition-colors group-hover:text-signal"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </div>
            </a>
          </li>
        ))}
      </ul>
    ) : (
      <EmptyLibrary query={query} section="desclasificaciones" onClear={clearQuery} />
    );
  })();

  return (
    <div className="min-h-screen">
      <PageHero
        scene="biblioteca"
        accent="#12342E"
        badge="Biblioteca de Conocimiento"
        title={<>Fuentes y <em className="italic">Referentes</em></>}
        subtitle="Libros, podcasts y las figuras clave del fenómeno OVNI/UAP"
      />

      <section className="shell pb-20 pt-10 sm:pt-14" aria-labelledby="biblioteca-indice">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className="eyebrow flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 shrink-0 bg-field" aria-hidden="true" />
              Índice de fuentes
            </p>
            <h2
              id="biblioteca-indice"
              className="mt-3 font-display text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1] tracking-[-0.03em] text-ink"
            >
              Mesa de consulta
            </h2>
          </div>

          <div className="w-full lg:w-[400px]">
            <label htmlFor="biblioteca-buscar" className="field-label">
              Buscar en la biblioteca
            </label>
            <div className="relative mt-2">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <input
                id="biblioteca-buscar"
                type="search"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder="Título, autor, país o agencia…"
                autoComplete="off"
                className="input h-12 pl-10 pr-11 [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  onClick={clearQuery}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-1.5 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[2px] text-ink-muted transition-colors hover:bg-paper hover:text-ink"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Secciones de la biblioteca"
          className="mt-8 grid grid-cols-2 border-y border-ink/15 sm:flex sm:flex-wrap"
        >
          {tabsDef.map((t, index) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                id={`biblioteca-tab-${t.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`biblioteca-panel-${t.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => setTab(t.id)}
                onKeyDown={(event) => handleTabKey(event, index)}
                className={`-mb-px inline-flex min-h-[50px] items-center gap-2 border-b-2 px-2.5 py-3 text-left font-sans text-[12px] font-medium transition-colors duration-150 sm:gap-2.5 sm:px-5 sm:text-[13px] ${
                  active
                    ? 'border-signal text-ink'
                    : 'border-transparent text-ink-muted hover:border-ink/25 hover:text-ink'
                }`}
              >
                <Icon className="hidden h-4 w-4 shrink-0 sm:block" strokeWidth={1.6} aria-hidden="true" />
                <span className="whitespace-nowrap">{t.label}</span>
                <span
                  className={`font-mono text-[9px] leading-none tabular-nums sm:text-[10px] ${
                    active ? 'text-signal-dark' : 'text-ink-muted'
                  }`}
                >
                  {String(t.count).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-4">
          <p
            role="status"
            aria-live="polite"
            className="font-mono text-[10px] uppercase leading-[1.6] tracking-[0.14em] text-ink-muted"
          >
            {String(activeCount).padStart(2, '0')} {activeCount === 1 ? 'resultado' : 'resultados'}
            {query.trim() ? ` para «${query.trim()}»` : ''}
          </p>
          <p className="font-mono text-[10px] uppercase leading-[1.6] tracking-[0.14em] text-ink-muted">
            Sección {String(tabsDef.findIndex((t) => t.id === tab) + 1).padStart(2, '0')} de {String(tabsDef.length).padStart(2, '0')}
          </p>
        </div>

        {tabsDef.map((t) => (
          <div
            key={t.id}
            id={`biblioteca-panel-${t.id}`}
            role="tabpanel"
            aria-labelledby={`biblioteca-tab-${t.id}`}
            hidden={tab !== t.id}
            className="mt-4"
          >
            {tab === t.id ? panel : null}
          </div>
        ))}
      </section>
    </div>
  );
}
