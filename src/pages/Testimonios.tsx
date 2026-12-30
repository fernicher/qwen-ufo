import { Navigate, Link } from 'react-router-dom';
import {
  Quote,
  CalendarDays,
  MapPin,
  Clock,
  Timer,
  Users,
  Ban,
  ExternalLink,
  FileSearch,
  ShieldQuestion,
} from 'lucide-react';
import { testimoniosOrdenados, hayTestimonios, type Testimonio } from '../data/testimonios';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageHero from '../components/PageHero';

const fechaLarga = (iso: string) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('es', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

/** Dato suelto de la ficha. No se dibuja si el relato no lo trae. */
function Dato({ icon: Icon, children }: { icon: typeof MapPin; children?: string }) {
  if (!children) return null;
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase leading-none tracking-[0.06em] text-ink-muted">
      <Icon className="h-3.5 w-3.5 shrink-0 text-ink-faint" aria-hidden="true" />
      {children}
    </span>
  );
}

function Tarjeta({ t }: { t: Testimonio }) {
  return (
    <article id={t.id} className="scroll-mt-28 border border-ink/15 bg-paper-light">
      {/* La marca va arriba de todo: nadie debería leer el relato sin verla */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-b border-signal/25 bg-signal-soft/70 px-5 py-3 sm:px-7">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-signal-dark">
          <ShieldQuestion className="h-3.5 w-3.5" aria-hidden="true" /> Testimonio sin verificar
        </span>
        <span className="hidden h-3 w-px bg-signal/30 sm:inline-block" aria-hidden="true" />
        <span className="text-[11px] leading-snug text-ink-soft">
          Relato de un particular. No hay documentación que lo respalde.
        </span>
      </div>

      <div className="p-5 sm:p-7">
        <div className="flex items-start justify-between gap-5">
          <div className="min-w-0">
            <p className="eyebrow">Lugar de la observación</p>
            <h3 className="mt-2 font-display text-[1.6rem] font-normal leading-[1.05] tracking-[-0.02em] text-ink">
              {t.lugar}
              {t.pais && <span className="font-normal text-ink-muted">, {t.pais}</span>}
            </h3>
          </div>
          <Quote className="hidden h-7 w-7 shrink-0 text-signal/50 sm:block" aria-hidden="true" />
        </div>

        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2.5 border-y border-ink/10 py-3">
          <Dato icon={CalendarDays}>{fechaLarga(t.fecha)}</Dato>
          <Dato icon={Clock}>{t.hora}</Dato>
          <Dato icon={Timer}>{t.duracion}</Dato>
          <Dato icon={Users}>{t.testigos}</Dato>
        </div>

        <blockquote className="relative mt-5 border-l-2 border-signal/40 pl-5">
          <p className="whitespace-pre-line text-[15px] leading-[1.8] text-ink-soft">{t.relato}</p>
        </blockquote>

        {(t.movimiento || t.descartado) && (
          <dl className="mt-6 grid gap-5 border-t border-ink/10 pt-5 sm:grid-cols-2">
            {t.movimiento && (
              <div>
                <dt className="eyebrow">Cómo se movía</dt>
                <dd className="mt-2 text-[14px] leading-relaxed text-ink-soft">{t.movimiento}</dd>
              </div>
            )}
            {t.descartado && (
              <div>
                <dt className="eyebrow flex items-center gap-1.5">
                  <Ban className="h-3 w-3" aria-hidden="true" /> Lo que dice haber descartado
                </dt>
                <dd className="mt-2 text-[14px] leading-relaxed text-ink-soft">{t.descartado}</dd>
              </div>
            )}
          </dl>
        )}

        {/* La nota es lo que separa un archivo de un muro de mensajes */}
        <div className="mt-6 flex gap-3 border border-ink/15 bg-paper p-4">
          <FileSearch className="mt-0.5 h-4 w-4 shrink-0 text-field" aria-hidden="true" />
          <div>
            <h4 className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink-soft">
              Nota del archivo
            </h4>
            <p className="mt-1.5 text-[13.5px] leading-[1.7] text-ink-soft">{t.nota}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-4">
          <span className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.08em] text-ink-muted">
            {t.autor ? `Enviado por ${t.autor}` : 'Enviado de forma anónima'} · Publicado el {fechaLarga(t.publicado)}
          </span>
          {t.enlace && (
            <a
              href={t.enlace}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="link-arrow text-signal-dark hover:text-signal"
            >
              Material aportado
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sr-only"> (abre en una pestaña nueva)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Testimonios() {
  useDocumentTitle('Testimonios de avistamientos');

  // Sin relatos publicados la sección no existe. Quien llegue por una URL vieja
  // aterriza donde puede hacer algo útil, en vez de en una página vacía.
  if (!hayTestimonios) return <Navigate to="/reportar" replace />;

  return (
    <div className="bg-paper pb-20 sm:pb-28">
      <PageHero
        scene="testimonios"
        accent="#12342E"
        badge="Relatos del público"
        title={
          <>
            Testimonios <em className="italic text-signal-dark">sin verificar</em>
          </>
        }
        subtitle="Lo que cuenta la gente que envió su avistamiento al archivo. Publicado tal como llegó, sin comprobar."
      />

      <div className="shell pt-10 sm:pt-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <aside className="lg:col-span-4" aria-labelledby="aviso-testimonios">
            <div className="lg:sticky lg:top-28">
              <div className="border border-ink/15 border-t-2 border-t-signal bg-paper-light p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="eyebrow">Aviso editorial</p>
                  <ShieldQuestion className="h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
                </div>
                <h2
                  id="aviso-testimonios"
                  className="mt-4 font-display text-[clamp(1.8rem,2.8vw,2.25rem)] font-normal leading-[1.05] tracking-[-0.025em] text-ink"
                >
                  Esto no son expedientes
                </h2>
                <p className="mt-3 text-[14px] leading-[1.72] text-ink-soft">
                  Un{' '}
                  <Link
                    to="/expedientes"
                    className="font-medium text-signal-dark underline decoration-signal/40 underline-offset-2 hover:decoration-signal"
                  >
                    expediente
                  </Link>{' '}
                  tiene respaldo: informes oficiales, registros de radar, prensa de la época, investigación de
                  terceros. Un testimonio es lo que alguien dice haber visto, y nada más. Se publican porque la
                  coincidencia entre relatos tiene valor por sí misma, no porque estén comprobados. Cada uno lleva una
                  nota con lo que se pudo contrastar, que muchas veces es nada.
                </p>

                <dl className="mt-5 grid grid-cols-2 gap-px border border-ink/10 bg-ink/10">
                  <div className="bg-paper px-3 py-3">
                    <dt className="eyebrow">Expediente</dt>
                    <dd className="mt-1.5 text-[12px] leading-snug text-ink-soft">Tiene respaldo documental.</dd>
                  </div>
                  <div className="bg-paper px-3 py-3">
                    <dt className="eyebrow text-signal-dark">Testimonio</dt>
                    <dd className="mt-1.5 text-[12px] leading-snug text-ink-soft">Es un relato sin comprobar.</dd>
                  </div>
                </dl>

                <p className="mt-5 border-t border-ink/10 pt-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-ink-muted">
                  {testimoniosOrdenados.length} {testimoniosOrdenados.length === 1 ? 'relato publicado' : 'relatos publicados'} · Ninguno verificado
                </p>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <div className="flex flex-col gap-4 border-b border-ink/15 pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">Relatos publicados</p>
                <h2 className="mt-2.5 font-display text-[clamp(1.8rem,2.8vw,2.25rem)] font-normal leading-[1.05] tracking-[-0.025em] text-ink">
                  Lo que cuenta la gente
                </h2>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                {testimoniosOrdenados.length} {testimoniosOrdenados.length === 1 ? 'relato' : 'relatos'}
              </p>
            </div>

            <div className="mt-6 space-y-6">
              {testimoniosOrdenados.map((t) => (
                <Tarjeta key={t.id} t={t} />
              ))}
            </div>

            <div className="mt-10 border-t border-ink/15 pt-6">
              <p className="text-[14px] leading-[1.72] text-ink-soft">
                ¿Viste algo? Antes de escribir, revisa{' '}
                <Link
                  to="/reportar"
                  className="font-medium text-signal-dark underline decoration-signal/40 underline-offset-2 hover:decoration-signal"
                >
                  qué conviene descartar y qué anotar
                </Link>
                . Los relatos que llegan se leen uno por uno; publicar puede llevar tiempo y no todos se publican.
              </p>
              <p className="mt-3 text-[12.5px] leading-[1.7] text-ink-muted">
                Los relatos se editan sólo para corregir ortografía o recortar datos personales. No se corrige el
                contenido de lo que cada persona dice haber visto.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
