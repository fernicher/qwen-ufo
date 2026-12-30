import type { CaseType } from './cases';

export interface CaseTypeInfo {
  label: string;
  /** Etiqueta más descriptiva para el detalle del expediente. */
  longLabel: string;
}

/**
 * Nombres legibles por tipo de caso. Los tonos visuales viven en
 * `caseVisuals.ts` (`CASE_TONE`), junto a la iconografía que los acompaña.
 */
export const caseTypeMeta: Record<CaseType, CaseTypeInfo> = {
  avistamiento: { label: 'Avistamiento', longLabel: 'Avistamiento' },
  aterrizaje: { label: 'Aterrizaje', longLabel: 'Aterrizaje' },
  contacto: { label: 'Contacto', longLabel: 'Contacto' },
  radar: { label: 'Radar', longLabel: 'Detección por radar' },
  fotografico: { label: 'Fotográfico', longLabel: 'Registro fotográfico' },
};
