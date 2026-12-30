import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, MonitorPlay, X, RotateCcw } from 'lucide-react';
import { channels, channelAvatarKey } from '../data/channels';
import { useChannelAvatars } from '../hooks/useChannelAvatars';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import ChannelCard from '../components/ChannelCard';
import PageHero from '../components/PageHero';

type LangFilter = 'todos' | 'es' | 'en';

const langFilters: { id: LangFilter; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'es', label: 'Español' },
  { id: 'en', label: 'Inglés' },
];

const langCounts: Record<LangFilter, number> = {
  todos: channels.length,
  es: channels.filter((c) => c.lang === 'es').length,
  en: channels.filter((c) => c.lang === 'en').length,
};

export default function Canales() {
  useDocumentTitle('Canales de YouTube');
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [lang, setLang] = useState<LangFilter>('todos');
  const { data: channelAvatars } = useChannelAvatars();

  useEffect(() => { setQuery(searchParams.get('q') || ''); }, [searchParams]);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    if (value) setSearchParams({ q: value }); else setSearchParams({});
  };

  const resetFilters = () => {
    setQuery('');
    setLang('todos');
    setSearchParams({});
  };

  const q = query.trim().toLowerCase();
  const byLang = lang === 'todos' ? channels : channels.filter((c) => c.lang === lang);
  const filtered = byLang.filter((c) => c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q));

  const emptyTitle = query.trim()
    ? `Ningún canal coincide con «${query.trim()}».`
    : 'No hay canales para este idioma.';

  return (
    <div className="min-h-screen">
      <PageHero
        scene="canales"
        accent="#D9482B"
        badge={<><MonitorPlay className="h-3.5 w-3.5" aria-hidden="true" /> Canales de YouTube</>}
        title={<>Canales <em className="italic">recomendados</em></>}
        subtitle="Los mejores canales de YouTube sobre el fenómeno OVNI/UAP, en español e inglés"
      />

      <section className="shell pb-20 pt-10 sm:pt-14" aria-labelledby="canales-indice">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className="eyebrow flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 shrink-0 bg-signal" aria-hidden="true" />
              Índice de canales
            </p>
            <h2
              id="canales-indice"
              className="mt-3 font-display text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1] tracking-[-0.03em] text-ink"
            >
              Directorio de canales
            </h2>
          </div>

          <div className="w-full lg:w-[400px]">
            <label htmlFor="canales-buscar" className="field-label">
              Buscar un canal
            </label>
            <div className="relative mt-2">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <input
                id="canales-buscar"
                type="search"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder="Nombre del canal o tema…"
                autoComplete="off"
                className="input h-12 pl-10 pr-11 [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => handleQueryChange('')}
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
          <div role="group" aria-label="Filtrar por idioma" className="flex flex-wrap items-center gap-2">
            {langFilters.map((f) => {
              const active = lang === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setLang(f.id)}
                  aria-pressed={active}
                  className={`chip ${active ? 'chip-active' : ''}`}
                >
                  {f.label}
                  <span
                    className={`ml-0.5 font-mono text-[9px] tabular-nums ${
                      active ? 'text-paper/65' : 'text-ink-muted'
                    }`}
                  >
                    {String(langCounts[f.id]).padStart(2, '0')}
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
            {String(filtered.length).padStart(2, '0')} {filtered.length === 1 ? 'canal' : 'canales'} en pantalla
          </p>
        </div>

        <div className="mt-8">
          {filtered.length === 0 ? (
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
                    {emptyTitle}
                  </h3>
                  <p className="mt-4 max-w-xl text-[14px] leading-[1.7] text-paper/75">
                    Probá con otro nombre o tema, o cambiá el filtro de idioma para volver al
                    directorio completo de {channels.length} canales.
                  </p>
                  <button type="button" onClick={resetFilters} className="btn btn-light mt-6">
                    <RotateCcw className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    Limpiar búsqueda y filtros
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <ul role="list" className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filtered.map((c, i) => {
                const k = channelAvatarKey(c);
                return (
                  <li key={c.id} className="min-w-0">
                    <ChannelCard c={c} avatar={k ? channelAvatars?.[k] : undefined} index={i} />
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
