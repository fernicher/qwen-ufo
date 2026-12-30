import { useEffect, useRef, useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu, Plus, X } from 'lucide-react';
import GlobalSearch from './GlobalSearch';
import FeedbackBox from './FeedbackBox';
import { BrandLockup, BrandMark } from './Brand';
import { hayTestimonios } from '../data/testimonios';

interface NavItem {
  to: string;
  label: string;
}

const primaryNavItems: NavItem[] = [
  { to: '/', label: 'Inicio' },
  { to: '/noticias', label: 'Noticias' },
  { to: '/expedientes', label: 'Expedientes' },
  { to: '/mapa', label: 'Mapa' },
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/biblioteca', label: 'Biblioteca' },
  { to: '/canales', label: 'Canales' },
];

const moreNavItems: NavItem[] = [
  { to: '/investigadores', label: 'Investigadores' },
  { to: '/timeline', label: 'Línea de tiempo' },
  { to: '/escala-hynek', label: 'Escala de Hynek' },
  { to: '/favoritos', label: 'Favoritos' },
  { to: '/reportar', label: 'Cómo reportar' },
  // Sólo aparece cuando hay algún relato publicado, para no enlazar a una página vacía
  ...(hayTestimonios ? [{ to: '/testimonios', label: 'Testimonios' }] : []),
];

const allNavItems = [...primaryNavItems, ...moreNavItems];

const footerGroups = [
  {
    title: 'Archivo',
    links: [
      { to: '/expedientes', label: 'Expedientes' },
      { to: '/mapa', label: 'Mapa de casos' },
      { to: '/timeline', label: 'Línea de tiempo' },
      { to: '/escala-hynek', label: 'Escala de Hynek' },
    ],
  },
  {
    title: 'Cultura',
    links: [
      { to: '/catalogo', label: 'Catálogo audiovisual' },
      { to: '/biblioteca', label: 'Biblioteca' },
      { to: '/canales', label: 'Canales' },
      { to: '/noticias', label: 'Noticias' },
    ],
  },
  {
    title: 'Comunidad',
    links: [
      { to: '/investigadores', label: 'Investigadores' },
      { to: '/reportar', label: 'Cómo reportar' },
      ...(hayTestimonios ? [{ to: '/testimonios', label: 'Testimonios' }] : []),
      { to: '/favoritos', label: 'Favoritos' },
    ],
  },
];

function isActivePath(pathname: string, to: string) {
  if (to === '/') return pathname === '/';
  return pathname === to || pathname.startsWith(`${to}/`);
}

export default function Layout() {
  const location = useLocation();
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);
  const mobileDialogRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const isMoreActive = moreNavItems.some((item) => isActivePath(location.pathname, item.to));
  const year = new Date().getFullYear();

  /**
   * Al cambiar de ruta, foco en el contenido y scroll al inicio. Si la URL trae
   * un ancla (por ejemplo /reportar#contar), espera a que la página diferida
   * monte el destino antes de desplazarse hasta él.
   */
  useEffect(() => {
    mainRef.current?.focus({ preventScroll: true });
    setMobileOpen(false);
    setMoreOpen(false);

    if (!location.hash) {
      window.scrollTo(0, 0);
      return;
    }

    const targetId = decodeURIComponent(location.hash.slice(1));
    let attempts = 0;
    let timer: number | undefined;

    const scrollToTarget = () => {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ block: 'start' });
        return;
      }
      attempts += 1;
      if (attempts < 25) timer = window.setTimeout(scrollToTarget, 80);
    };

    scrollToTarget();
    return () => {
      if (timer) window.clearTimeout(timer);
    };
  }, [location.pathname, location.hash]);

  /** El desplegable se cierra con Escape y al hacer clic fuera. */
  useEffect(() => {
    if (!moreOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMoreOpen(false);
    };
    const onPointerDown = (event: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) setMoreOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [moreOpen]);

  /** Menú móvil: bloquea el scroll de fondo, cierra con Escape y lleva el foco al botón de cierre. */
  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const menuButton = menuButtonRef.current;
    const focusTimer = window.setTimeout(() => mobileCloseRef.current?.focus(), 60);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;
      const dialog = mobileDialogRef.current;
      if (!dialog) return;
      const focusables = Array.from(
        dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((element) => element.offsetParent !== null);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      menuButton?.focus({ preventScroll: true });
    };
  }, [mobileOpen]);

  /** Si la ventana crece hasta el layout de escritorio, el panel móvil deja de existir. */
  useEffect(() => {
    const media = window.matchMedia('(min-width: 1280px)');
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return (
    <div className="relative min-h-screen bg-paper text-ink">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[3000] focus:rounded-[2px] focus:bg-ink focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-paper"
      >
        Saltar al contenido
      </a>

      <div className="paper-grain" aria-hidden="true" />

      <div className="relative z-10 bg-field-deep text-paper">
        <div className="shell hidden h-9 items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.16em] text-paper/70 sm:flex">
          <p>Archivo público del fenómeno aéreo no identificado</p>
          <p className="flex items-center gap-4">
            <span>Edición {year}</span>
            <span className="h-3 w-px bg-paper/25" aria-hidden="true" />
            <span className="hidden md:inline">Fuentes y contexto en cada ficha</span>
          </p>
        </div>
      </div>

      <nav
        className="sticky top-0 z-50 border-b border-ink/15 bg-paper/95 backdrop-blur-md"
        aria-label="Navegación principal"
      >
        <div className="shell flex h-[76px] items-center justify-between gap-6">
          <Link
            to="/"
            aria-label="Archivo Aurora, ir al inicio"
            className="shrink-0"
            onClick={() => setMobileOpen(false)}
          >
            <BrandLockup />
          </Link>

          <div className="hidden items-center gap-6 xl:flex">
            {primaryNavItems.map((item) => {
              const isActive = isActivePath(location.pathname, item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-[12.5px] font-medium tracking-[0.01em] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:bg-signal after:content-[''] after:transition-all ${
                    isActive
                      ? 'text-ink after:w-full'
                      : 'text-ink-soft after:w-0 hover:text-ink hover:after:w-full'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div ref={moreRef} className="relative">
              <button
                type="button"
                onClick={() => setMoreOpen((value) => !value)}
                aria-expanded={moreOpen}
                aria-haspopup="true"
                aria-controls="menu-mas"
                className={`relative flex items-center gap-1 py-2 text-[12.5px] font-medium tracking-[0.01em] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:bg-signal after:content-[''] after:transition-all ${
                  isMoreActive || moreOpen
                    ? 'text-ink after:w-full'
                    : 'text-ink-soft after:w-0 hover:text-ink hover:after:w-full'
                }`}
              >
                Más
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              {moreOpen && (
                <div id="menu-mas" className="absolute right-0 top-full w-64 pt-4">
                  <div className="border border-ink/15 bg-paper-light p-2 shadow-[0_18px_50px_rgba(10,36,32,0.12)]">
                    {moreNavItems.map((item, index) => {
                      const isActive = isActivePath(location.pathname, item.to);
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          aria-current={isActive ? 'page' : undefined}
                          className={`flex items-center justify-between px-3 py-2.5 text-[13px] transition-colors ${
                            isActive ? 'bg-paper-deep text-ink' : 'text-ink-soft hover:bg-paper-deep hover:text-ink'
                          }`}
                        >
                          <span>{item.label}</span>
                          <span className="font-mono text-[9px] text-ink-faint">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <GlobalSearch />
            <Link
              to="/reportar"
              className="btn btn-signal btn-sm hidden sm:inline-flex"
              onClick={() => setMobileOpen(false)}
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Reportar
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center border border-ink/20 text-ink transition-colors hover:border-ink xl:hidden"
              aria-label="Abrir menú"
              aria-expanded={mobileOpen}
              aria-controls="menu-movil"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div
          ref={mobileDialogRef}
          id="menu-movil"
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
          className="overlay-fade fixed inset-0 z-[100] flex flex-col bg-paper xl:hidden"
        >
          <div className="shell flex h-[76px] shrink-0 items-center justify-between border-b border-ink/15">
            <BrandLockup />
            <button
              ref={mobileCloseRef}
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center border border-ink/20 text-ink transition-colors hover:border-ink"
              aria-label="Cerrar menú"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 pb-10 pt-6 sm:px-8">
            <p className="eyebrow">Navegación</p>
            <nav aria-label="Secciones del archivo" className="mt-4 border-t border-ink/15">
              {allNavItems.map((item, index) => {
                const isActive = isActivePath(location.pathname, item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? 'page' : undefined}
                    className="group flex items-baseline justify-between gap-4 border-b border-ink/10 py-4"
                  >
                    <span
                      className={`font-display text-[2rem] leading-none tracking-[-0.03em] transition-colors sm:text-[2.4rem] ${
                        isActive ? 'text-signal' : 'text-ink group-hover:text-signal'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-ink-faint">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-8 flex flex-col gap-3">
              <Link to="/reportar" onClick={() => setMobileOpen(false)} className="btn btn-signal w-full">
                Reportar un avistamiento
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="text-xs leading-relaxed text-ink-muted">
                Un archivo abierto, con fuentes, contexto y preguntas.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-between border-t border-ink/15 px-5 py-4 font-mono text-[9px] uppercase tracking-[0.16em] text-ink-muted sm:px-8">
            <span>Archivo Aurora</span>
            <span>UAP · ES</span>
          </div>
        </div>
      )}

      <main
        id="contenido"
        ref={mainRef}
        tabIndex={-1}
        className="relative z-10 focus:outline-none"
      >
        <div key={location.pathname} className="page-enter">
          <Outlet />
        </div>
      </main>

      <footer className="relative z-10 mt-0 overflow-hidden bg-field-deep text-paper">
        <div className="blueprint-dark">
          <div className="shell pb-8 pt-16 sm:pt-24">
            <div className="grid gap-12 border-b border-paper/15 pb-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
              <div>
                <p className="eyebrow-lg text-sand">
                  <span className="inline-block h-2 w-2 bg-signal" aria-hidden="true" />
                  Archivo abierto · UAP
                </p>
                <h2 className="mt-5 font-display text-[clamp(2.7rem,5.4vw,4.9rem)] font-normal leading-[0.96] tracking-[-0.035em]">
                  Mirar el cielo{' '}
                  <br />
                  <em className="text-sand">con método.</em>
                </h2>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-paper/70">
                  Expedientes, documentos y cultura del fenómeno aéreo no identificado.
                  Un archivo independiente para leer con calma y contrastar.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link to="/reportar" className="btn btn-light">
                    Reportar un avistamiento
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link to="/expedientes" className="btn btn-ghost-light">
                    Explorar expedientes
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
                {footerGroups.map((group) => (
                  <div key={group.title}>
                    <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-paper/65">
                      {group.title}
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {group.links.map((link) => (
                        <li key={link.to}>
                          <Link
                            to={link.to}
                            className="text-[13px] leading-snug text-paper/80 transition-colors hover:text-paper"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-8 pt-8 lg:flex-row lg:items-end lg:justify-between">
              <Link to="/" aria-label="Archivo Aurora, ir al inicio" className="w-fit">
                <BrandLockup tone="paper" />
              </Link>
              <FeedbackBox />
            </div>

            <div className="mt-10 flex flex-col gap-2 border-t border-paper/10 pt-5 font-mono text-[9px] uppercase tracking-[0.16em] text-paper/60 sm:flex-row sm:items-center sm:justify-between">
              <p>© {year} Archivo Aurora · Proyecto editorial independiente</p>
              <p className="flex items-center gap-2">
                <BrandMark tone="paper" className="h-3.5 w-3.5" />
                Leer, contrastar, preguntar
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
