import { Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuroraStore } from '../store/useStore';
import { catalog } from '../data/catalog';
import CatalogCard from '../components/CatalogCard';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageHero from '../components/PageHero';

export default function Favoritos() {
  useDocumentTitle('Favoritos');
  const { favorites } = useAuroraStore();
  const favIds = new Set(favorites.map((f) => f.id));
  const items = catalog.filter((c) => favIds.has(c.id));

  return (
    <div className="min-h-screen">
      <PageHero
        scene="favoritos"
        accent="#D9482B"
        badge="Tu colección"
        title={<>Mis <em className="italic">Favoritos</em></>}
        subtitle={items.length === 0 ? 'Todavía no marcaste ningún título' : `${items.length} título${items.length === 1 ? '' : 's'} guardado${items.length === 1 ? '' : 's'}`}
      />

      <section className="shell pb-20 pt-10 sm:pt-14" aria-labelledby="favoritos-indice">
        {items.length === 0 ? (
          <div className="relative overflow-hidden border border-field bg-field-deep text-paper blueprint-dark">
            <div className="relative grid gap-8 p-8 sm:p-12 md:grid-cols-[auto_1fr] md:items-center md:gap-14">
              <div className="flex items-start">
                <span
                  className="font-display text-[5.5rem] leading-[0.8] tracking-[-0.04em] text-brass sm:text-[8rem]"
                  aria-hidden="true"
                >
                  00
                </span>
              </div>
              <div className="min-w-0">
                <p className="eyebrow-lg text-paper/60">
                  <Heart className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                  Tu colección
                </p>
                <h2
                  id="favoritos-indice"
                  className="mt-4 font-display text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.02] tracking-[-0.03em] text-paper"
                >
                  Tu colección está vacía.
                </h2>
                <p className="mt-4 max-w-xl text-[15px] leading-[1.7] text-paper/75">
                  Marcá el corazón en cualquier título del catálogo para verlo acá. Los favoritos
                  se conservan en este dispositivo.
                </p>
                <Link to="/catalogo" className="btn btn-light mt-7">
                  Explorar el catálogo
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-5 border-b border-ink/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="min-w-0">
                <p className="eyebrow flex items-center gap-2">
                  <span className="inline-block h-1.5 w-1.5 shrink-0 bg-signal" aria-hidden="true" />
                  Colección personal
                </p>
                <h2
                  id="favoritos-indice"
                  className="mt-3 font-display text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1] tracking-[-0.03em] text-ink"
                >
                  Títulos guardados
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <span
                  role="status"
                  className="font-mono text-[10px] uppercase leading-none tracking-[0.14em] text-ink-muted"
                >
                  {String(items.length).padStart(2, '0')} {items.length === 1 ? 'título' : 'títulos'} en tu colección
                </span>
                <Link to="/catalogo" className="link-arrow text-ink hover:text-signal-dark">
                  Seguir explorando
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <ul
              role="list"
              className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-6 xl:grid-cols-5"
            >
              {items.map((item) => (
                <li key={item.id} className="min-w-0">
                  <CatalogCard item={item} />
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </div>
  );
}
