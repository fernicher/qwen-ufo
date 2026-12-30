import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const principles = [
  {
    index: '01',
    title: 'Evidencia, no popularidad.',
    body: 'Cada expediente distingue su respaldo documental A, B o C. La clasificación no se decide por votos ni por fama: se lee en las fuentes disponibles.',
  },
  {
    index: '02',
    title: 'Cultura con contexto.',
    body: 'El cine, los libros y los canales conviven con los casos sin confundirse con prueba documental. El imaginario también es parte de la historia.',
  },
  {
    index: '03',
    title: 'Los límites, a la vista.',
    body: 'Los testimonios sin verificar se publican aparte y nunca se presentan como expedientes. Un archivo creíble también dice lo que no puede afirmar.',
  },
];

export default function MethodPrinciples() {
  return (
    <section className="border-b border-ink/15 bg-paper-light py-16 sm:py-24" aria-labelledby="metodo-archivo">
      <div className="shell grid gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow-lg text-ink-soft">
            <span className="inline-block h-2 w-2 bg-signal" aria-hidden="true" />
            Método de lectura
          </p>
          <h2
            id="metodo-archivo"
            className="mt-5 max-w-[430px] font-display text-[clamp(2.35rem,3.8vw,3.45rem)] font-normal leading-[0.98] tracking-[-0.035em] text-ink"
          >
            Tres reglas para leer{' '}
            <br />
            <em>el archivo.</em>
          </h2>
          <p className="mt-5 max-w-[360px] text-sm leading-relaxed text-ink-soft">
            Lo que distingue a un archivo no es lo espectacular de sus casos, sino lo claro que vuelve sus
            límites. Estas son las reglas con las que ordenamos todo lo demás.
          </p>
          <Link to="/escala-hynek" className="link-arrow mt-6 text-ink hover:text-signal">
            Consultar la escala de Hynek
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ol className="border-t border-ink/20">
          {principles.map((principle) => (
            <li
              key={principle.index}
              className="grid grid-cols-[38px_minmax(0,1fr)] gap-3 border-b border-ink/15 py-6 sm:grid-cols-[56px_minmax(0,1fr)] sm:gap-5 sm:py-8"
            >
              <span className="font-mono text-[10px] tracking-[0.08em] text-ink-faint">{principle.index}</span>
              <div>
                <h3 className="font-display text-[clamp(1.45rem,2.2vw,1.9rem)] font-normal leading-[1.1] tracking-[-0.02em] text-ink">
                  {principle.title}
                </h3>
                <p className="mt-2.5 max-w-[560px] text-sm leading-[1.75] text-ink-soft">{principle.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
