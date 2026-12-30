import { DivIcon } from 'leaflet';
import type { UFOCase } from '../../data/cases';
import { CASE_TONE } from '../../data/caseVisuals';

/**
 * Glifos mínimos por tipo de caso. Van embebidos en el HTML del DivIcon porque
 * Leaflet construye los marcadores fuera del árbol de React; son dibujos
 * geométricos, no emojis ni iconografía de ciencia ficción.
 */
const GLYPHS: Record<UFOCase['type'], string> = {
  avistamiento:
    '<circle cx="12" cy="10.5" r="2.6" fill="currentColor"/><circle cx="12" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.45"/><path d="M8.5 16.5 6 20.5M15.5 16.5 18 20.5M12 14v4" fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.7"/>',
  aterrizaje:
    '<path d="M7 7.5h10L12 16.5z" fill="currentColor"/><path d="M5 20.5h14" fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.55"/><ellipse cx="12" cy="18.4" rx="5.2" ry="1.4" fill="none" stroke="currentColor" stroke-width="1" opacity="0.6"/>',
  contacto:
    '<circle cx="9" cy="12" r="4.6" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="15" cy="12" r="4.6" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/>',
  radar:
    '<circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.4"/><circle cx="12" cy="12" r="3.8" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.65"/><path d="M12 12V5" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/>',
  fotografico:
    '<rect x="4.8" y="7.5" width="14.4" height="10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M9 7.5V5.8h6v1.7" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="12.5" r="2.7" fill="none" stroke="currentColor" stroke-width="1.4"/>',
};

/**
 * Marcador cartográfico: punto de papel con borde de tinta y un glifo por tipo.
 * El caso seleccionado invierte el relleno y suma un anillo bermellón.
 * Las clases se estilizan desde InteractiveMap (fuera de index.css).
 */
export const createCaseIcon = (type: UFOCase['type'], selected = false) => {
  const tone = CASE_TONE[type];
  return new DivIcon({
    className: 'aurora-marker',
    html: `<span class="aurora-pin${selected ? ' is-selected' : ''}" style="--pin-tone:${tone}"><span class="aurora-pin__glyph"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${GLYPHS[type]}</svg></span></span>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    tooltipAnchor: [0, -17],
    popupAnchor: [0, -17],
  });
};
