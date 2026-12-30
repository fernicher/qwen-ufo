import type { CaseType, Credibility, HynekScale } from './cases';

/**
 * Paleta editorial del archivo, compartida por expedientes, mapa y escala Hynek:
 * tinta, verde profundo, bermellón y latón. El color identifica cada tipo o
 * nivel sin convertirse en neón y se acompaña siempre de texto o forma.
 */
export const CASE_TONE: Record<CaseType, string> = {
  avistamiento: '#12342E',
  aterrizaje: '#B3371E',
  contacto: '#745623',
  radar: '#151815',
  fotografico: '#3A443D',
};

export const HYNEK_TONE: Record<HynekScale, string> = {
  CE1: '#3A443D',
  CE2: '#12342E',
  CE3: '#745623',
  CE4: '#8C2C17',
  CE5: '#B3371E',
  intraterrena: '#5B665E',
};

export const CRED_TONE: Record<Credibility, string> = {
  A: '#745623',
  B: '#12342E',
  C: '#3A443D',
};

/** Cómo se nombra cada nivel de evidencia en fichas y popups. */
export const CRED_LABEL: Record<Credibility, string> = {
  A: 'Alta',
  B: 'Media',
  C: 'Testimonial',
};
