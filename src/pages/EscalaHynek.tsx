import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import { ufoCases } from '../data/cases';
import type { HynekScale } from '../data/cases';
import { HYNEK_ORDER, hynekMeta } from '../data/hynek';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageHero from '../components/PageHero';
import { HYNEK_TONE } from '../data/caseVisuals';

export default function EscalaHynek() {
  useDocumentTitle('La escala de Hynek — Cómo se clasifican los encuentros');

  // Cada nivel se ilustra con los casos del propio archivo, no con ejemplos sueltos
  const casesByLevel = useMemo(() => {
    const map = {} as Record<HynekScale, typeof ufoCases>;
    HYNEK_ORDER.forEach((level) => {
      map[level] = ufoCases.filter((c) => c.hynek === level);
    });
    return map;
  }, []);

  const clasificados = ufoCases.filter((c) => c.hynek).length;
  const niveles = HYNEK_ORDER.map((level) => ({
    level,
    meta: hynekMeta[level],
    tone: HYNEK_TONE[level],
    examples: casesByLevel[level],
  }));
  const conCasos = niveles.filter((n) => n.examples.length > 0);

  return (
    <div className="min-h-screen bg-paper">
      <PageHero
        scene="hynek"
        accent="#12342E"
        badge="Cómo se clasifica"
        title={
          <>
            La escala de <em className="font-normal italic text-field">Hynek</em>
          </>
        }
        subtitle="El astrónomo J. Allen Hynek ordenó los encuentros según la distancia y el tipo de interacción. Es la clasificación que usa este archivo."
      />

      <section className="shell pb-16 pt-10 sm:pb-24 sm:pt-14" aria-label="Introducción a la escala">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="eyebrow">Nota preliminar</p>
            <p className="mt-5 max-w-[62ch] font-display text-[clamp(1.35rem,2.15vw,1.8rem)] font-normal leading-[1.42] tracking-[-0.012em] text-ink">
              Hynek fue consultor científico del Proyecto Blue Book de la Fuerza Aérea estadounidense y llegó al tema
              como escéptico. Su clasificación, publicada en 1972, separó por primera vez los avistamientos lejanos de
              los encuentros a corta distancia, y sirve para comparar casos sin entrar a discutir su origen. Los niveles
              cuarto y quinto se añadieron después, ya fuera de su propuesta original.
            </p>
            <p className="mt-6 max-w-[68ch] border-t border-ink/15 pt-5 text-[15px] leading-[1.8] text-ink-soft">
              {clasificados} de los {ufoCases.length} casos del archivo tienen nivel asignado. El resto son avistamientos
              a distancia, detecciones de radar o episodios cuya descripción no permite clasificarlos con rigor.
            </p>
          </div>

          <aside className="lg:col-span-5" aria-label="Composición del archivo por nivel">
            <div className="border border-ink/15 bg-paper-light p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-3">
                <p className="eyebrow">Composición del archivo</p>
                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink-faint">Niveles Hynek</span>
              </div>

              <p className="mt-5 font-display text-[clamp(3rem,5vw,3.8rem)] font-normal leading-[0.88] tracking-[-0.035em] text-ink tabular-nums">
                {clasificados}
                <span className="text-[0.42em] tracking-[-0.02em] text-ink-faint"> / {ufoCases.length}</span>
              </p>
              <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                casos del archivo tienen un nivel asignado en la escala.
              </p>

              <div
                className="mt-6 flex h-2.5 w-full overflow-hidden bg-paper-deep"
                role="img"
                aria-label={`Distribución de los ${clasificados} casos clasificados por nivel de Hynek`}
              >
                {conCasos.map((n) => (
                  <span
                    key={n.level}
                    className="h-full"
                    style={{ width: `${(n.examples.length / clasificados) * 100}%`, backgroundColor: n.tone }}
                  />
                ))}
              </div>

              <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-2.5">
                {niveles.map((n) => (
                  <li
                    key={n.level}
                    className="flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.06em] text-ink-muted"
                  >
                    <span className="inline-flex min-w-0 items-center gap-1.5">
                      <span
                        className="h-1.5 w-1.5 shrink-0"
                        style={{ backgroundColor: n.tone }}
                        aria-hidden="true"
                      />
                      <span className="truncate">{n.meta.label}</span>
                    </span>
                    <span className="shrink-0 tabular-nums text-ink-soft">{n.examples.length}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* Los seis niveles, como índice editorial */}
        <ol className="mt-14 border-t border-ink/15 sm:mt-16">
          {niveles.map(({ level, meta, tone, examples }, i) => (
            <li key={level} className="border-b border-ink/15">
              <div className="grid gap-6 py-8 sm:py-10 lg:grid-cols-[minmax(0,1fr)_190px] lg:gap-12">
                <div className="flex gap-5 sm:gap-7">
                  <div className="flex w-6 shrink-0 flex-col items-center pt-1" aria-hidden="true">
                    <span className="font-mono text-[9px] font-medium tracking-[0.06em] text-ink-muted tabular-nums">
                      0{i + 1}
                    </span>
                    <span className="mt-2 h-2.5 w-2.5 rounded-full" style={{ backgroundColor: tone }} />
                    {i < niveles.length - 1 && <span className="mt-2 w-px flex-1 bg-ink/15" />}
                  </div>

                  <div className="min-w-0">
                    <span className="tag" style={{ borderColor: `${tone}55`, color: tone }}>
                      {meta.label}
                    </span>
                    <h2 className="mt-3 font-display text-[clamp(1.7rem,3vw,2.5rem)] font-normal leading-[1.04] tracking-[-0.025em] text-ink">
                      {meta.name}
                    </h2>
                    <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.8] text-ink-soft">{meta.description}</p>

                    {examples.length > 0 ? (
                      <div className="mt-5">
                        <p className="field-label">Casos en el archivo</p>
                        <ul className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2.5">
                          {examples.map((c) => (
                            <li key={c.id}>
                              <Link
                                to={`/expedientes/${c.id}`}
                                className="inline-flex items-baseline gap-1.5 border-b border-ink/20 pb-0.5 text-[13.5px] leading-snug text-ink-soft transition-colors hover:border-signal hover:text-signal-dark"
                              >
                                <FileText
                                  className="h-3 w-3 shrink-0 self-center text-ink-faint"
                                  aria-hidden="true"
                                />
                                {c.title}
                                <span className="font-mono text-[9px] tracking-[0.06em] text-ink-faint tabular-nums">
                                  {c.date.split('-')[0]}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-faint">
                        Sin casos en el archivo
                      </p>
                    )}

                    {i === niveles.length - 1 && (
                      <p className="mt-5 max-w-[64ch] border-t border-ink/10 pt-4 text-[12px] leading-[1.7] text-ink-muted">
                        Este último nivel no forma parte de la escala de Hynek: es una categoría propia de este archivo
                        para agrupar las leyendas de ciudades intraterrenas, que se documentan como folclore y no como
                        avistamientos.
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start justify-between gap-4 pl-11 lg:flex-col lg:items-end lg:justify-start lg:pl-0 lg:text-right">
                  <div>
                    <p className="font-display text-[clamp(2.4rem,3.6vw,3.2rem)] font-normal leading-none tracking-[-0.03em] text-ink tabular-nums">
                      {String(examples.length).padStart(2, '0')}
                    </p>
                    <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink-muted">
                      {examples.length === 1 ? 'caso documentado' : 'casos documentados'}
                    </p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-field-deep text-paper" aria-label="Seguir explorando">
        <div className="blueprint-dark">
          <div className="shell py-12 sm:py-16">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="eyebrow-lg text-sand">
                  <span className="inline-block h-2 w-2 bg-signal" aria-hidden="true" />
                  Del nivel al expediente
                </p>
                <h2 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-normal leading-[1.05] tracking-[-0.03em] text-paper">
                  Cada nivel se ilustra con casos del propio archivo.
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to="/expedientes" className="btn btn-light">
                  Ver todos los expedientes
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/investigadores?highlight=hynek" className="btn btn-ghost-light">
                  Quién fue Hynek
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
