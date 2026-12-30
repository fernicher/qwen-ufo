import { Film, Tv, Radio } from 'lucide-react';
import type { CatalogType } from './catalog';

export interface CatalogTypeInfo {
  label: string;
  icon: typeof Film;
}

/**
 * Etiqueta e icono por tipo de título. Vive aparte del componente porque lo
 * usan tanto las tarjetas del catálogo como la referencia cruzada del
 * expediente, y así las dos muestran lo mismo.
 */
export const catalogTypeMeta: Record<CatalogType, CatalogTypeInfo> = {
  pelicula: { label: 'Película', icon: Film },
  serie: { label: 'Serie', icon: Tv },
  documental: { label: 'Documental', icon: Radio },
};
