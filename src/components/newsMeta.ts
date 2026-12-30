import { MessageCircle, Newspaper, Cloud, Play } from 'lucide-react';
import type { NewsSource } from '../hooks/useNews';

/**
 * Metadatos de cada fuente. `color` se mantiene en la paleta del archivo
 * (bermellón y verdes profundos) para cualquier consumidor que lo use.
 */
export const sourceMeta: Record<NewsSource, { label: string; color: string; Icon: typeof Newspaper }> = {
  reddit: { label: 'Reddit', color: '#D9482B', Icon: MessageCircle },
  news: { label: 'Prensa', color: '#12342E', Icon: Newspaper },
  bluesky: { label: 'Bluesky', color: '#1C473F', Icon: Cloud },
  youtube: { label: 'YouTube', color: '#B3371E', Icon: Play },
};

/** Dominio de la fuente original, para dar contexto en la sala de prensa. */
export function sourceHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

export function timeAgo(iso: string): string {
  const secs = (Date.now() - new Date(iso).getTime()) / 1000;
  if (!isFinite(secs) || secs < 0) return '';
  if (secs < 60) return 'recién';
  if (secs < 3600) return `hace ${Math.floor(secs / 60)} min`;
  if (secs < 86400) return `hace ${Math.floor(secs / 3600)} h`;
  const days = Math.floor(secs / 86400);
  if (days < 30) return `hace ${days} d`;
  return new Date(iso).toLocaleDateString('es-AR', { day: 'numeric', month: 'short' });
}
