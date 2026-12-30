import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ufoCases } from '../data/cases';
import { catalog } from '../data/catalog';
import { books } from '../data/books';
import { podcasts } from '../data/podcasts';
import { investigators } from '../data/investigators';

export default function ArchiveIndex() {
  const countries = new Set(ufoCases.map((item) => item.country)).size;

  const entries = [
    {
      to: '/expedientes',
      index: '01',
      title: 'Expedientes',
      meta: `${ufoCases.length} casos`,
      description: 'Fichas documentadas con testigos, evidencia, hipótesis y cronología.',
    },
    {
      to: '/mapa',
      index: '02',
      title: 'Mapa',
      meta: `${countries} países`,
      description: 'Coordenadas, tipos de encuentro y filtros para recorrer el archivo.',
    },
    {
      to: '/catalogo',
      index: '03',
      title: 'Catálogo',
      meta: `${catalog.length} títulos`,
      description: 'Películas, series y documentales que construyeron el imaginario UAP.',
    },
    {
      to: '/biblioteca',
      index: '04',
      title: 'Biblioteca',
      meta: `${books.length + podcasts.length} fuentes`,
      description: 'Libros, podcasts, divulgadores y archivos oficiales.',
    },
    {
      to: '/noticias',
      index: '05',
      title: 'Noticias',
      meta: 'Radar en vivo',
      description: 'Lo que se publica hoy sobre el fenómeno, con fuentes y sin ruido.',
    },
    {
      to: '/investigadores',
      index: '06',
      title: 'Investigación',
      meta: `${investigators.length} perfiles`,
      description: 'Quiénes estudiaron el fenómeno, sus obras y los casos que documentaron.',
    },
  ];

  return (
    <section className="relative border-b border-ink/15 bg-paper py-16 sm:py-24" aria-labelledby="indice-archivo">
      <div className="shell grid gap-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow-lg text-ink-soft">
            <span className="inline-block h-2 w-2 bg-signal" aria-hidden="true" />
            Índice del archivo
          </p>
          <h2 id="indice-archivo" className="mt-5 font-display text-[clamp(2.3rem,3.7vw,3.25rem)] font-normal leading-[0.98] tracking-[-0.035em] text-ink">
            Seis formas de{' '}
            <br />
            <em>entrar.</em>
          </h2>
          <p className="mt-5 max-w-[260px] text-sm leading-relaxed text-ink-soft">
            Del expediente individual a la cartografía completa. Elegí una puerta y seguí el rastro.
          </p>
          <Link to="/expedientes" className="link-arrow mt-6 text-ink hover:text-signal">
            Empezar por los casos
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="border-t border-ink/20">
          {entries.map((entry) => (
            <Link
              key={entry.to}
              to={entry.to}
              className="group grid grid-cols-[32px_minmax(0,1fr)_auto] items-center gap-3 border-b border-ink/15 py-5 transition-colors hover:bg-paper-deep sm:grid-cols-[48px_minmax(0,1fr)_auto] sm:gap-4 sm:px-2 md:grid-cols-[56px_minmax(0,1fr)_230px_auto]"
            >
              <span className="font-mono text-[10px] tracking-[0.08em] text-ink-faint">{entry.index}</span>
              <span className="min-w-0">
                <span className="block font-display text-[1.85rem] leading-none tracking-[-0.03em] text-ink transition-colors group-hover:text-signal sm:text-[2.15rem]">
                  {entry.title}
                </span>
                <span className="mt-2 block text-xs leading-relaxed text-ink-muted md:hidden">
                  {entry.description}
                </span>
              </span>
              <span className="hidden text-sm leading-relaxed text-ink-soft md:block">{entry.description}</span>
              <span className="flex items-center justify-end gap-3 font-mono text-[9px] uppercase tracking-[0.1em] text-ink-muted sm:gap-5">
                <span className="hidden text-right sm:inline">{entry.meta}</span>
                <span className="inline-flex h-8 w-8 items-center justify-center border border-ink/15 text-ink transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
