import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Award, BookOpen, Globe } from 'lucide-react';
import { investigators, credLabels } from '../data/investigators';

const CRED_TONE: Record<string, string> = {
  referente: 'border-field/25 bg-field/[0.07] text-field',
  activo: 'border-signal/30 bg-signal-soft text-signal-dark',
  histórico: 'border-brass/40 bg-brass/10 text-[#745623]',
  controvertido: 'border-ink/25 bg-paper-deep text-ink-soft',
};

const pad = (n: number) => String(n + 1).padStart(2, '0');

export default function InvestigatorsPreview() {
  const preview = investigators.slice(0, 3);
  return (
    <section className="border-t border-ink/15" aria-labelledby="home-investigators-title">
      <div className="shell py-16 sm:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow-lg text-ink-soft">
              <span className="inline-block h-2 w-2 bg-field" aria-hidden="true" />
              Mentes detrás del fenómeno
            </p>
            <h2
              id="home-investigators-title"
              className="mt-4 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-normal leading-[1] tracking-[-0.03em] text-ink"
            >
              Investigadores destacados
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-soft">
              Quiénes documentaron el fenómeno, desde qué lugar lo pensaron y qué obra dejaron.
            </p>
          </div>
          <Link to="/investigadores" className="link-arrow hidden text-ink hover:text-signal-dark sm:inline-flex">
            Ver todos
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {preview.map((inv, index) => {
            const label = credLabels[inv.credibility] || inv.credibility;
            const initials = inv.name
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2);
            return (
              <Link
                key={inv.id}
                to={`/investigadores?highlight=${inv.id}`}
                className="group flex flex-col border border-ink/15 bg-paper-light p-5 transition duration-200 hover:-translate-y-0.5 hover:border-ink/40 motion-reduce:hover:translate-y-0 sm:p-6"
              >
                <div className="flex items-center justify-between gap-3 border-b border-ink/10 pb-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    Ficha {pad(index)}
                  </span>
                  <span className={`tag ${CRED_TONE[inv.credibility] ?? 'border-ink/20 text-ink-soft'}`}>
                    <Award className="h-3 w-3" aria-hidden="true" />
                    {label}
                  </span>
                </div>

                <div className="mt-5 flex items-start gap-4">
                  <span
                    className="flex h-14 w-14 shrink-0 items-center justify-center border border-ink/15 bg-paper-deep font-display text-xl leading-none text-field"
                    aria-hidden="true"
                  >
                    {initials}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[1.5rem] leading-[1.06] tracking-[-0.02em] text-ink transition-colors duration-200 group-hover:text-signal-dark">
                      {inv.name}
                    </h3>
                    <p className="mt-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                      <Globe className="h-3 w-3 shrink-0" aria-hidden="true" />
                      {inv.country}
                    </p>
                  </div>
                </div>

                <p className="mt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-field">
                  {inv.specialty}
                </p>
                <p className="mt-2.5 line-clamp-3 text-[14px] leading-[1.7] text-ink-soft">{inv.bio}</p>

                <div className="mb-5 mt-4 flex flex-wrap gap-1.5">
                  {inv.works.slice(0, 2).map((w) => (
                    <span
                      key={w}
                      className="inline-flex items-start gap-1.5 border border-ink/10 bg-paper px-2 py-1.5 font-mono text-[9.5px] leading-snug text-ink-soft"
                    >
                      <BookOpen className="mt-px h-3 w-3 shrink-0 text-ink-muted" aria-hidden="true" />
                      {w.split('(')[0].trim()}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-ink/10 pt-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft transition-colors group-hover:text-signal-dark">
                    Abrir ficha
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-ink-faint transition-colors group-hover:text-signal"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 sm:hidden">
          <Link to="/investigadores" className="link-arrow text-ink hover:text-signal-dark">
            Ver todos
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
