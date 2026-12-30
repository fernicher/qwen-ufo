import { Link } from 'react-router-dom';
import { Compass, Home, Search } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

/**
 * Cualquier URL que no exista caía en una página en blanco. Además de dejar
 * colgado al visitante, los buscadores lo registran como "soft 404".
 */
export default function NotFound() {
  useDocumentTitle('Señal perdida — Página no encontrada');

  return (
    <div className="bg-paper">
      <div className="shell grid gap-12 py-16 sm:py-24 lg:min-h-[68vh] lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-7">
          <p className="eyebrow-lg text-ink-soft">
            <span className="inline-block h-2 w-2 bg-signal" aria-hidden="true" />
            Error 404 · Fuera de registro
          </p>
          <h1 className="mt-6 font-display text-[clamp(3rem,6.4vw,5.5rem)] font-normal leading-[0.94] tracking-[-0.04em] text-ink">
            Señal{' '}
            <br />
            <em className="italic text-ink-soft">perdida</em>
          </h1>
          <p className="mt-6 max-w-lg text-[15px] leading-[1.75] text-ink-soft sm:text-[16px]">
            Esta dirección no corresponde a ningún expediente del archivo. Puede que el enlace esté mal copiado o que
            la página haya cambiado de sitio.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link to="/" className="btn btn-primary">
              <Home className="h-4 w-4" aria-hidden="true" />
              Volver al inicio
            </Link>
            <Link to="/expedientes" className="btn btn-outline">
              <Compass className="h-4 w-4" aria-hidden="true" />
              Ver expedientes
            </Link>
          </div>

          <p className="mt-8 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
            <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            También puedes buscar desde la lupa del menú.
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="relative overflow-hidden border border-ink/15 bg-paper-light">
            <div className="grid-lines">
              <div className="relative flex aspect-square flex-col justify-between p-5 sm:p-6">
                <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-ink-muted">
                  <span>Archivo Aurora</span>
                  <span>UAP · ES</span>
                </div>

                <svg viewBox="0 0 320 280" className="mx-auto w-full max-w-[300px]" aria-hidden="true">
                  <circle cx="160" cy="140" r="112" fill="none" stroke="#151815" strokeOpacity="0.14" />
                  <circle
                    cx="160"
                    cy="140"
                    r="84"
                    fill="none"
                    stroke="#151815"
                    strokeOpacity="0.2"
                    strokeDasharray="2 7"
                  />
                  <circle cx="160" cy="140" r="46" fill="none" stroke="#12342E" strokeOpacity="0.5" />
                  <path d="M160 14V266M30 140H290" stroke="#151815" strokeOpacity="0.1" />
                  <path d="M160 140 L160 56" stroke="#D9482B" strokeWidth="1.5" />
                  <circle cx="160" cy="140" r="4" fill="#D9482B" />
                  <circle cx="222" cy="98" r="3" fill="#12342E" />
                  <circle cx="96" cy="188" r="3" fill="#12342E" />
                  <text
                    x="160"
                    y="166"
                    textAnchor="middle"
                    fontFamily="Newsreader, Georgia, serif"
                    fontSize="80"
                    letterSpacing="-3"
                    fill="#151815"
                  >
                    404
                  </text>
                </svg>

                <div className="flex items-center justify-between gap-4 border-t border-ink/15 pt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-ink-muted">
                  <span>Sin coincidencia</span>
                  <span>0 resultados</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
