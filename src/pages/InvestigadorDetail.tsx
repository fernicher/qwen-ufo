import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Globe, BookOpen, Award, FileText, Users } from 'lucide-react';
import { getInvestigator, investigators, credLabels } from '../data/investigators';
import { casesByInvestigator } from '../data/expedientes';
import { useWikiPoster } from '../hooks/useWikiPoster';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

/** Clasificación editorial de credibilidad, traducida a la paleta del archivo. */
const CRED_TONE: Record<string, string> = {
  referente: 'border-field/25 bg-field/[0.07] text-field',
  activo: 'border-signal/30 bg-signal-soft text-signal-dark',
  histórico: 'border-brass/40 bg-brass/10 text-[#745623]',
  controvertido: 'border-ink/25 bg-paper-deep text-ink-soft',
};

const credTone = (credibility: string) => CRED_TONE[credibility] ?? 'border-ink/20 bg-paper text-ink-soft';

const pad = (n: number) => String(n + 1).padStart(2, '0');

export default function InvestigadorDetail() {
  const { id } = useParams<{ id: string }>();
  const inv = getInvestigator(id || '');
  useDocumentTitle(inv ? `${inv.name} — Investigadores` : 'Investigador no encontrado');
  const { poster } = useWikiPoster(inv?.wiki || '');

  if (!inv) {
    return (
      <div className="bg-paper">
        <div className="shell flex min-h-[60vh] flex-col items-start justify-center py-16 sm:py-24">
          <p className="eyebrow flex items-center gap-2">
            <Users className="h-3.5 w-3.5" aria-hidden="true" /> Ficha no encontrada
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.5rem,5vw,4rem)] font-normal leading-[0.98] tracking-[-0.035em] text-ink">
            Ese investigador no está en el archivo
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-[1.72] text-ink-soft">
            La dirección puede estar mal copiada o la ficha puede haber cambiado de sitio. El índice de investigadores
            sigue disponible.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/investigadores" className="btn btn-primary">
              <Users className="h-4 w-4" aria-hidden="true" />
              Ver todos los investigadores
            </Link>
            <Link to="/" className="btn btn-outline">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const cases = casesByInvestigator(inv.id);
  const position = investigators.findIndex((i) => i.id === inv.id);
  const total = investigators.length;
  const prev = investigators[(position - 1 + total) % total];
  const next = investigators[(position + 1) % total];
  const label = credLabels[inv.credibility] || inv.credibility;
  const initials = inv.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2);

  return (
    <div className="bg-paper pb-20 sm:pb-28">
      <div className="shell pt-8 sm:pt-10">
        <nav aria-label="Migas de pan" className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
          <Link
            to="/investigadores"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Investigadores
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink-soft">Ficha {pad(position)}</span>
        </nav>
      </div>

      <article className="shell mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <header className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className={`tag ${credTone(inv.credibility)}`}>
              <Award className="h-3 w-3" aria-hidden="true" />
              {label}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              Ficha {pad(position)} / {pad(total - 1)}
            </span>
          </div>

          <h1 className="mt-6 font-display text-[clamp(2.75rem,5.6vw,4.75rem)] font-normal leading-[0.95] tracking-[-0.04em] text-ink">
            {inv.name}
          </h1>

          <p className="mt-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            {inv.country}
          </p>

          <p className="mt-7 max-w-2xl border-t border-ink/15 pt-6 font-display text-[clamp(1.35rem,2.2vw,1.75rem)] leading-[1.25] tracking-[-0.015em] text-ink-soft">
            {inv.specialty}
          </p>

          <div className="prose-archive mt-6 max-w-[68ch] text-[16px] sm:text-[17px]">
            <p>{inv.bio}</p>
          </div>
        </header>

        <aside className="lg:col-span-4" aria-label="Ficha técnica del investigador">
          <div className="surface-dark overflow-hidden">
            <div className="blueprint-dark">
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-paper/60">
                  <span>Archivo Aurora</span>
                  <span>Ficha {pad(position)}</span>
                </div>

                <div className="mt-5 flex aspect-[4/5] w-full items-center justify-center overflow-hidden border border-paper/15 bg-field-deep">
                  {poster ? (
                    <img src={poster} alt={`Retrato de ${inv.name}`} className="h-full w-full object-cover" />
                  ) : (
                    <span className="font-display text-[5.5rem] leading-none text-sand" aria-hidden="true">
                      {initials}
                    </span>
                  )}
                </div>

                <dl className="mt-5 divide-y divide-paper/10 border-y border-paper/15 text-[13px]">
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-paper/55">País</dt>
                    <dd className="text-right text-paper/90">{inv.country}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-paper/55">Especialidad</dt>
                    <dd className="text-right text-paper/90">{inv.specialty}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-paper/55">Clasificación</dt>
                    <dd className="text-right text-paper/90">{label}</dd>
                  </div>
                </dl>

                <p className="mt-4 text-[11px] leading-relaxed text-paper/55">
                  Registro de referencia del archivo. La clasificación es editorial y orientativa.
                </p>
              </div>
            </div>
          </div>
        </aside>
      </article>

      <section className="shell mt-14 sm:mt-20" aria-label="Obras y casos del investigador">
        <div className="grid gap-10 border-t border-ink/15 pt-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[10px] text-ink-faint">01</span>
              <h2 className="font-display text-[clamp(1.6rem,2.4vw,2.15rem)] font-normal leading-none tracking-[-0.025em] text-ink">
                Obras
              </h2>
            </div>
            <p className="mt-3 pl-7 text-sm text-ink-muted">Trabajos de referencia de {inv.name}.</p>

            <ul className="mt-6 border-t border-ink/10">
              {inv.works.map((w, i) => (
                <li key={w} className="flex items-baseline gap-4 border-b border-ink/10 py-4">
                  <span className="font-mono text-[10px] tabular-nums text-ink-faint">{pad(i)}</span>
                  <span className="flex items-start gap-2.5 text-[15px] leading-[1.55] text-ink">
                    <BookOpen className="mt-1 h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                    {w}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[10px] text-ink-faint">02</span>
              <h2 className="font-display text-[clamp(1.6rem,2.4vw,2.15rem)] font-normal leading-none tracking-[-0.025em] text-ink">
                Casos en el archivo
              </h2>
            </div>
            <p className="mt-3 pl-7 text-sm text-ink-muted">Expedientes que referencian esta ficha.</p>

            {cases.length === 0 ? (
              <div className="mt-6 flex items-start gap-3 border border-ink/15 bg-paper-light p-5">
                <FileText className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                <p className="font-display text-[1.25rem] leading-snug tracking-[-0.01em] text-ink">
                  Todavía no hay expedientes que lo referencien.
                </p>
              </div>
            ) : (
              <ul className="mt-6 border-t border-ink/10">
                {cases.map((c, i) => (
                  <li key={c.id} className="border-b border-ink/10">
                    <Link
                      to={`/expedientes/${c.id}`}
                      className="group flex items-center gap-4 py-4 transition-colors"
                    >
                      <span className="font-mono text-[10px] tabular-nums text-ink-faint">{pad(i)}</span>
                      <span className="flex-1 text-[15px] leading-snug text-ink transition-colors group-hover:text-signal-dark">
                        {c.title}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-ink-faint transition-colors group-hover:text-signal"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {total > 1 && (
        <nav aria-label="Otras fichas de investigadores" className="shell mt-14 sm:mt-20">
          <div className="grid border-y border-ink/15 sm:grid-cols-2">
            <Link
              to={`/investigadores/${prev.id}`}
              className="group flex flex-col gap-2.5 py-6 sm:border-r sm:border-ink/15 sm:pr-8"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                <ArrowLeft
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
                Ficha anterior
              </span>
              <span className="font-display text-[1.6rem] leading-none tracking-[-0.02em] text-ink transition-colors group-hover:text-signal-dark">
                {prev.name}
              </span>
            </Link>
            <Link
              to={`/investigadores/${next.id}`}
              className="group flex flex-col gap-2.5 border-t border-ink/15 py-6 sm:items-end sm:border-t-0 sm:pl-8 sm:text-right"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                Ficha siguiente
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </span>
              <span className="font-display text-[1.6rem] leading-none tracking-[-0.02em] text-ink transition-colors group-hover:text-signal-dark">
                {next.name}
              </span>
            </Link>
          </div>
          <div className="pt-6">
            <Link to="/investigadores" className="link-arrow text-ink hover:text-signal-dark">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Volver a todas las fichas
            </Link>
          </div>
        </nav>
      )}
    </div>
  );
}
