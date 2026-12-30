import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Book,
  Command,
  Film,
  Headphones,
  MapPin,
  Search,
  Users,
  X,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ufoCases } from '../data/cases';
import { books } from '../data/books';
import { podcasts } from '../data/podcasts';
import { investigators } from '../data/investigators';
import { catalog } from '../data/catalog';

interface SearchResult {
  id: string;
  type: 'case' | 'investigator' | 'book' | 'podcast' | 'media';
  title: string;
  subtitle: string;
  caseId?: string;
  investigatorId?: string;
  libraryQuery?: string;
  mediaQuery?: string;
}

const resultKindLabels: Record<SearchResult['type'], string> = {
  case: 'Expediente',
  investigator: 'Investigador',
  book: 'Libro',
  podcast: 'Podcast',
  media: 'Catálogo',
};

const suggestions = ['Nimitz', 'Roswell', 'Manises', 'Hynek', 'The UFO Experience'];

export default function GlobalSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsOpen((previous) => !previous);
      }
      if (event.key === 'Escape' && isOpen) setIsOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      const trigger = triggerRef.current;
      const timer = window.setTimeout(() => inputRef.current?.focus(), 80);
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = previousOverflow;
        trigger?.focus({ preventScroll: true });
      };
    }
    if (!isOpen) setQuery('');
  }, [isOpen]);

  /** Mantiene el foco dentro del diálogo mientras está abierto. */
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusables = Array.from(
        dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled])'),
      ).filter((element) => element.offsetParent !== null);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const results: SearchResult[] = [];
  if (query.length >= 2) {
    const q = query.toLowerCase();
    ufoCases
      .filter((item) => item.title.toLowerCase().includes(q) || item.country.toLowerCase().includes(q))
      .slice(0, 5)
      .forEach((item) => {
        results.push({
          type: 'case',
          id: `case-${item.id}`,
          title: item.title,
          subtitle: `${item.date.split('-')[0]} · ${item.country}`,
          caseId: item.id,
        });
      });
    investigators
      .filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.country.toLowerCase().includes(q) ||
          item.specialty.toLowerCase().includes(q),
      )
      .slice(0, 3)
      .forEach((item) => {
        results.push({
          type: 'investigator',
          id: `inv-${item.id}`,
          title: item.name,
          subtitle: item.specialty,
          investigatorId: item.id,
        });
      });
    books
      .filter(
        (item) => item.title.toLowerCase().includes(q) || item.authors.some((author) => author.toLowerCase().includes(q)),
      )
      .slice(0, 3)
      .forEach((item) => {
        results.push({
          type: 'book',
          id: `book-${item.id}`,
          title: item.title,
          subtitle: item.authors.join(', '),
          libraryQuery: item.title,
        });
      });
    podcasts
      .filter((item) => item.title.toLowerCase().includes(q) || item.host.toLowerCase().includes(q))
      .slice(0, 3)
      .forEach((item) => {
        results.push({
          type: 'podcast',
          id: `podcast-${item.id}`,
          title: item.title,
          subtitle: item.host,
          libraryQuery: item.title,
        });
      });
    const mediaLabels: Record<string, string> = {
      pelicula: 'Película',
      serie: 'Serie',
      documental: 'Documental',
    };
    catalog
      .filter((item) => item.title.toLowerCase().includes(q) || item.director.toLowerCase().includes(q))
      .slice(0, 5)
      .forEach((item) => {
        results.push({
          type: 'media',
          id: `media-${item.id}`,
          title: item.title,
          subtitle: `${mediaLabels[item.type]} · ${item.year}`,
          mediaQuery: item.title,
        });
      });
  }

  const resultIcon = (result: SearchResult) => {
    if (result.type === 'case') return <MapPin className="h-4 w-4" aria-hidden="true" />;
    if (result.type === 'investigator') return <Users className="h-4 w-4" aria-hidden="true" />;
    if (result.type === 'book') return <Book className="h-4 w-4" aria-hidden="true" />;
    if (result.type === 'podcast') return <Headphones className="h-4 w-4" aria-hidden="true" />;
    return <Film className="h-4 w-4" aria-hidden="true" />;
  };

  const goToResult = (result: SearchResult) => {
    setIsOpen(false);
    if (result.caseId) return navigate(`/expedientes/${result.caseId}`);
    if (result.investigatorId) return navigate(`/investigadores?highlight=${result.investigatorId}`);
    if (result.libraryQuery) return navigate(`/biblioteca?q=${encodeURIComponent(result.libraryQuery)}`);
    if (result.mediaQuery) return navigate(`/catalogo?q=${encodeURIComponent(result.mediaQuery)}`);
    return navigate(`/catalogo?q=${encodeURIComponent(query)}`);
  };

  // Al presionar Enter, ir al catálogo con la búsqueda
  const handleSearch = () => {
    if (query.length >= 2) {
      setIsOpen(false);
      navigate(`/catalogo?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex h-10 items-center gap-2 border border-ink/15 bg-paper-light px-3 text-[11px] text-ink-muted transition-colors hover:border-ink/40 hover:text-ink"
        aria-label="Buscar en todo el archivo"
        aria-haspopup="dialog"
      >
        <Search className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">Buscar</span>
        <span className="hidden items-center gap-0.5 border border-ink/10 px-1.5 py-0.5 font-mono text-[9px] text-ink-faint md:inline-flex">
          <Command className="h-2.5 w-2.5" aria-hidden="true" />K
        </span>
      </button>

      {isOpen && (
        <>
          <div
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
            className="overlay-fade fixed inset-0 z-[2000] bg-field-deep/65 backdrop-blur-sm"
          />
          <div className="pointer-events-none fixed inset-0 z-[2001] flex items-start justify-center px-4 pt-[10vh]">
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="buscador-titulo"
              className="overlay-rise pointer-events-auto w-full max-w-2xl border border-ink/20 bg-paper-light shadow-[0_28px_90px_rgba(10,36,32,0.28)]"
            >
            <h2 id="buscador-titulo" className="sr-only">
              Buscar en todo el archivo
            </h2>
            <div className="flex items-center gap-3 border-b border-ink/15 px-5 py-4">
              <Search className="h-5 w-5 shrink-0 text-ink-muted" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') handleSearch();
                }}
                placeholder="Buscar casos, cine, libros, investigadores…"
                aria-label="Término de búsqueda"
                className="min-w-0 flex-1 bg-transparent text-[15px] text-ink placeholder:text-ink-faint focus:outline-none"
              />
              {query.length >= 2 && (
                <button
                  type="button"
                  onClick={handleSearch}
                  className="hidden shrink-0 items-center gap-1.5 border border-ink/20 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-ink-soft transition-colors hover:border-ink hover:text-ink sm:inline-flex"
                >
                  Ver todo <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Cerrar búsqueda"
                className="shrink-0 border border-transparent p-1.5 text-ink-muted transition-colors hover:border-ink/20 hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto">
              {query.length === 0 ? (
                <div className="px-5 py-7">
                  <p className="eyebrow">Búsquedas frecuentes</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {suggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => {
                          setQuery(suggestion);
                          inputRef.current?.focus();
                        }}
                        className="chip"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                  <p className="mt-5 max-w-md text-xs leading-relaxed text-ink-muted">
                    El buscador recorre expedientes, catálogo, biblioteca, podcasts e investigadores. Escribí al
                    menos dos letras.
                  </p>
                </div>
              ) : results.length === 0 ? (
                <div className="px-5 py-10 text-center">
                  <p className="font-display text-xl text-ink">Sin resultados para “{query}”</p>
                  <p className="mt-1.5 text-xs text-ink-muted">
                    Probá con un país, un año, un título o el apellido de un investigador.
                  </p>
                </div>
              ) : (
                <div className="p-2">
                  <p className="eyebrow px-3 pb-1 pt-2">
                    {results.length} {results.length === 1 ? 'resultado' : 'resultados'}
                  </p>
                  {results.map((result) => (
                    <button
                      key={result.id}
                      type="button"
                      onClick={() => goToResult(result)}
                      className="group flex w-full items-center gap-3 px-3 py-3 text-left transition-colors hover:bg-paper-deep"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-ink/10 bg-paper text-ink-soft">
                        {resultIcon(result)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-ink">{result.title}</span>
                        <span className="mt-0.5 block truncate text-xs text-ink-muted">{result.subtitle}</span>
                      </span>
                      <span className="hidden shrink-0 font-mono text-[9px] uppercase tracking-[0.08em] text-ink-muted sm:block">
                        {resultKindLabels[result.type]}
                      </span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-ink-faint transition-transform group-hover:translate-x-0.5 group-hover:text-signal"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ink/15 px-5 py-3 font-mono text-[9px] uppercase tracking-[0.1em] text-ink-muted">
                <span>{query.length >= 2 ? 'Enter · buscar en el catálogo' : 'Escribí al menos 2 caracteres'}</span>
                <span>Esc · cerrar</span>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
