import { Star, ExternalLink, BookOpen } from 'lucide-react';
import { useBookData } from '../hooks/useBookData';
import type { books } from '../data/books';

type Book = (typeof books)[number];

interface BookCardProps {
  book: Book;
}

/**
 * Ficha de lectura: portada a la izquierda, metadatos bibliográficos a la
 * derecha y sinopsis al pie. Si Open Library no responde, la tapa se resuelve
 * como una cubierta tipográfica en papel, nunca como un hueco.
 */
export default function BookCard({ book }: BookCardProps) {
  const author = book.authors?.[0] || '';
  const { cover, isbn, loading } = useBookData(book.title, author);
  const edition = isbn
    ? `ISBN ${isbn}`
    : book.language === 'es'
      ? 'Edición en español'
      : 'Edición en inglés';

  return (
    <article className="group flex h-full flex-col border border-ink/10 bg-paper-light p-4 transition-[border-color,transform] duration-200 hover:border-ink/40 motion-safe:hover:-translate-y-0.5 sm:p-5">
      <div className="flex gap-4 sm:gap-5">
        <div className="relative aspect-[2/3] w-[96px] shrink-0 overflow-hidden border border-ink/15 bg-paper-deep sm:w-[112px]">
          {cover ? (
            <img
              src={cover}
              alt={`Portada de ${book.title}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
            />
          ) : (
            <div className="relative flex h-full w-full flex-col justify-between overflow-hidden p-2.5">
              <span className="absolute inset-y-0 left-0 w-[3px] bg-field" aria-hidden="true" />
              <span className="relative pl-1 font-mono text-[8px] uppercase leading-none tracking-[0.14em] text-ink-muted">
                Aurora
              </span>
              <div className="relative pl-1">
                <BookOpen className="mb-1.5 h-4 w-4 text-ink-soft" strokeWidth={1.5} aria-hidden="true" />
                <p className="line-clamp-4 font-display text-[0.82rem] leading-[1.12] tracking-[-0.01em] text-ink sm:text-[0.95rem]">
                  {book.title}
                </p>
              </div>
              <span className="relative border-t border-ink/20 pl-1 pt-1.5 font-mono text-[8px] uppercase leading-none tracking-[0.12em] text-ink-muted">
                {book.year}
              </span>
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="tag">{book.category}</span>
            {book.essential && (
              <span className="tag tag-brass">
                <Star className="h-3 w-3 fill-current" strokeWidth={1.5} aria-hidden="true" />
                Esencial
              </span>
            )}
          </div>

          <h3 className="mt-2.5 font-display text-[1.28rem] leading-[1.12] tracking-[-0.015em] text-ink transition-colors duration-150 group-hover:text-signal-dark sm:text-[1.35rem]">
            {book.title}
          </h3>
          <p className="mt-1.5 text-[12.5px] leading-[1.5] text-ink-muted">
            {book.authors.join(', ')}{' '}
            <span className="whitespace-nowrap">· {book.year}</span>
          </p>

          {book.rating && (
            <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase leading-none tracking-[0.1em] text-ink">
              <Star className="h-3 w-3 fill-brass text-brass" strokeWidth={1.5} aria-hidden="true" />
              <span className="font-medium tabular-nums">{book.rating}</span>
              <span className="text-ink-muted">/ 10</span>
              <span className="sr-only"> de valoración</span>
            </p>
          )}
        </div>
      </div>

      <p className="mt-4 line-clamp-3 flex-1 text-[13px] leading-[1.62] text-ink-soft">
        {book.description}
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-ink/10 pt-3.5">
        <span className="font-mono text-[9px] uppercase leading-[1.5] tracking-[0.1em] text-ink-muted">
          {loading ? 'Buscando edición…' : edition}
        </span>
        {book.url && (
          <a
            href={book.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 py-1 font-mono text-[10px] font-medium uppercase leading-none tracking-[0.1em] text-ink transition-colors hover:text-signal-dark"
          >
            Buscar libro
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span className="sr-only"> (abre en una pestaña nueva)</span>
          </a>
        )}
      </div>
    </article>
  );
}
