import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ufoCases } from '../data/cases';
import { timelineEvents } from '../data/timeline';

/** Convierte coordenadas decimales en una notación de ficha de archivo. */
function formatCoordinate(value: number, positive: string, negative: string) {
  const direction = value >= 0 ? positive : negative;
  const absolute = Math.abs(value);
  const degrees = Math.floor(absolute);
  const minutes = Math.round((absolute - degrees) * 60);
  return `${degrees}°${String(minutes).padStart(2, '0')}′ ${direction}`;
}

/** Anillos y marcas de la placa: geometría de observación, sin naves ni alienígenas. */
function SignalDiagram() {
  const ticks = Array.from({ length: 36 }, (_, index) => {
    const angle = (index / 36) * Math.PI * 2;
    const inner = index % 3 === 0 ? 148 : 154;
    const outer = 161;
    return {
      x1: 210 + Math.cos(angle) * inner,
      y1: 180 + Math.sin(angle) * inner,
      x2: 210 + Math.cos(angle) * outer,
      y2: 180 + Math.sin(angle) * outer,
      strong: index % 3 === 0,
    };
  });

  return (
    <svg viewBox="0 0 420 360" className="h-auto w-full" aria-hidden="true">
      <defs>
        <radialGradient id="hero-signal-field" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1C473F" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#0A2420" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="210" cy="180" r="170" fill="url(#hero-signal-field)" />
      <path d="M18 180H402M210 10V350" stroke="#FAF8F2" strokeOpacity="0.14" />
      <path d="M30 180H390M210 22V338" stroke="#FAF8F2" strokeOpacity="0.12" strokeDasharray="1 7" />

      <circle cx="210" cy="180" r="174" fill="none" stroke="#FAF8F2" strokeOpacity="0.14" />
      <circle cx="210" cy="180" r="132" fill="none" stroke="#FAF8F2" strokeOpacity="0.18" />
      <circle cx="210" cy="180" r="92" fill="none" stroke="#FAF8F2" strokeOpacity="0.22" />
      <circle cx="210" cy="180" r="50" fill="none" stroke="#FAF8F2" strokeOpacity="0.3" />
      <circle cx="210" cy="180" r="22" fill="none" stroke="#FAF8F2" strokeOpacity="0.4" />

      {ticks.map((tick, index) => (
        <line
          key={index}
          x1={tick.x1}
          y1={tick.y1}
          x2={tick.x2}
          y2={tick.y2}
          stroke="#FAF8F2"
          strokeOpacity={tick.strong ? 0.35 : 0.16}
        />
      ))}

      <g className="radar-sweep" style={{ transformOrigin: '210px 180px' }}>
        <path d="M210 180L380 107A186 186 0 0 0 322 42Z" fill="#D9482B" fillOpacity="0.13" />
        <path d="M210 180L380 107" stroke="#D9482B" strokeOpacity="0.7" strokeWidth="1.2" />
      </g>

      <path d="M210 180L309 117" stroke="#FAF8F2" strokeOpacity="0.22" strokeDasharray="2 4" />
      <circle cx="309" cy="117" r="14" fill="none" stroke="#D9482B" strokeOpacity="0.35" />
      <circle cx="309" cy="117" r="7" fill="none" stroke="#D9482B" strokeOpacity="0.65" />
      <circle cx="309" cy="117" r="3" fill="#D9482B" />
      <path d="M309 117V54H356" fill="none" stroke="#D9482B" strokeOpacity="0.55" />
      <text
        x="356"
        y="47"
        textAnchor="end"
        fill="#FAF8F2"
        fillOpacity="0.7"
        fontFamily="'IBM Plex Mono', monospace"
        fontSize="8"
        letterSpacing="1.2"
      >
        SEÑAL / 14.11.2004
      </text>

      <circle cx="110" cy="246" r="2.5" fill="#FAF8F2" fillOpacity="0.55" />
      <circle cx="286" cy="246" r="2" fill="#FAF8F2" fillOpacity="0.35" />
      <circle cx="146" cy="94" r="2" fill="#FAF8F2" fillOpacity="0.4" />

      <text x="20" y="24" fill="#FAF8F2" fillOpacity="0.45" fontFamily="'IBM Plex Mono', monospace" fontSize="8" letterSpacing="1.2">
        N
      </text>
      <path d="M24 32V46M18 39H30" stroke="#FAF8F2" strokeOpacity="0.35" />
      <text x="400" y="346" textAnchor="end" fill="#FAF8F2" fillOpacity="0.35" fontFamily="'IBM Plex Mono', monospace" fontSize="8" letterSpacing="1.2">
        ORBITA / 01
      </text>
    </svg>
  );
}

export default function Hero() {
  const countryCount = new Set(ufoCases.map((item) => item.country)).size;
  const years = timelineEvents.map((event) => event.year);
  const yearSpan = Math.max(...years) - Math.min(...years);
  const featured = ufoCases.find((item) => item.id === 'tic-tac-2004') ?? ufoCases[0];
  const featuredDate = new Date(`${featured.date}T00:00:00`);
  const featuredYear = featuredDate.getFullYear();
  const lat = formatCoordinate(featured.coordinates[0], 'N', 'S');
  const lon = formatCoordinate(featured.coordinates[1], 'E', 'O');

  const stats = [
    { value: `${ufoCases.length}`, suffix: '+', label: 'Expedientes documentados' },
    { value: `${countryCount}`, suffix: '', label: 'Países representados' },
    { value: `${yearSpan}`, suffix: '', label: 'Años de registro' },
  ];

  return (
    <section className="relative overflow-hidden border-b border-ink/15 bg-paper">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="shell relative grid gap-14 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:grid-cols-[minmax(0,1.08fr)_minmax(400px,0.92fr)] lg:items-center lg:gap-16 lg:py-20">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-4">
            <p className="eyebrow-lg text-ink-soft">
              <span className="inline-flex items-center gap-2">
                <span className="inline-block h-2 w-2 bg-signal" aria-hidden="true" />
                Archivo público · Fenómeno UAP
              </span>
            </p>
            <p className="eyebrow hidden sm:block">Vol. 01 / {new Date().getFullYear()}</p>
          </div>

          <h1 className="mt-7 font-display text-[clamp(2.9rem,6vw,5.35rem)] font-normal leading-[0.94] tracking-[-0.045em] text-ink">
            El cielo no es{' '}
            <br />
            un misterio.{' '}
            <br />
            <em className="text-signal">
              Es un archivo{' '}
              <br />
              abierto.
            </em>
          </h1>

          <p className="deck mt-7 max-w-[570px]">
            Reunimos avistamientos, documentos oficiales y la cultura que nació alrededor del fenómeno aéreo no
            identificado. Sin sensacionalismo. Con fuentes, contexto y preguntas.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link to="/expedientes" className="btn btn-primary">
              Explorar expedientes
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/mapa" className="btn btn-outline">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Ver mapa de casos
            </Link>
          </div>

          <dl className="mt-10 grid max-w-[570px] grid-cols-3 border-t border-ink/15 pt-5">
            {stats.map((stat) => (
              <div key={stat.label} className="pr-3">
                <dd className="font-display text-[clamp(2rem,3.3vw,2.8rem)] leading-none tracking-[-0.04em] text-ink">
                  {stat.value}
                  {stat.suffix && <span className="text-signal">{stat.suffix}</span>}
                </dd>
                <dt className="mt-2 max-w-[130px] font-mono text-[9px] uppercase leading-[1.5] tracking-[0.12em] text-ink-muted">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        <figure className="relative mx-auto w-full max-w-[480px] lg:ml-auto lg:mr-0">
          <div className="relative overflow-hidden border border-ink/15 bg-field-deep text-paper shadow-[0_26px_80px_rgba(10,36,32,0.18)]">
            <div className="blueprint-dark pointer-events-none absolute inset-0 opacity-80" aria-hidden="true" />
            <div className="relative flex items-center justify-between border-b border-paper/15 px-5 py-3 font-mono text-[9px] uppercase tracking-[0.16em] text-paper/60">
              <span>Lámina 01 / Señal</span>
              <span>Archivo abierto</span>
            </div>
            <div className="relative px-3 pb-4 pt-2 sm:px-5 sm:pb-5">
              <SignalDiagram />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-paper/15 px-2 pt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-paper/55 sm:px-3">
                <span>
                  {lat} / {lon}
                </span>
                <span>Radar + FLIR</span>
              </div>
            </div>
          </div>

          <figcaption className="relative z-10 mx-4 -mt-5 border border-ink/10 border-l-2 border-l-signal bg-paper-light p-4 shadow-[0_16px_40px_rgba(10,36,32,0.12)] sm:mx-6 sm:p-5">
            <div className="flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.14em] text-ink-muted">
              <span>Expediente destacado</span>
              <span>{featuredYear}</span>
            </div>
            <Link
              to={`/expedientes/${featured.id}`}
              className="group mt-2 flex items-start justify-between gap-4"
            >
              <span className="font-display text-[1.65rem] leading-[1.02] tracking-[-0.025em] text-ink transition-colors group-hover:text-signal sm:text-[1.85rem]">
                {featured.title}
              </span>
              <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-ink/20 text-ink transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
            <p className="mt-2 font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-ink-muted">
              {featured.location} · Evidencia {featured.credibility}
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
