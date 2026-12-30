/**
 * Genera una imagen de vista previa (Open Graph) por ruta, durante el build.
 *
 * Sin esto todas las URLs comparten la miniatura de la portada: alguien comparte
 * el expediente de Trelew por WhatsApp y se ve igual que la página de inicio.
 *
 * La plantilla replica la identidad editorial del sitio: papel cálido, tinta,
 * Newsreader y una placa de señal en verde profundo. Satori maqueta el texto y
 * resvg lo rasteriza a PNG en `dist/og/`.
 */

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createRequire } from 'node:module';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { decompress } from 'wawoff2';

const require = createRequire(import.meta.url);

const ANCHO = 1200;
const ALTO = 630;
const PAPEL = '#F1F2F0';
const PAPEL_CLARO = '#FAFAF8';
const TINTA = '#151815';
const TINTA_SUAVE = '#3A443D';
const TINTA_MUTED = '#68736B';
const SENAL = '#D9482B';
const CAMPO = '#0A2420';

/** Las fuentes salen de node_modules, así no hay binarios en el repositorio. */
async function cargarFuentes() {
  const ruta = (paquete, archivo) => join(dirname(require.resolve(`${paquete}/package.json`)), 'files', archivo);
  // wawoff2 comparte memoria interna entre llamadas: descomprimir en serie y copiar
  // a un Buffer propio antes de pasar la fuente a satori.
  const news400 = Buffer.from(
    await decompress(readFileSync(ruta('@fontsource/newsreader', 'newsreader-latin-400-normal.woff2'))),
  );
  const news500 = Buffer.from(
    await decompress(readFileSync(ruta('@fontsource/newsreader', 'newsreader-latin-500-normal.woff2'))),
  );
  const mono500 = Buffer.from(
    await decompress(readFileSync(ruta('@fontsource/ibm-plex-mono', 'ibm-plex-mono-latin-500-normal.woff2'))),
  );

  return [
    { name: 'Newsreader', weight: 400, style: 'normal', data: news400 },
    { name: 'Newsreader', weight: 500, style: 'normal', data: news500 },
    {
      name: 'Inter',
      weight: 400,
      style: 'normal',
      data: readFileSync(ruta('@fontsource/inter', 'inter-latin-400-normal.woff')),
    },
    { name: 'IBM Plex Mono', weight: 500, style: 'normal', data: mono500 },
  ];
}

/** Hiperscript mínimo: satori acepta este mismo objeto que produciría JSX. */
const h = (type, style, ...children) => ({
  type,
  props: { style: { display: 'flex', ...style }, children: children.flat().filter(Boolean) },
});

/** El titular largo se achica para que nunca desborde ni se corte. */
function cuerpoTitulo(texto) {
  if (texto.length > 78) return 44;
  if (texto.length > 52) return 54;
  if (texto.length > 32) return 64;
  return 74;
}

/** Marca gráfica: horizonte, órbita y punto de señal. */
function marca() {
  return h(
    'div',
    {
      width: 40,
      height: 40,
      background: TINTA,
      position: 'relative',
      overflow: 'hidden',
      marginRight: 14,
      flexShrink: 0,
    },
    h('div', {
      position: 'absolute',
      left: 8,
      right: 8,
      top: 27,
      height: 1,
      background: PAPEL_CLARO,
    }),
    h('div', {
      position: 'absolute',
      left: 11,
      top: 17,
      width: 18,
      height: 18,
      borderRadius: 18,
      border: `1px solid ${PAPEL_CLARO}`,
      clipPath: 'inset(0 0 9px 0)',
    }),
    h('div', {
      position: 'absolute',
      right: 7,
      top: 7,
      width: 4,
      height: 4,
      borderRadius: 4,
      background: SENAL,
    }),
  );
}

function placaSenal() {
  const anillo = (radio) =>
    h('div', {
      position: 'absolute',
      left: 196 - radio,
      top: 300 - radio,
      width: radio * 2,
      height: radio * 2,
      borderRadius: radio,
      border: '1px solid rgba(250,248,242,0.18)',
    });

  return h(
    'div',
    {
      position: 'absolute',
      right: 0,
      top: 0,
      width: 392,
      height: ALTO,
      background: CAMPO,
      overflow: 'hidden',
    },
    // Retícula
    ...[72, 144, 216, 288, 360].map((y) =>
      h('div', { position: 'absolute', left: 0, right: 0, top: y, height: 1, background: 'rgba(250,248,242,0.055)' }),
    ),
    ...[72, 144, 216, 288, 360].map((x) =>
      h('div', { position: 'absolute', top: 0, bottom: 0, left: x, width: 1, background: 'rgba(250,248,242,0.055)' }),
    ),
    anillo(168),
    anillo(126),
    anillo(84),
    anillo(42),
    // Ejes
    h('div', { position: 'absolute', left: 28, right: 28, top: 300, height: 1, background: 'rgba(250,248,242,0.15)' }),
    h('div', { position: 'absolute', top: 60, bottom: 60, left: 196, width: 1, background: 'rgba(250,248,242,0.15)' }),
    // Señal
    h('div', {
      position: 'absolute',
      left: 278,
      top: 188,
      width: 28,
      height: 28,
      borderRadius: 28,
      border: '1px solid rgba(217,72,43,0.4)',
    }),
    h('div', {
      position: 'absolute',
      left: 285,
      top: 195,
      width: 14,
      height: 14,
      borderRadius: 14,
      border: '1px solid rgba(217,72,43,0.75)',
    }),
    h('div', {
      position: 'absolute',
      left: 290,
      top: 200,
      width: 4,
      height: 4,
      borderRadius: 4,
      background: SENAL,
    }),
    h('div', { position: 'absolute', left: 196, top: 300, width: 96, height: 1, background: 'rgba(217,72,43,0.75)', transform: 'rotate(-42deg)', transformOrigin: 'left center' }),
    h('div', { position: 'absolute', left: 292, top: 196, width: 46, height: 1, background: 'rgba(217,72,43,0.55)' }),
    h('div', { position: 'absolute', left: 338, top: 168, width: 1, height: 28, background: 'rgba(217,72,43,0.55)' }),
    // Rótulos
    h('div', { position: 'absolute', left: 30, top: 28, fontFamily: 'IBM Plex Mono', fontSize: 12, letterSpacing: 2, color: 'rgba(250,248,242,0.55)' }, 'LÁMINA 01 / SEÑAL'),
    h('div', { position: 'absolute', right: 30, top: 28, fontFamily: 'IBM Plex Mono', fontSize: 12, letterSpacing: 2, color: 'rgba(250,248,242,0.55)' }, 'ARCHIVO / ABIERTO'),
    h('div', { position: 'absolute', left: 30, top: 300, width: 26, height: 1, background: SENAL }),
    h('div', { position: 'absolute', left: 30, top: 314, fontFamily: 'IBM Plex Mono', fontSize: 11, letterSpacing: 2, color: 'rgba(250,248,242,0.5)' }, 'UAP / LECTURA ABIERTA'),
    h('div', { position: 'absolute', left: 30, bottom: 28, fontFamily: 'IBM Plex Mono', fontSize: 11, letterSpacing: 2, color: 'rgba(250,248,242,0.45)' }, '32°09′N / 119°34′O'),
    h('div', { position: 'absolute', right: 30, bottom: 28, fontFamily: 'IBM Plex Mono', fontSize: 11, letterSpacing: 2, color: 'rgba(250,248,242,0.45)' }, 'RADAR + FLIR'),
  );
}

function plantilla({ kicker, titulo, pie }) {
  return h(
    'div',
    { width: ANCHO, height: ALTO, background: PAPEL, position: 'relative', fontFamily: 'Inter' },

    placaSenal(),

    h(
      'div',
      {
        position: 'relative',
        width: 808,
        height: ALTO,
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '52px 48px 42px 64px',
      },

      // Cabecera de marca
      h(
        'div',
        { alignItems: 'center', justifyContent: 'space-between' },
        h(
          'div',
          { alignItems: 'center' },
          marca(),
          h(
            'div',
            { flexDirection: 'column' },
            h('div', { fontFamily: 'Newsreader', fontSize: 34, lineHeight: 0.9, color: TINTA, letterSpacing: -1 }, 'Aurora'),
            h('div', { fontFamily: 'IBM Plex Mono', fontSize: 9, letterSpacing: 2.4, color: TINTA_MUTED, marginTop: 3 }, 'ARCHIVO UAP'),
          ),
        ),
        h('div', { fontFamily: 'IBM Plex Mono', fontSize: 10, letterSpacing: 2, color: TINTA_MUTED }, 'ARCHIVO PÚBLICO / UAP'),
      ),

      // Titular editorial
      h(
        'div',
        { flexDirection: 'column' },
        h(
          'div',
          { alignItems: 'center', marginBottom: 18 },
          h('div', { width: 26, height: 3, background: SENAL, marginRight: 10 }),
          h('div', { fontFamily: 'IBM Plex Mono', fontSize: 15, letterSpacing: 2.4, color: TINTA_SUAVE, textTransform: 'uppercase' }, kicker),
        ),
        h('div', { fontFamily: 'Newsreader', fontSize: cuerpoTitulo(titulo), lineHeight: 1.02, letterSpacing: -1.4, color: TINTA, maxWidth: 680 }, titulo),
        pie && h('div', { fontFamily: 'Inter', fontSize: 22, color: TINTA_MUTED, marginTop: 20, maxWidth: 620 }, pie),
      ),

      // Pie
      h(
        'div',
        {
          borderTop: '1px solid rgba(21,24,21,0.18)',
          paddingTop: 16,
          alignItems: 'center',
          justifyContent: 'space-between',
        },
        h('div', { fontFamily: 'IBM Plex Mono', fontSize: 11, letterSpacing: 2, color: TINTA_MUTED }, 'ARCHIVO AURORA / UAP EN ESPAÑOL'),
        h('div', { fontFamily: 'IBM Plex Mono', fontSize: 11, letterSpacing: 2, color: TINTA_MUTED }, 'LEER · CONTRASTAR · PREGUNTAR'),
      ),
    ),
  );
}

/** Recorta el título del buscador por si una ruta no declaró `og`. */
const desdeTitle = (title) => title.split(/ [—·-] /)[0].trim();

/**
 * Escribe `dist/og/<slug>.png` para cada ruta y devuelve un mapa
 * `{ '/ruta': '/og/slug.png' }` para que el HTML apunte a la suya.
 */
export async function generarPortadas(metas, outDir) {
  const fonts = await cargarFuentes();
  const mapa = {};
  mkdirSync(join(outDir, 'og'), { recursive: true });

  for (const meta of metas) {
    const datos = meta.og || { kicker: 'Archivo Aurora', titulo: desdeTitle(meta.title) };
    const svg = await satori(plantilla({ ...datos, titulo: datos.titulo || desdeTitle(meta.title) }), {
      width: ANCHO,
      height: ALTO,
      fonts,
    });
    const png = new Resvg(svg, { fitTo: { mode: 'width', value: ANCHO } }).render().asPng();

    const slug = meta.path === '/' ? 'inicio' : meta.path.slice(1).replace(/\//g, '-');
    writeFileSync(join(outDir, 'og', `${slug}.png`), png);
    mapa[meta.path] = `/og/${slug}.png`;
  }

  return mapa;
}
