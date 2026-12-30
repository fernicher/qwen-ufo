import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ArchiveIndex from '../components/ArchiveIndex';
import FeaturedCase from '../components/FeaturedCase';
import MethodPrinciples from '../components/MethodPrinciples';
import NewsFeed from '../components/NewsFeed';
import TimelinePreview from '../components/TimelinePreview';
import InvestigatorsPreview from '../components/InvestigatorsPreview';
import VisitorStats from '../components/VisitorStats';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { hayTestimonios } from '../data/testimonios';

export default function Home() {
  useDocumentTitle('Archivo UAP en español');

  return (
    <div>
      <Hero />
      <ArchiveIndex />
      <FeaturedCase />
      <MethodPrinciples />
      <NewsFeed />
      <TimelinePreview />
      <InvestigatorsPreview />
      <VisitorStats />

      <section className="relative overflow-hidden border-t border-ink/15 bg-paper py-16 sm:py-24" aria-labelledby="participar">
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="shell relative grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end lg:gap-20">
          <div>
            <p className="eyebrow-lg text-ink-soft">
              <span className="inline-block h-2 w-2 bg-signal" aria-hidden="true" />
              Participar
            </p>
            <h2
              id="participar"
              className="mt-5 font-display text-[clamp(2.7rem,5vw,4.75rem)] font-normal leading-[0.96] tracking-[-0.04em] text-ink"
            >
              ¿Viste algo que{' '}
              <br />
              <em className="text-signal">no podés explicar?</em>
            </h2>
          </div>
          <div>
            <p className="max-w-[530px] text-[15px] leading-[1.75] text-ink-soft sm:text-base">
              Antes de reportar, descartá lo evidente y anotá lo que importa. Si tu observación sigue en pie, el
              archivo empieza por un registro bien hecho: fecha, lugar, trayectoria y contexto.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link to="/reportar" className="btn btn-primary">
                Cómo reportar
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to={hayTestimonios ? '/testimonios' : '/reportar#contar'}
                className="link-arrow text-ink hover:text-signal"
              >
                {hayTestimonios ? 'Leer testimonios' : 'Enviar un relato'}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-5 max-w-[480px] border-l border-ink/20 pl-4 text-xs leading-relaxed text-ink-muted">
              Archivo Aurora no es un organismo oficial. Los relatos recibidos se leen antes de publicarse y
              nunca se presentan como expedientes verificados.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
