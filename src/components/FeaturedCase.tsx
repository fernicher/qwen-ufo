import { ArrowRight, ArrowUpRight, Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ufoCases } from '../data/cases';
import { getExtra } from '../data/expediente-extras';
import { useWikiPoster } from '../hooks/useWikiPoster';

/** Ficha editorial de un caso real, con su imagen de referencia si existe. */
export default function FeaturedCase() {
  const featured = ufoCases.find((item) => item.id === 'tic-tac-2004') ?? ufoCases[0];
  const extra = getExtra(featured.id);
  const { poster } = useWikiPoster(extra.wiki || '');
  const date = new Date(`${featured.date}T00:00:00`);
  const dateLabel = date.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
  const place = featured.city
    ? [featured.city, featured.region, featured.country].filter(Boolean).join(', ')
    : `${featured.location}, ${featured.country}`;

  return (
    <section className="relative overflow-hidden bg-field-deep text-paper" aria-labelledby="expediente-foco">
      <div className="blueprint-dark pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="shell relative py-16 sm:py-24">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-paper/15 pb-4">
          <p className="eyebrow-lg text-sand">
            <span className="inline-block h-2 w-2 bg-signal" aria-hidden="true" />
            Expediente en foco
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-paper/60">
            Archivo / {date.getFullYear()}
          </p>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1.04fr)_minmax(360px,0.96fr)] lg:items-center lg:gap-16">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/55">
              {featured.title}
            </p>
            <h2
              id="expediente-foco"
              className="mt-4 max-w-[620px] font-display text-[clamp(2.5rem,4.6vw,4.35rem)] font-normal leading-[0.98] tracking-[-0.035em]"
            >
              El día que el radar{' '}
              <br />
              y el FLIR{' '}
              <br />
              <em className="text-sand">coincidieron.</em>
            </h2>
            <p className="mt-6 max-w-[520px] text-[15px] leading-[1.75] text-paper/72">
              {featured.description} El caso reúne registro instrumental, testimonios militares y una de las
              secuencias de video más analizadas del archivo contemporáneo.
            </p>

            <dl className="mt-8 grid max-w-[540px] grid-cols-1 gap-x-8 gap-y-5 border-t border-paper/15 pt-6 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-paper/60">Fecha</dt>
                <dd className="mt-1.5 flex items-center gap-2 text-sm text-paper/85">
                  <Calendar className="h-3.5 w-3.5 text-sand" aria-hidden="true" />
                  {dateLabel}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-paper/60">Lugar</dt>
                <dd className="mt-1.5 flex items-start gap-2 text-sm text-paper/85">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sand" aria-hidden="true" />
                  {place}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-paper/60">Evidencia</dt>
                <dd className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-brass">
                  Clasificación {featured.credibility} · Radar + FLIR
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-paper/60">Registro</dt>
                <dd className="mt-1.5 text-sm text-paper/85">Detección por radar y video infrarrojo</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to={`/expedientes/${featured.id}`} className="btn btn-light">
                Abrir el expediente
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/expedientes" className="link-arrow text-paper/80 hover:text-paper">
                Ver todos los casos
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <figure className="relative">
            <div className="relative overflow-hidden border border-paper/20 bg-field">
              <div className="relative aspect-[4/3] sm:aspect-[5/4] lg:aspect-[4/5]">
                {poster ? (
                  <img
                    src={poster}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover opacity-90 grayscale-[30%] contrast-[1.05] transition-all duration-700 hover:grayscale-0"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-field">
                    <svg viewBox="0 0 420 360" className="h-full w-full" aria-hidden="true">
                      <defs>
                        <radialGradient id="featured-field" cx="50%" cy="50%" r="55%">
                          <stop offset="0%" stopColor="#1C473F" stopOpacity="0.95" />
                          <stop offset="100%" stopColor="#0A2420" stopOpacity="0" />
                        </radialGradient>
                      </defs>
                      <circle cx="210" cy="180" r="165" fill="url(#featured-field)" />
                      <circle cx="210" cy="180" r="128" fill="none" stroke="#FAF8F2" strokeOpacity="0.16" />
                      <circle cx="210" cy="180" r="90" fill="none" stroke="#FAF8F2" strokeOpacity="0.22" />
                      <circle cx="210" cy="180" r="52" fill="none" stroke="#FAF8F2" strokeOpacity="0.3" />
                      <path d="M24 180H396M210 12V348" stroke="#FAF8F2" strokeOpacity="0.14" />
                      <path d="M210 180L342 98" stroke="#D9482B" strokeOpacity="0.75" />
                      <circle cx="342" cy="98" r="16" fill="none" stroke="#D9482B" strokeOpacity="0.4" />
                      <circle cx="342" cy="98" r="7" fill="none" stroke="#D9482B" strokeOpacity="0.75" />
                      <circle cx="342" cy="98" r="3" fill="#D9482B" />
                      <path d="M342 98V52H382" fill="none" stroke="#D9482B" strokeOpacity="0.55" />
                      <text x="382" y="45" textAnchor="end" fill="#FAF8F2" fillOpacity="0.65" fontFamily="'IBM Plex Mono', monospace" fontSize="8" letterSpacing="1.2">
                        TIC TAC / 2004
                      </text>
                    </svg>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-field-deep via-field-deep/10 to-transparent" aria-hidden="true" />
                <div className="absolute left-4 top-4 flex items-center gap-2 border border-paper/20 bg-field-deep/75 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-paper/75 backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 bg-signal" aria-hidden="true" />
                  Imagen de referencia · Wikipedia
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-paper/55">Evidencia</p>
                    <p className="font-display text-4xl leading-none text-paper">
                      {featured.credibility}
                      <span className="ml-2 align-middle font-mono text-[8px] uppercase tracking-[0.12em] text-paper/55">
                        documental
                      </span>
                    </p>
                  </div>
                  <div className="archive-stamp h-16 w-16 shrink-0 -rotate-6 text-sand">
                    Caso
                    <br />
                    abierto
                  </div>
                </div>
              </div>
            </div>
            <figcaption className="mt-3 text-[10px] leading-relaxed text-paper/65">
              Material gráfico de referencia. La imagen no forma parte del expediente original ni acredita por sí
              sola el caso.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
