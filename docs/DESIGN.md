# Archivo Aurora — sistema de diseño

Este documento es la referencia para cualquier persona (o agente) que toque la interfaz.
El objetivo es una publicación de archivo e investigación, no una web de ciencia ficción:
**gris claro, tinta, tipografía editorial y datos verificables**. Nada de neón, cristales, glow,
degradados arcoíris, alienígenas ni emojis como iconografía principal.

## 1. Identidad

- Nombre visible: **Archivo Aurora** / wordmark **AURORA**.
- Descriptor: **Archivo UAP** o **Archivo público del fenómeno aéreo no identificado**.
- Tono: sobrio, preciso, curioso y editorial. Sin sensacionalismo ni mayúsculas gritadas.
- La evidencia manda. La credibilidad A/B/C es una clasificación documental, no una opinión.
- Español rioplatense neutro, con acentos correctos.

## 2. Paleta (Tailwind)

| Token | Hex | Uso |
| --- | --- | --- |
| `paper` | `#F1F2F0` | Fondo principal |
| `paper-light` | `#FAFAF8` | Superficies, tarjetas, inputs |
| `paper-deep` | `#E4E7E3` | Bloques alternos, hover, separadores |
| `paper-dark` | `#D2D7D2` | Líneas/áreas de énfasis |
| `ink` | `#151815` | Texto principal, botones primarios |
| `ink-soft` | `#3A443D` | Texto secundario |
| `ink-muted` | `#5B665E` | Metadatos y texto auxiliar |
| `ink-faint` | `#747E76` | Placeholders, numeración y detalles |
| `signal` | `#D9482B` | Acento principal (bermellón), enlaces activos, alertas editoriales |
| `signal-dark` | `#B3371E` | Hover del acento |
| `signal-soft` | `#F3E0D9` | Fondos suaves de acento |
| `field` | `#12342E` | Verde profundo: secciones oscuras y placas |
| `field-deep` | `#0A2420` | Fondo oscuro principal |
| `field-light` | `#1C473F` | Hover/bordes sobre oscuro |
| `sand` | `#D7C6A8` | Papel secundario sobre oscuro |
| `brass` | `#C6A15B` | Detalles excepcionales (sellos, evidencia A) |

Regla: 90 % gris claro + tinta; el acento se usa con intención. El verde profundo reemplaza
al negro para las secciones oscuras. No usar morado, cian neón, rosa neón ni amarillo chillón.

Compatibilidad temporal: el alias `aurora.*` se mantiene mapeado a esta paleta para que
código aún no migrado compile. No usar `aurora-*` en código nuevo.

## 3. Tipografía

- `font-display`: **Newsreader** (serif editorial). Titulares grandes, años, números de sección.
  Usar peso 400/500; la itálica se reserva para énfasis editorial.
- `font-sans`: **Inter**. Texto corrido, botones, navegación.
- `font-mono`: **IBM Plex Mono**. Etiquetas, códigos, fechas, coordenadas, contadores.

Escala:
- Portada: `.h1` (clamp 3.15 → 6.5rem), `.h2`, `.h3`.
- Cuerpo: 15–18 px, línea 1.6–1.75. Evitar párrafos de más de 75 caracteres.
- Etiquetas: `.eyebrow` (10–11 px, mayúsculas, tracking 0.18em).
- Las cifras y años usan `font-variant-numeric: tabular-nums` cuando corresponde.

## 4. Espaciado, forma y profundidad

- Contenedor: `.shell` (1320 px máx., padding 20/32/48) y `.shell-narrow` (900 px).
- Secciones: `py-16 sm:py-24`, con variedad; evitar que todo sea una tarjeta centrada.
- Radios: 2–6 px como máximo en controles y tarjetas. Sin `rounded-3xl` ni píldoras por todos lados.
- Bordes: hairlines `border-ink/15`; sobre oscuro `border-paper/15`.
- Sombras: prácticamente ninguna. Como mucho `shadow-[0_20px_50px_rgba(10,36,32,0.12)]` en overlays.
- Retícula: usar líneas de 1 px, reglas horizontales, columnas visibles y números de índice
  (`01`, `02`…). Los `border-t` y el aire son la estructura.
- No usar `backdrop-blur` decorativo salvo en cabecera fija/overlays.
- No usar `bg-gradient-to-r` en botones ni texto con gradiente.

## 5. Componentes y clases disponibles

Definidas en `src/index.css`:
- `.shell`, `.shell-narrow`
- `.eyebrow`, `.eyebrow-lg`
- `.h1`, `.h2`, `.h3`, `.deck`
- `.btn`, `.btn-primary`, `.btn-signal`, `.btn-outline`, `.btn-light`, `.btn-ghost-light`
- `.tag`, `.tag-signal`, `.tag-field`, `.tag-brass`
- `.chip`, `.chip-active`
- `.field-label`, `.input`
- `.surface`, `.surface-dark`, `.grid-lines`, `.blueprint-dark`
- `.link-arrow`
- `.prose-archive` para texto de expediente
- `.no-scrollbar`
- `.page-enter` (animación sutil de entrada, respeta reduced motion)

Reglas de composición:
- Cabecera de sección (`PageHero`): bloque editorial de papel con etiqueta, titular serif,
  entradilla, acción opcional y una **placa geométrica abstracta** (no ilustraciones de naves,
  alienígenas, ovnis caricaturescos ni emojis). Fondo integrado con la página.
- Tarjetas: `surface` con borde fino, sin sombras ni cristal. Imagen con proporción estable,
  overlay mínimo, metadatos en mono y hover sobrio (borde tinta, leve desplazamiento).
- Botones: rectangulares (radio 2 px), sin glow. Un CTA primario por bloque.
- Filtros: `.chip` / `.chip-active`; selects e inputs con `.input`.
- Estados vacíos y de error: editoriales, con título serif y explicación útil.
- Secciones oscuras: `bg-field-deep text-paper` con `blueprint-dark` y bordes `paper/15`;
  nunca texto gris claro sobre fondo claro ni `text-gray-*` en nuevas vistas.
- Iconos: Lucide, 16–20 px, trazo 1.5–1.75. No emojis.

## 6. Movimiento

- Transiciones de 150–250 ms, hover sutil.
- Animaciones decorativas solo si aportan (barrido de radar muy lento), siempre con
  `prefers-reduced-motion` desactivándolas.
- Evitar animaciones infinitas llamativas en la portada. La portada debe sentirse calmada.

## 7. Accesibilidad y calidad

- Un solo `h1` por página; jerarquía correcta de encabezados.
- `aria-current="page"` en la navegación, estados `aria-expanded`, `aria-label` descriptivos.
- `:focus-visible` visible en todos los controles; no eliminar contornos sin reemplazo.
- Contraste AA: texto tinta sobre papel; sobre `field` usar `paper` (no `ink-muted`).
- Botones de solo icono con nombre accesible. Inputs con label o `aria-label`.
- Enlaces externos con `rel="noopener noreferrer"` y, si abre pestaña, indicación visual.
- Evitar overflow horizontal en 360, 390, 768, 1024 y 1440 px.
- No romper rutas, filtros, formularios, enlaces de API ni la carga diferida.
- No inventar datos, fuentes, cifras ni biografías. Usar los datos existentes.

## 8. Voz visual por página

- **Inicio**: portada de revista/observatorio. Titular serif grande a la izquierda, placa de
  señal oscura a la derecha, índice del archivo, expediente en foco, radar de noticias,
  línea de tiempo, investigadores y cierre para reportar.
- **Expedientes**: índice de archivo, filtros discretos, fichas con foto/registro, año,
  lugar, tipo y evidencia. Detalle: artículo de investigación con cabecera editorial, ficha
  técnica lateral y bloques documentales (testigos, hipótesis, documentos, cronología).
- **Mapa**: experiencia cartográfica profesional. Controles claros y legibles sobre el mapa,
  panel de expedientes y filtros con estética de archivo; no tapar el mapa con degradados neón.
- **Catálogo / Biblioteca / Canales**: sala de lectura y filmoteca. Portadas protagonistas,
  filtros tipo índice, fichas ordenadas.
- **Noticias**: sala de prensa. Titulares, fuentes, tiempo y enlaces externos claros.
- **Investigadores / Timeline / Hynek**: material de referencia, sobrio y legible.
- **Reportar / Testimonios / Favoritos / 404**: misma familia visual, sin romper la calma.
