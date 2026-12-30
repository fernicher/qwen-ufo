interface BrandProps {
  tone?: 'ink' | 'paper';
  className?: string;
}

/** Marca gráfica: un horizonte y una órbita, sin naves ni alienígenas. */
export function BrandMark({ tone = 'ink', className = 'h-9 w-9' }: BrandProps) {
  const background = tone === 'ink' ? '#151815' : '#FAFAF8';
  const foreground = tone === 'ink' ? '#FAFAF8' : '#151815';

  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" fill={background} />
      <path d="M7 27.5H33" stroke={foreground} strokeWidth="1.2" />
      <path d="M10 27.5A10 10 0 0 1 30 27.5" fill="none" stroke={foreground} strokeWidth="1.2" />
      <path d="M15 33H25" stroke={foreground} strokeOpacity="0.45" strokeWidth="1" />
      <circle cx="30.5" cy="10.5" r="2" fill="#D9482B" />
    </svg>
  );
}

export function BrandLockup({ tone = 'ink', className = '' }: BrandProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <BrandMark tone={tone} className="h-9 w-9 shrink-0" />
      <span className="flex flex-col gap-[3px]">
        <span
          className={`font-display text-[1.6rem] leading-[0.8] tracking-[-0.035em] ${
            tone === 'ink' ? 'text-ink' : 'text-paper'
          }`}
        >
          Aurora
        </span>
        <span
          className={`font-mono text-[8px] uppercase leading-none tracking-[0.22em] ${
            tone === 'ink' ? 'text-ink-muted' : 'text-paper/60'
          }`}
        >
          Archivo UAP
        </span>
      </span>
    </span>
  );
}
