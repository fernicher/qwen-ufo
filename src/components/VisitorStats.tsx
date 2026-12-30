import { Suspense, lazy } from 'react';
import { Globe2, Users } from 'lucide-react';
import { useVisitorStats } from '../hooks/useVisitorStats';

// Leaflet pesa más que el resto de la portada junta: se carga sólo cuando esta
// sección llega a renderizarse, no en el paquete inicial.
const VisitorMap = lazy(() => import('./VisitorMap'));

const regionNames = (() => {
  try {
    return new Intl.DisplayNames(['es'], { type: 'region' });
  } catch {
    return null;
  }
})();

function countryName(code: string): string {
  try {
    return (regionNames && regionNames.of(code)) || code;
  } catch {
    return code;
  }
}

export default function VisitorStats() {
  const { data } = useVisitorStats();

  // Se oculta silenciosamente si el contador no está configurado o aún no hay datos.
  if (!data || !data.configured || data.total <= 0) return null;

  const top = data.countries.slice(0, 6);
  const max = top.length ? Math.max(...top.map((country) => country.count)) : 1;

  return (
    <section className="border-t border-ink/15 bg-paper py-12 sm:py-16" aria-label="Estadísticas de visitas">
      <div className="shell">
        <div className="border border-ink/15 bg-paper-light p-5 sm:p-7">
          <div className="flex flex-wrap items-end justify-between gap-5 border-b border-ink/15 pb-5">
            <div>
              <p className="eyebrow">Lectores del archivo</p>
              <p className="mt-2 font-display text-[2.6rem] leading-none tracking-[-0.035em] text-ink tabular-nums">
                {data.total.toLocaleString('es-AR')}
              </p>
              <p className="mt-2 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-muted">
                <Users className="h-3 w-3" aria-hidden="true" />
                Visitas registradas
              </p>
            </div>
            <p className="flex items-center gap-2 text-xs text-ink-muted">
              <Globe2 className="h-4 w-4 text-field" aria-hidden="true" />
              Desde dónde nos leen
            </p>
          </div>

          <div className="grid gap-6 pt-6 md:grid-cols-[1.35fr_1fr] md:gap-10">
            <div className="h-64 overflow-hidden border border-ink/10 bg-paper sm:h-72">
              <Suspense fallback={<div className="h-full w-full bg-paper-deep" />}>
                <VisitorMap countries={data.countries} />
              </Suspense>
            </div>

            <div className="flex flex-col justify-center">
              {top.length === 0 ? (
                <p className="text-sm text-ink-muted">Todavía registrando países…</p>
              ) : (
                <ul className="space-y-3">
                  {top.map((country) => (
                    <li key={country.code} className="flex items-center gap-3">
                      <span className="w-7 shrink-0 font-mono text-[9px] uppercase tracking-[0.08em] text-ink-muted">
                        {country.code}
                      </span>
                      <span className="w-28 shrink-0 truncate text-sm text-ink-soft">{countryName(country.code)}</span>
                      <span className="h-1.5 flex-1 overflow-hidden bg-paper-deep">
                        <span
                          className="block h-full bg-field"
                          style={{ width: `${Math.max(6, (country.count / max) * 100)}%` }}
                        />
                      </span>
                      <span className="w-10 shrink-0 text-right font-mono text-[10px] text-ink-muted tabular-nums">
                        {country.count}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <p className="mt-4 font-mono text-[8px] uppercase tracking-[0.12em] text-ink-muted">
            Mapa: ©{' '}
            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-ink/20 underline-offset-2 transition-colors hover:text-ink"
            >
              OpenStreetMap contributors
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
