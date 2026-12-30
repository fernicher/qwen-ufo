import type { CaseType } from '../data/cases';

interface CaseTypeIconProps {
  type: CaseType;
  color: string;
  size?: number;
  className?: string;
}

/**
 * Marcas de archivo por tipo de caso: dibujos técnicos originales, sin
 * ilustraciones de naves ni criaturas. Cada tipo tiene una geometría propia
 * (observación, descenso, encuentro, radar, registro fotográfico) para que se
 * reconozca de un vistazo incluso sin color.
 */
export default function CaseTypeIcon({ type, color, size = 64, className = '' }: CaseTypeIconProps) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 64 64',
    className,
    xmlns: 'http://www.w3.org/2000/svg',
    'aria-hidden': true,
    focusable: false,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  switch (type) {
    case 'avistamiento':
      // Objeto en el cielo y un punto de observación en tierra con sus visuales.
      return (
        <svg {...common}>
          <circle cx="32" cy="19" r="5" fill={color} />
          <circle cx="32" cy="19" r="11" fill="none" stroke={color} strokeWidth="1.2" opacity="0.4" />
          <path d="M32 31v10" stroke={color} strokeWidth="1.2" opacity="0.5" />
          <path d="M11 54h42" stroke={color} strokeWidth="1.2" opacity="0.4" />
          <path d="M25 43 12 54M39 43l13 11" fill="none" stroke={color} strokeWidth="1.4" opacity="0.75" />
          <circle cx="32" cy="43" r="2.2" fill={color} />
        </svg>
      );
    case 'aterrizaje':
      // Descenso y huella elíptica en el suelo.
      return (
        <svg {...common}>
          <path d="M19 13h26L32 32Z" fill={color} fillOpacity="0.12" stroke={color} strokeWidth="1.5" />
          <path d="M32 32v8" fill="none" stroke={color} strokeWidth="1.2" strokeDasharray="2 3" opacity="0.6" />
          <ellipse cx="32" cy="48" rx="19" ry="5" fill="none" stroke={color} strokeWidth="1.5" opacity="0.9" />
          <ellipse cx="32" cy="48" rx="9" ry="2.2" fill="none" stroke={color} strokeWidth="1.2" opacity="0.55" />
          <path d="M9 56h46" fill="none" stroke={color} strokeWidth="1.2" opacity="0.4" />
        </svg>
      );
    case 'contacto':
      // Dos círculos que se encuentran y comparten un punto.
      return (
        <svg {...common}>
          <circle cx="23" cy="32" r="12" fill="none" stroke={color} strokeWidth="1.5" />
          <circle cx="41" cy="32" r="12" fill="none" stroke={color} strokeWidth="1.5" opacity="0.55" />
          <path d="M23 32h18" fill="none" stroke={color} strokeWidth="1.2" opacity="0.6" />
          <circle cx="32" cy="32" r="2.4" fill={color} />
          <path d="M32 14v8M32 42v8" fill="none" stroke={color} strokeWidth="1.2" opacity="0.45" />
        </svg>
      );
    case 'radar':
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="22" fill="none" stroke={color} strokeWidth="1.2" opacity="0.35" />
          <circle cx="32" cy="32" r="14" fill="none" stroke={color} strokeWidth="1.2" opacity="0.5" />
          <circle cx="32" cy="32" r="6" fill="none" stroke={color} strokeWidth="1.2" opacity="0.7" />
          <path d="M32 32 32 10a22 22 0 0 1 18 9Z" fill={color} fillOpacity="0.16" />
          <path d="M32 32V10" fill="none" stroke={color} strokeWidth="1.2" />
          <circle cx="42" cy="20" r="2.2" fill={color} />
          <path d="M8 32h6M50 32h6M32 8v4M32 54v-4" fill="none" stroke={color} strokeWidth="1.2" opacity="0.3" />
        </svg>
      );
    case 'fotografico':
      return (
        <svg {...common}>
          <rect x="10" y="18" width="44" height="32" fill="none" stroke={color} strokeWidth="1.5" />
          <path d="M24 18v-5h16v5" fill="none" stroke={color} strokeWidth="1.5" />
          <circle cx="32" cy="34" r="9" fill="none" stroke={color} strokeWidth="1.5" />
          <circle cx="32" cy="34" r="4" fill={color} fillOpacity="0.5" />
          <path d="M46 25h2" fill="none" stroke={color} strokeWidth="1.5" opacity="0.6" />
        </svg>
      );
    default:
      return null;
  }
}
