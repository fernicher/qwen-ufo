import { Link } from 'react-router-dom';
import { ExternalLink, Camera, ClipboardList, EyeOff, Building2, Radio } from 'lucide-react';
import { declassifications } from '../data/declassifications';
import { hayTestimonios } from '../data/testimonios';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageHero from '../components/PageHero';
import SightingForm from '../components/SightingForm';

/** Lo que explica la enorme mayoría de los reportes. Descartarlo primero es lo que da valor al resto. */
const CONFUSIONES = [
  { titulo: 'Satélites Starlink', detalle: 'Una fila de puntos regulares que cruza el cielo en silencio, sobre todo poco después del atardecer.' },
  { titulo: 'Venus y Júpiter', detalle: 'Muy brillantes cerca del horizonte, parecen moverse y cambiar de color por la turbulencia atmosférica.' },
  { titulo: 'Drones', detalle: 'Luces de colores que se detienen, giran en seco y descienden. Cada vez son la explicación más frecuente.' },
  { titulo: 'Globos sonda y linternas', detalle: 'Se desplazan con el viento y suben o bajan sin control aparente.' },
  { titulo: 'Nubes lenticulares', detalle: 'Con forma de disco y bordes limpios, típicas de zonas de montaña.' },
  { titulo: 'Reentradas y meteoros', detalle: 'Un objeto que se fragmenta en varios puntos brillantes y se apaga en segundos.' },
];

const ANOTAR = [
  'Fecha y hora exactas, con la zona horaria.',
  'Lugar desde donde observaste, con coordenadas si puedes.',
  'Hacia dónde mirabas y a qué altura sobre el horizonte.',
  'Cuánto duró, medido y no estimado de memoria.',
  'Trayectoria: recta, en zigzag, estática, en ascenso.',
  'Tamaño aparente comparado con algo conocido: la luna, la uña del pulgar con el brazo extendido.',
  'Color, brillo y si cambiaron durante la observación.',
  'Si hubo sonido, y si algún aparato eléctrico se comportó de forma extraña.',
  'Quién más lo vio y cómo contactarlo.',
  'Estado del cielo: nubes, viento, visibilidad.',
];

const GRABAR = [
  'Apoya el teléfono en algo fijo: el temblor de la mano arruina cualquier análisis posterior.',
  'Incluye en el encuadre una referencia fija —un tejado, un árbol, una antena—. Sin ella no se puede calcular ni tamaño ni distancia.',
  'No uses zoom digital: multiplica el ruido y destruye el detalle real.',
  'Graba en una sola toma larga en vez de varios clips cortos.',
  'Guarda el archivo original sin editar ni recortar, y no lo mandes por mensajería antes de archivarlo: la compresión borra información.',
  'Anota qué dispositivo usaste.',
];

const INDICE = [
  { id: 'descartar', numero: '01', label: 'Descartar lo evidente' },
  { id: 'anotar', numero: '02', label: 'Qué anotar' },
  { id: 'grabar', numero: '03', label: 'Si vas a grabar' },
  { id: 'contar', numero: '04', label: 'Cuéntanoslo' },
  { id: 'organismos', numero: '05', label: 'Dónde reportarlo' },
];

const pad = (n: number) => String(n + 1).padStart(2, '0');

function SectionHeader({
  number,
  icon: Icon,
  id,
  title,
  intro,
}: {
  number: string;
  icon: typeof EyeOff;
  id: string;
  title: string;
  intro?: string;
}) {
  return (
    <header className="max-w-3xl">
      <div className="flex items-center gap-3">
        <span className="font-mono text-[10px] tabular-nums tracking-[0.16em] text-signal-dark">{number}</span>
        <span className="h-px w-7 bg-ink/25" aria-hidden="true" />
        <Icon className="h-4 w-4 text-ink-muted" aria-hidden="true" />
      </div>
      <h2
        id={id}
        className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-normal leading-[1.02] tracking-[-0.03em] text-ink"
      >
        {title}
      </h2>
      {intro && <p className="mt-3 text-[15px] leading-[1.72] text-ink-soft">{intro}</p>}
    </header>
  );
}

export default function Reportar() {
  useDocumentTitle('Cómo reportar un avistamiento');

  return (
    <div className="bg-paper pb-20 sm:pb-28">
      <PageHero
        scene="reportar"
        accent="#D9482B"
        badge="Guía práctica"
        title={
          <>
            Cómo reportar un <em className="italic text-signal-dark">avistamiento</em>
          </>
        }
        subtitle="Qué descartar primero, qué anotar mientras ocurre y a qué organismo oficial acudir en cada país."
      />

      <div className="shell pt-10 sm:pt-14">
        <nav
          aria-label="Contenido de la guía"
          className="flex flex-wrap items-center gap-x-7 gap-y-1 border-y border-ink/15 py-4"
        >
          <span className="eyebrow">En esta guía</span>
          {INDICE.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="group inline-flex items-baseline gap-2 py-1.5 text-[13px] font-medium text-ink-soft transition-colors duration-200 hover:text-ink"
            >
              <span className="font-mono text-[9px] tracking-[0.12em] text-ink-faint">{s.numero}</span>
              <span className="decoration-signal/60 underline-offset-4 group-hover:underline">{s.label}</span>
            </a>
          ))}
        </nav>

        <section id="descartar" aria-labelledby="descartar-title" className="mt-12 scroll-mt-28 sm:mt-16">
          <SectionHeader
            number="01"
            icon={EyeOff}
            id="descartar-title"
            title="Primero, descarta lo evidente"
            intro="Casi todo lo que se reporta tiene explicación conocida. Descartarla no le resta interés a tu observación: es justamente lo que hace creíble al puñado de casos que no encajan en ninguna de estas categorías."
          />
          <ul className="mt-8 grid gap-x-10 border-t border-ink/15 sm:grid-cols-2">
            {CONFUSIONES.map((c, i) => (
              <li key={c.titulo} className="border-b border-ink/10 py-5">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[10px] tabular-nums text-ink-faint">{pad(i)}</span>
                  <h3 className="font-display text-[1.3rem] leading-tight tracking-[-0.015em] text-ink">{c.titulo}</h3>
                </div>
                <p className="mt-1.5 pl-7 text-[14px] leading-[1.65] text-ink-soft">{c.detalle}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="anotar" aria-labelledby="anotar-title" className="mt-14 scroll-mt-28 sm:mt-20">
          <SectionHeader
            number="02"
            icon={ClipboardList}
            id="anotar-title"
            title="Qué anotar mientras ocurre"
            intro="La memoria se reordena sola en cuestión de minutos. Todo lo que puedas escribir en el momento vale más que cualquier reconstrucción posterior."
          />
          <ol className="mt-8 grid gap-x-10 border-t border-ink/15 sm:grid-cols-2">
            {ANOTAR.map((item, i) => (
              <li key={item} className="flex items-baseline gap-3 border-b border-ink/10 py-4">
                <span className="font-mono text-[10px] tabular-nums text-ink-faint">{pad(i)}</span>
                <span className="text-[14px] leading-[1.6] text-ink-soft">{item}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section
        id="grabar"
        aria-labelledby="grabar-title"
        className="mt-14 scroll-mt-24 overflow-hidden bg-field-deep text-paper sm:mt-20"
      >
        <div className="blueprint-dark">
          <div className="shell py-14 sm:py-20">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] tabular-nums tracking-[0.16em] text-sand">03</span>
                  <span className="h-px w-7 bg-paper/25" aria-hidden="true" />
                  <Camera className="h-4 w-4 text-sand" aria-hidden="true" />
                </div>
                <h2
                  id="grabar-title"
                  className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-normal leading-[1.02] tracking-[-0.03em] text-paper"
                >
                  Si vas a grabar
                </h2>
                <p className="mt-3 max-w-md text-[15px] leading-[1.72] text-paper/70">
                  La mayoría de los videos que circulan son inservibles por motivos técnicos, no por lo que muestran.
                  Estas seis cosas marcan la diferencia entre un registro analizable y una mancha luminosa.
                </p>
              </div>

              <ol className="lg:col-span-7">
                {GRABAR.map((item, i) => (
                  <li
                    key={item}
                    className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 border-t border-paper/15 py-5 first:border-t-0 first:pt-0 last:pb-0"
                  >
                    <span className="font-display text-[1.4rem] leading-none tabular-nums text-sand">{pad(i)}</span>
                    <p className="text-[14px] leading-[1.65] text-paper/85">{item}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <div className="shell">
        <section id="contar" aria-labelledby="contar-title" className="scroll-mt-28 pt-14 sm:pt-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <SectionHeader number="04" icon={Radio} id="contar-title" title="Cuéntanoslo" />
                <p className="mt-5 text-[15px] leading-[1.72] text-ink-soft">
                  Si viste algo y ya descartaste lo evidente, escríbelo aquí. Los relatos que llegan se leen uno por uno
                  y se contrastan con registros de tráfico aéreo, efemérides y lanzamientos antes de decidir nada.
                </p>
                <div className="mt-6 border-l-2 border-signal pl-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-signal-dark">Antes de enviar</p>
                  <p className="mt-2 text-[13px] leading-[1.7] text-ink-soft">
                    Nada se publica automáticamente. Lo que llegue a publicarse aparecerá siempre marcado como{' '}
                    <strong className="font-semibold text-ink">testimonio sin verificar</strong>, separado de los
                    expedientes documentados. Esa distinción es lo que sostiene el archivo: sin ella, un relato no
                    comprobado contaminaría el valor de los casos que sí tienen respaldo.
                    {hayTestimonios && (
                      <>
                        {' '}
                        <Link
                          to="/testimonios"
                          className="font-medium text-signal-dark underline decoration-signal/40 underline-offset-2 hover:decoration-signal"
                        >
                          Mira los que ya se publicaron
                        </Link>
                        .
                      </>
                    )}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <SightingForm />
            </div>
          </div>
        </section>

        <section id="organismos" aria-labelledby="organismos-title" className="mt-16 scroll-mt-28 sm:mt-24">
          <SectionHeader
            number="05"
            icon={Building2}
            id="organismos-title"
            title="Dónde reportarlo oficialmente"
            intro="Organismos oficiales que investigan el fenómeno, con su punto de entrada público. No todos admiten denuncias de particulares: algunos sólo publican los casos que investigan por vía militar o aeronáutica. Si el tuyo no está en la lista, la autoridad aeronáutica civil de tu país es el primer sitio al que acudir."
          />

          <ul className="mt-8 border-t border-ink/15">
            {declassifications.map((d, i) => (
              <li key={d.id} className="border-b border-ink/10">
                <a
                  href={d.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[1.75rem_minmax(0,1fr)_auto] gap-x-2 py-5 sm:grid-cols-[2.5rem_minmax(0,1fr)_auto] sm:gap-x-5 sm:py-6"
                >
                  <span className="pt-1 font-mono text-[10px] tabular-nums text-ink-faint">{pad(i)}</span>
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-signal-dark">
                        {d.country}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                        {d.period}
                      </span>
                    </span>
                    <h3 className="mt-2 font-display text-[1.3rem] leading-[1.15] tracking-[-0.015em] text-ink decoration-signal/50 decoration-1 underline-offset-[5px] transition-colors group-hover:underline sm:text-[1.45rem]">
                      {d.agency}
                      <span className="sr-only"> (abre en una pestaña nueva)</span>
                    </h3>
                    <p className="mt-1.5 max-w-[70ch] text-[14px] leading-[1.65] text-ink-soft">{d.description}</p>
                  </span>
                  <ExternalLink
                    className="mt-1.5 h-4 w-4 text-ink-faint transition-colors group-hover:text-signal"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-10 border-t border-ink/15 pt-6 text-[12.5px] leading-[1.7] text-ink-muted">
          Enviar tu relato a este archivo no equivale a una denuncia: no somos un organismo oficial ni trasladamos nada
          a ninguno. Si quieres que quede registrado formalmente, hazlo además por los canales de arriba. La guía es
          orientativa: los organismos y sus requisitos cambian, así que confirma siempre en su sitio antes de enviar
          nada.
        </p>
      </div>
    </div>
  );
}
