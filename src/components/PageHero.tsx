import type { ReactElement, ReactNode } from 'react';

/**
 * Cabecera editorial de sección. Cada página recibe una placa geométrica
 * distinta, dibujada con líneas y coordenadas: el lenguaje visual del archivo,
 * lejos de las ilustraciones de naves y alienígenas del tema anterior.
 */

export type HeroScene =
  | 'catalogo'
  | 'expedientes'
  | 'biblioteca'
  | 'canales'
  | 'investigadores'
  | 'timeline'
  | 'noticias'
  | 'favoritos'
  | 'hynek'
  | 'reportar'
  | 'testimonios';

const sceneMeta: Record<HeroScene, { index: string; label: string; caption: string }> = {
  expedientes: { index: '01', label: 'Archivo de casos', caption: 'Fichas, evidencia y cronología' },
  noticias: { index: '02', label: 'Sala de prensa', caption: 'Señales recientes de múltiples fuentes' },
  catalogo: { index: '03', label: 'Filmoteca', caption: 'Cine, series y documentales · índice curado' },
  biblioteca: { index: '04', label: 'Bibliografía', caption: 'Libros, podcasts y fuentes de referencia' },
  canales: { index: '05', label: 'Videoteca', caption: 'Divulgación e investigación en video' },
  investigadores: { index: '06', label: 'Referencias', caption: 'Biografías, obras y casos relacionados' },
  timeline: { index: '07', label: 'Cronología', caption: 'Hitos, casos y desclasificaciones' },
  hynek: { index: '08', label: 'Clasificación', caption: 'Escala de encuentros cercanos' },
  reportar: { index: '09', label: 'Guía práctica', caption: 'Observar, registrar y reportar' },
  testimonios: { index: '10', label: 'Relatos', caption: 'Testimonios sin verificar' },
  favoritos: { index: '—', label: 'Colección personal', caption: 'Títulos guardados en este navegador' },
};

const L = '#FAF8F2';
const S = '#D9482B';

function T({ x, y, children, anchor = 'start', opacity = 0.55 }: { x: number; y: number; children: string; anchor?: 'start' | 'middle' | 'end'; opacity?: number }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fill={L}
      fillOpacity={opacity}
      fontFamily="'IBM Plex Mono', monospace"
      fontSize="8"
      letterSpacing="1.2"
    >
      {children}
    </text>
  );
}

function SceneNoticias() {
  return (
    <g>
      <circle cx="180" cy="136" r="108" fill="none" stroke={L} strokeOpacity="0.14" />
      <circle cx="180" cy="136" r="74" fill="none" stroke={L} strokeOpacity="0.2" />
      <circle cx="180" cy="136" r="38" fill="none" stroke={L} strokeOpacity="0.28" />
      <path d="M28 136H332M180 18V258" stroke={L} strokeOpacity="0.15" />
      <g className="radar-sweep">
        <path d="M180 136L284 79A118 118 0 0 0 180 18Z" fill={S} fillOpacity="0.2" />
        <path d="M180 136L284 79" stroke={S} strokeWidth="1.4" />
      </g>
      <circle cx="270" cy="76" r="10" fill="none" stroke={S} strokeOpacity="0.45" />
      <circle cx="270" cy="76" r="4" fill={S} />
      <circle cx="112" cy="202" r="2.5" fill={L} fillOpacity="0.55" />
      <circle cx="248" cy="184" r="2.5" fill={L} fillOpacity="0.55" />
      <circle cx="208" cy="92" r="2" fill={L} fillOpacity="0.35" />
      <T x={44} y={252}>RADAR / 24 H</T>
      <T x={262} y={44} anchor="middle">SEÑAL 03</T>
    </g>
  );
}

function SceneCatalogo() {
  const frames = [54, 144, 234];
  return (
    <g>
      <T x={54} y={62}>HOJA DE CONTACTO / 03</T>
      {frames.map((x, index) => (
        <g key={x}>
          <rect x={x} y={82} width="72" height="112" fill="none" stroke={L} strokeOpacity="0.35" />
          <rect x={x + 7} y={89} width="58" height="82" fill={L} fillOpacity="0.04" />
          <path d={`M${x + 28} 119l22 12-22 12z`} fill={index === 1 ? S : L} fillOpacity={index === 1 ? 0.95 : 0.35} />
          <T x={x} y={214}>{`0${index + 1}`}</T>
          <path d={`M${x} 82V76H${x + 10}`} stroke={L} strokeOpacity="0.5" />
        </g>
      ))}
      <path d="M54 232H306" stroke={L} strokeOpacity="0.16" />
      <T x={306} y={252} anchor="end">CINE · SERIES · DOCUMENTALES</T>
      <circle cx="306" cy="62" r="3" fill={S} />
    </g>
  );
}

function SceneExpedientes() {
  return (
    <g>
      <g transform="rotate(-5 170 150)">
        <rect x="82" y="76" width="190" height="158" fill={L} fillOpacity="0.03" stroke={L} strokeOpacity="0.25" />
      </g>
      <g transform="rotate(2 185 142)">
        <rect x="90" y="66" width="190" height="158" fill="#1C473F" stroke={L} strokeOpacity="0.45" />
        <path d="M90 92H280" stroke={L} strokeOpacity="0.25" />
        <T x={104} y={85}>EXPEDIENTE / 044</T>
        <rect x="104" y="108" width="104" height="6" fill={L} fillOpacity="0.55" />
        <rect x="104" y="124" width="148" height="4" fill={L} fillOpacity="0.22" />
        <rect x="104" y="136" width="128" height="4" fill={L} fillOpacity="0.22" />
        <rect x="104" y="148" width="140" height="4" fill={L} fillOpacity="0.22" />
        <rect x="104" y="172" width="54" height="18" fill={S} fillOpacity="0.95" />
        <T x={131} y={184} anchor="middle" opacity={0.95}>EVIDENCIA A</T>
        <circle cx="242" cy="190" r="24" fill="none" stroke={S} strokeOpacity="0.55" />
        <circle cx="242" cy="190" r="19" fill="none" stroke={S} strokeOpacity="0.3" strokeDasharray="3 3" />
        <T x={242} y={193} anchor="middle" opacity={0.8}>ARCHIVO</T>
      </g>
      <path d="M50 64V50H64M310 256V270H296" fill="none" stroke={L} strokeOpacity="0.35" />
    </g>
  );
}

function SceneBiblioteca() {
  const spines = [
    [50, 96], [66, 128], [82, 108], [98, 144], [114, 118], [130, 156], [146, 102], [162, 138], [178, 122],
    [194, 150], [210, 94], [226, 132], [242, 112], [258, 160], [274, 104], [290, 140], [306, 118],
  ];
  return (
    <g>
      <T x={50} y={64}>FONDO BIBLIOGRÁFICO</T>
      {spines.map(([x, height], index) => (
        <g key={x}>
          <rect x={x} y={236 - height} width="11" height={height} fill={index === 13 ? L : L} fillOpacity={index === 13 ? 0.2 : 0.07} stroke={index === 13 ? S : L} strokeOpacity={index === 13 ? 0.95 : 0.35} />
          <path d={`M${x + 3} ${236 - height + 14}h5`} stroke={index === 13 ? S : L} strokeOpacity={index === 13 ? 0.9 : 0.35} />
        </g>
      ))}
      <path d="M50 242H318" stroke={L} strokeOpacity="0.3" />
      <T x={50} y={260}>LECTURA / REFERENCIA</T>
      <circle cx="306" cy="62" r="3" fill={S} />
    </g>
  );
}

function SceneCanales() {
  return (
    <g>
      <rect x="84" y="78" width="170" height="104" fill="none" stroke={L} strokeOpacity="0.45" />
      <rect x="94" y="88" width="150" height="84" fill={L} fillOpacity="0.04" />
      <path d="M156 112l32 18-32 18z" fill={S} />
      <path d="M84 78l-10-10M254 78l10-10M84 182l-10 10M254 182l10 10" stroke={L} strokeOpacity="0.35" />
      <path d="M276 108a34 34 0 0 1 0 44M288 96a52 52 0 0 1 0 68" fill="none" stroke={S} strokeOpacity="0.65" />
      <T x={84} y={222}>CANAL / 01</T>
      <T x={84} y={244} opacity={0.35}>SEÑAL ABIERTA</T>
      <path d="M84 200H254" stroke={L} strokeOpacity="0.15" />
    </g>
  );
}

function SceneInvestigadores() {
  const people = [46, 132, 218];
  return (
    <g>
      <T x={46} y={64}>FICHAS / REFERENCIAS</T>
      {people.map((x, index) => (
        <g key={x}>
          <rect x={x} y={84} width="96" height="130" fill={L} fillOpacity="0.03" stroke={L} strokeOpacity="0.3" />
          <circle cx={x + 48} cy={132} r="19" fill="none" stroke={index === 1 ? S : L} strokeOpacity={index === 1 ? 0.9 : 0.45} />
          <path d={`M${x + 18} 190c0-17 13-28 30-28s30 11 30 28`} fill="none" stroke={index === 1 ? S : L} strokeOpacity={index === 1 ? 0.8 : 0.35} />
          <T x={x + 10} y={102}>{`0${index + 1}`}</T>
        </g>
      ))}
      <path d="M46 238H314" stroke={L} strokeOpacity="0.16" />
      <T x={46} y={256}>BIOGRAFÍA · OBRA · CASOS</T>
    </g>
  );
}

function SceneTimeline() {
  const nodes: [number, string][] = [
    [44, '1947'], [94, '1966'], [144, '1977'], [194, '1997'], [244, '2004'], [294, '2023'],
  ];
  return (
    <g>
      <T x={44} y={70}>CRONOLOGÍA / 1947—2026</T>
      <path d="M44 148H304" stroke={L} strokeOpacity="0.3" />
      <path d="M44 148H244" stroke={S} strokeOpacity="0.8" strokeWidth="1.4" />
      {nodes.map(([x, year], index) => (
        <g key={year}>
          <path d={`M${x} 140V156`} stroke={L} strokeOpacity="0.35" />
          <circle cx={x} cy={148} r={index === 4 ? 5 : 2.5} fill={index === 4 ? S : L} fillOpacity={index === 4 ? 1 : 0.55} />
          {index === 4 && <circle cx={x} cy={148} r="12" fill="none" stroke={S} strokeOpacity="0.4" />}
          <T x={x} y={176} anchor="middle" opacity={index === 4 ? 0.95 : 0.55}>{year}</T>
        </g>
      ))}
      <path d="M244 120V148" stroke={S} strokeOpacity="0.45" strokeDasharray="2 3" />
      <T x={244} y={112} anchor="middle" opacity={0.9}>NIMITZ</T>
      <path d="M44 220H304" stroke={L} strokeOpacity="0.1" />
      <T x={44} y={244} opacity={0.35}>CASOS · HITOS · DESCLASIFICACIONES</T>
    </g>
  );
}

function SceneFavoritos() {
  return (
    <g>
      <T x={50} y={64}>COLECCIÓN PERSONAL</T>
      <rect x="128" y="82" width="104" height="138" fill={L} fillOpacity="0.03" stroke={L} strokeOpacity="0.25" />
      <path d="M144 70h104v166l-52-28-52 28z" fill="#1C473F" stroke={L} strokeOpacity="0.55" />
      <path d="M160 102h56M160 118h72M160 134h44" stroke={L} strokeOpacity="0.28" />
      <path d="M180 184h32" stroke={S} strokeWidth="3" />
      <circle cx="230" cy="82" r="3" fill={S} />
      <T x={50} y={252}>GUARDADOS EN ESTE NAVEGADOR</T>
    </g>
  );
}

function SceneHynek() {
  return (
    <g>
      <circle cx="180" cy="140" r="112" fill="none" stroke={L} strokeOpacity="0.12" />
      <circle cx="180" cy="140" r="88" fill="none" stroke={L} strokeOpacity="0.18" />
      <circle cx="180" cy="140" r="64" fill="none" stroke={L} strokeOpacity="0.26" />
      <circle cx="180" cy="140" r="40" fill="none" stroke={L} strokeOpacity="0.36" />
      <circle cx="180" cy="140" r="16" fill="none" stroke={S} strokeOpacity="0.9" />
      <circle cx="180" cy="140" r="3" fill={S} />
      <path d="M28 140H332M180 26V254" stroke={L} strokeOpacity="0.12" />
      <T x={44} y={214}>CE1</T>
      <T x={64} y={178}>CE2</T>
      <T x={94} y={142}>CE3</T>
      <T x={132} y={112}>CE4</T>
      <T x={180} y={82} anchor="middle">CE5</T>
      <circle cx="280" cy="90" r="3.5" fill={S} />
      <T x={44} y={252} opacity={0.35}>ENCUENTROS CERCANOS / HYNEK</T>
    </g>
  );
}

function SceneReportar() {
  return (
    <g>
      <T x={48} y={64}>REGISTRO / OBSERVACIÓN</T>
      <circle cx="180" cy="146" r="62" fill="none" stroke={L} strokeOpacity="0.25" />
      <circle cx="180" cy="146" r="34" fill="none" stroke={L} strokeOpacity="0.35" />
      <path d="M90 146H270M180 54V238" stroke={L} strokeOpacity="0.25" />
      <path d="M180 66l8 72-8-12-8 12z" fill={S} fillOpacity="0.85" />
      <path d="M180 84v54M96 146h42M222 146h42" stroke={L} strokeOpacity="0.12" />
      <path d="M70 94V74H90M290 94V74H270M70 198V218H90M290 198V218H270" fill="none" stroke={L} strokeOpacity="0.3" />
      <circle cx="270" cy="74" r="3" fill={S} />
      <T x={48} y={252} opacity={0.35}>FECHA · LUGAR · DURACIÓN · TRAYECTORIA</T>
    </g>
  );
}

function SceneTestimonios() {
  return (
    <g>
      <T x={48} y={64}>RELATO / SIN VERIFICAR</T>
      <rect x="74" y="82" width="212" height="142" fill={L} fillOpacity="0.025" stroke={L} strokeOpacity="0.3" />
      <path d="M96 114h112M96 132h154M96 150h136M96 168h92" stroke={L} strokeOpacity="0.24" />
      <path d="M96 194h64" stroke={S} strokeWidth="2" />
      <circle cx="254" cy="188" r="28" fill="none" stroke={S} strokeOpacity="0.65" />
      <circle cx="254" cy="188" r="23" fill="none" stroke={S} strokeOpacity="0.35" strokeDasharray="3 3" />
      <T x={254} y={191} anchor="middle" opacity={0.85}>REVISAR</T>
      <T x={74} y={252} opacity={0.35}>ARCHIVO APARTE · NUNCA COMO EXPEDIENTE</T>
    </g>
  );
}

const SCENES: Record<HeroScene, () => ReactElement> = {
  noticias: SceneNoticias,
  catalogo: SceneCatalogo,
  expedientes: SceneExpedientes,
  biblioteca: SceneBiblioteca,
  canales: SceneCanales,
  investigadores: SceneInvestigadores,
  timeline: SceneTimeline,
  favoritos: SceneFavoritos,
  hynek: SceneHynek,
  reportar: SceneReportar,
  testimonios: SceneTestimonios,
};

interface PageHeroProps {
  scene: HeroScene;
  /** Color de acento de la sección. Se conserva por compatibilidad con las páginas. */
  accent?: string;
  badge: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  /** Contenido extra bajo el subtítulo (botones, contadores…) */
  children?: ReactNode;
}

export default function PageHero({ scene, badge, title, subtitle, children }: PageHeroProps) {
  const Scene = SCENES[scene];
  const meta = sceneMeta[scene];

  return (
    <header className="relative overflow-hidden border-b border-ink/15 bg-paper">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="shell relative grid gap-10 pb-14 pt-12 sm:pb-20 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_350px] lg:items-end lg:gap-16">
        <div className="max-w-[820px]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-4">
            <span className="eyebrow-lg text-ink-soft">
              <span className="inline-block h-2 w-2 bg-signal" aria-hidden="true" />
              {badge}
            </span>
            <span className="eyebrow hidden sm:inline">
              Archivo Aurora / {meta.index}
            </span>
          </div>
          <h1 className="mt-7 font-display text-[clamp(2.8rem,5.8vw,5.3rem)] font-normal leading-[0.95] tracking-[-0.04em] text-ink">
            {title}
          </h1>
          {subtitle && <p className="deck mt-5 max-w-[660px]">{subtitle}</p>}
          {children && <div className="mt-6">{children}</div>}
        </div>

        <aside
          className="hidden border border-ink/15 bg-field-deep text-paper lg:block"
          aria-hidden="true"
        >
          <div className="blueprint-dark p-5">
            <div className="flex items-center justify-between border-b border-paper/15 pb-3 font-mono text-[9px] uppercase tracking-[0.14em] text-paper/55">
              <span>
                {meta.index} / {meta.label}
              </span>
              <span>Lámina</span>
            </div>
            <svg viewBox="0 0 360 280" className="mt-3 h-[250px] w-full" role="presentation">
              <Scene />
            </svg>
            <p className="mt-2 border-t border-paper/10 pt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-paper/60">
              {meta.caption}
            </p>
          </div>
        </aside>
      </div>
    </header>
  );
}
