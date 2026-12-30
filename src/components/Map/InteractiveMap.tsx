import { MapContainer, TileLayer, Marker, Popup, Tooltip, ZoomControl, ScaleControl, useMap } from 'react-leaflet';
import { useEffect, useMemo, useRef } from 'react';
import type { RefObject } from 'react';
import type { DivIcon, LatLngBoundsExpression, Marker as LeafletMarker } from 'leaflet';
import { ufoCases } from '../../data/cases';
import type { UFOCase } from '../../data/cases';
import { createCaseIcon } from './CaseMarker';
import CasePopup from './CasePopup';
import 'leaflet/dist/leaflet.css';

/**
 * Encuadre inicial del atlas (escritorio y tablet): todos los casos del
 * archivo. Las longitudes se enmarcan entre -130° y 130° para centrar el mapa
 * en el Atlántico: a 1440 px entran todos los casos en zoom 2. En teléfonos,
 * `NarrowViewport` aplica un encuadre propio (ver más abajo).
 */
const INITIAL_BOUNDS: LatLngBoundsExpression = [
  [Math.min(...ufoCases.map((c) => c.coordinates[0])), -130],
  [Math.max(...ufoCases.map((c) => c.coordinates[0])), 130],
];

/**
 * Estilos cartográficos propios. No tocan index.css: viven con el mapa y se
 * aplican sólo dentro de `.aurora-map`, para que los controles de Leaflet
 * hablen el mismo idioma de papel, tinta y hairlines que el resto del sitio.
 */
const MAP_STYLES = `
.aurora-map.leaflet-container {
  background: #E4E7E3;
  color: #151815;
  font-family: 'Inter', system-ui, sans-serif;
}
.aurora-map .leaflet-tile-pane {
  filter: grayscale(0.28) saturate(0.62) contrast(0.95) brightness(1.03);
}
.aurora-map.leaflet-container .leaflet-bar {
  border: 1px solid rgba(21, 24, 21, 0.22);
  border-radius: 2px;
  box-shadow: 0 8px 22px rgba(10, 36, 32, 0.12);
  overflow: hidden;
}
.aurora-map.leaflet-container .leaflet-bar a,
.aurora-map.leaflet-container .leaflet-bar a:hover {
  width: 36px;
  height: 36px;
  line-height: 34px;
  background: #FAFAF8;
  color: #151815;
  border-bottom: 1px solid rgba(21, 24, 21, 0.12);
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 18px;
  font-weight: 400;
  transition: background-color 150ms ease;
}
.aurora-map.leaflet-container .leaflet-bar a:last-child {
  border-bottom: 0;
}
.aurora-map.leaflet-container .leaflet-bar a:hover,
.aurora-map.leaflet-container .leaflet-bar a:focus {
  background: #E4E7E3;
  color: #151815;
}
.aurora-map.leaflet-container .leaflet-bar a:focus-visible {
  outline: 2px solid #D9482B;
  outline-offset: -2px;
}
.aurora-map.leaflet-container .leaflet-control-attribution {
  background: rgba(250, 248, 242, 0.92);
  color: #3A443D;
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 9px;
  line-height: 1.5;
  letter-spacing: 0.01em;
  padding: 3px 8px;
}
.aurora-map.leaflet-container .leaflet-control-attribution a {
  color: #12342E;
  text-decoration: underline;
  text-underline-offset: 2px;
}
.aurora-map.leaflet-container .leaflet-control-scale-line {
  background: rgba(250, 248, 242, 0.9);
  border: 1px solid rgba(21, 24, 21, 0.45);
  border-top: none;
  color: #151815;
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: 0.04em;
  padding: 1px 5px;
  line-height: 1.4;
}
.aurora-map.leaflet-container .leaflet-popup-content-wrapper {
  padding: 0;
  border-radius: 2px;
  background: #FAFAF8;
  color: #151815;
  border: 1px solid rgba(21, 24, 21, 0.16);
  box-shadow: 0 22px 50px rgba(10, 36, 32, 0.22);
}
.aurora-map.leaflet-container .leaflet-popup-content {
  margin: 0;
  width: auto !important;
  line-height: 1.5;
}
.aurora-map.leaflet-container .leaflet-popup-tip {
  background: #FAFAF8;
  box-shadow: none;
}
.aurora-map.leaflet-container .leaflet-popup-content a {
  color: inherit;
  text-decoration: none;
}
.aurora-map.leaflet-container .leaflet-popup-content a.btn-primary {
  color: #FAFAF8;
}
.aurora-map.leaflet-container .leaflet-popup-close-button {
  top: 5px;
  right: 5px;
  width: 28px;
  height: 28px;
  padding: 0;
  color: #3A443D;
  font: 400 20px/28px 'Inter', system-ui, sans-serif;
  text-align: center;
}
.aurora-map.leaflet-container .leaflet-popup-close-button:hover {
  color: #151815;
  background: #E4E7E3;
}
.aurora-map.leaflet-container .leaflet-tooltip.aurora-tip {
  background: #151815;
  border: 0;
  border-radius: 2px;
  color: #FAFAF8;
  box-shadow: 0 8px 20px rgba(10, 36, 32, 0.24);
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 10px;
  line-height: 1.4;
  letter-spacing: 0.02em;
  padding: 6px 8px;
  max-width: 230px;
  white-space: normal;
  text-align: center;
}
.aurora-map.leaflet-container .leaflet-tooltip-top.aurora-tip::before {
  border-top-color: #151815;
}
.aurora-map.leaflet-container .leaflet-tooltip-bottom.aurora-tip::before {
  border-bottom-color: #151815;
}
.aurora-map .aurora-marker {
  background: transparent;
  border: 0;
}
.aurora-pin {
  display: flex;
  width: 30px;
  height: 30px;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  background: #FAFAF8;
  border: 1.5px solid var(--pin-tone);
  color: var(--pin-tone);
  box-shadow: 0 1px 3px rgba(10, 36, 32, 0.28);
  transition: transform 150ms ease, background-color 150ms ease, color 150ms ease;
}
.aurora-pin__glyph {
  display: flex;
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: center;
}
.aurora-pin svg {
  display: block;
  width: 18px;
  height: 18px;
}
.aurora-map .leaflet-marker-icon:hover .aurora-pin,
.aurora-pin:hover {
  transform: scale(1.12);
}
.aurora-pin.is-selected {
  background: var(--pin-tone);
  color: #FAFAF8;
  box-shadow: 0 0 0 3px #FAFAF8, 0 0 0 5px #D9482B, 0 4px 10px rgba(10, 36, 32, 0.3);
}
.aurora-map .leaflet-marker-icon:focus-visible {
  outline: 2px solid #D9482B;
  outline-offset: 3px;
  border-radius: 999px;
}
@media (prefers-reduced-motion: reduce) {
  .aurora-pin { transition: none; }
  .aurora-map .leaflet-marker-icon:hover .aurora-pin { transform: none; }
}
`;

/**
 * En teléfonos el mapamundi a zoom 2 no entra en el ancho disponible y el
 * encuadre centrado en Greenwich deja la costa oeste de EE. UU. contra el
 * borde. Corremos el centro al Atlántico sur para que todos los casos queden
 * completos; sólo el extremo de Indonesia queda a un paneo de distancia.
 */
function NarrowViewport() {
  const map = useMap();
  useEffect(() => {
    if (map.getSize().x < 520) {
      map.setView([4, -24], 1, { animate: false });
    }
  }, [map]);
  return null;
}

/** El popup del caso seleccionado se abre al llegar el vuelo (y si ya estaba, al instante). */
function MapController({
  selectedCaseId,
  cases,
  markers,
}: {
  selectedCaseId: string | null;
  cases: UFOCase[];
  markers: RefObject<Record<string, LeafletMarker | null>>;
}) {
  const map = useMap();

  useEffect(() => {
    if (!selectedCaseId) return;
    const selected = cases.find((x) => x.id === selectedCaseId);
    if (!selected) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    map.flyTo(selected.coordinates, 6, { duration: reduceMotion ? 0 : 1.2 });

    const marker = markers.current[selectedCaseId];
    if (!marker) return;

    let opened = false;
    const open = () => {
      if (opened) return;
      opened = true;
      marker.openPopup();
    };
    // El popup se abre al terminar el vuelo. Si el mapa ya estaba en destino,
    // moveend puede no dispararse: el temporizador sirve de respaldo.
    map.once('moveend', open);
    const timer = window.setTimeout(open, 1500);
    return () => {
      window.clearTimeout(timer);
      map.off('moveend', open);
    };
  }, [selectedCaseId, cases, map, markers]);

  return null;
}

export default function InteractiveMap({
  cases,
  selectedCaseId,
  onSelectCase,
}: {
  cases: UFOCase[];
  selectedCaseId: string | null;
  onSelectCase: (id: string) => void;
}) {
  const markers = useRef<Record<string, LeafletMarker | null>>({});

  const icons = useMemo(() => {
    const result = {} as Record<UFOCase['type'], { base: DivIcon; selected: DivIcon }>;
    (['avistamiento', 'aterrizaje', 'contacto', 'radar', 'fotografico'] as UFOCase['type'][]).forEach((type) => {
      result[type] = { base: createCaseIcon(type, false), selected: createCaseIcon(type, true) };
    });
    return result;
  }, []);

  return (
    <>
      <style>{MAP_STYLES}</style>
      <MapContainer
        bounds={INITIAL_BOUNDS}
        boundsOptions={{ padding: [26, 26] }}
        minZoom={1}
        maxZoom={12}
        className="aurora-map z-0 h-full w-full"
        zoomControl={false}
        attributionControl
        scrollWheelZoom={false}
        worldCopyJump
      >
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'
          maxZoom={19}
        />
        <ZoomControl position="topright" />
        <ScaleControl position="bottomleft" imperial={false} />
        <NarrowViewport />
        <MapController selectedCaseId={selectedCaseId} cases={cases} markers={markers} />

        {cases.map((c) => {
          const isSelected = selectedCaseId === c.id;
          return (
            <Marker
              key={c.id}
              position={c.coordinates}
              icon={isSelected ? icons[c.type].selected : icons[c.type].base}
              ref={(instance) => {
                markers.current[c.id] = instance;
              }}
              title={c.title}
              zIndexOffset={isSelected ? 1000 : 0}
              riseOnHover
              eventHandlers={{ click: () => onSelectCase(c.id) }}
            >
              <Tooltip
                key={isSelected ? 'permanent' : 'hover'}
                className="aurora-tip"
                direction="top"
                offset={[0, -18]}
                opacity={1}
                permanent={isSelected}
              >
                {c.title}
              </Tooltip>
              <Popup minWidth={300} maxWidth={320} autoPanPadding={[24, 24]} className="aurora-popup">
                <CasePopup caseData={c} />
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </>
  );
}
