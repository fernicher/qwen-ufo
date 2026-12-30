import { MapContainer, TileLayer, CircleMarker, Tooltip } from 'react-leaflet';
import type { CountryHit } from '../hooks/useVisitorStats';
import { countryCentroids } from '../data/countryCentroids';
import 'leaflet/dist/leaflet.css';

function countryName(code: string): string {
  try {
    return new Intl.DisplayNames(['es'], { type: 'region' }).of(code) || code;
  } catch {
    return code;
  }
}

export default function VisitorMap({ countries }: { countries: CountryHit[] }) {
  const points = countries.filter((country) => countryCentroids[country.code]);
  const max = points.length ? Math.max(...points.map((point) => point.count)) : 1;

  return (
    <MapContainer
      center={[20, -30]}
      zoom={1}
      minZoom={1}
      maxZoom={6}
      className="aurora-visitor-map h-full w-full"
      zoomControl={false}
      attributionControl={false}
      scrollWheelZoom={false}
      worldCopyJump
    >
      <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" maxZoom={19} />
      {points.map((country) => {
        const radius = 5 + 16 * Math.sqrt(country.count / max);
        return (
          <CircleMarker
            key={country.code}
            center={countryCentroids[country.code]}
            radius={radius}
            pathOptions={{ color: '#12342E', weight: 1.5, fillColor: '#D9482B', fillOpacity: 0.5 }}
          >
            <Tooltip direction="top" offset={[0, -4]} opacity={1}>
              <span className="font-semibold">{countryName(country.code)}</span>:{' '}
              {country.count.toLocaleString('es-AR')}
            </Tooltip>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
