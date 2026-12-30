import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import Layout from './components/Layout';
import ErrorBoundary from './components/ErrorBoundary';
import Home from './pages/Home';

/**
 * La portada va en el paquete inicial porque es la puerta de entrada; el resto
 * se carga al navegar. Así quien sólo abre la portada no se descarga Leaflet ni
 * las once páginas enteras.
 */
const Noticias = lazy(() => import('./pages/Noticias'));
const Canales = lazy(() => import('./pages/Canales'));
const Catalogo = lazy(() => import('./pages/Catalogo'));
const Mapa = lazy(() => import('./pages/Mapa'));
const Expedientes = lazy(() => import('./pages/Expedientes'));
const ExpedienteDetail = lazy(() => import('./pages/ExpedienteDetail'));
const Biblioteca = lazy(() => import('./pages/Biblioteca'));
const Investigadores = lazy(() => import('./pages/Investigadores'));
const Timeline = lazy(() => import('./pages/Timeline'));
const Favoritos = lazy(() => import('./pages/Favoritos'));
const InvestigadorDetail = lazy(() => import('./pages/InvestigadorDetail'));
const EscalaHynek = lazy(() => import('./pages/EscalaHynek'));
const Reportar = lazy(() => import('./pages/Reportar'));
const Testimonios = lazy(() => import('./pages/Testimonios'));
const NotFound = lazy(() => import('./pages/NotFound'));

/** Marcador mientras llega el trozo de la página, en el estilo del sitio. */
function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-live="polite">
      <span className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
        <span
          className="h-4 w-4 animate-spin rounded-full border border-ink/20 border-t-signal"
          aria-hidden="true"
        />
        Cargando archivo…
      </span>
    </div>
  );
}

/**
 * El boundary lleva la ruta como `key`: si una página falla, el aviso se
 * reinicia al navegar a otra, en vez de quedarse pegado al layout.
 */
function Rutas() {
  const { pathname } = useLocation();
  return (
    <ErrorBoundary key={pathname}>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/noticias" element={<Noticias />} />
            <Route path="/catalogo" element={<Catalogo />} />
            <Route path="/mapa" element={<Mapa />} />
            <Route path="/expedientes" element={<Expedientes />} />
            <Route path="/expedientes/:id" element={<ExpedienteDetail />} />
            <Route path="/biblioteca" element={<Biblioteca />} />
            <Route path="/canales" element={<Canales />} />
            <Route path="/investigadores" element={<Investigadores />} />
            <Route path="/investigadores/:id" element={<InvestigadorDetail />} />
            <Route path="/escala-hynek" element={<EscalaHynek />} />
            <Route path="/reportar" element={<Reportar />} />
            {/* Sin testimonios publicados la página redirige sola a /reportar */}
            <Route path="/testimonios" element={<Testimonios />} />
            <Route path="/timeline" element={<Timeline />} />
            <Route path="/favoritos" element={<Favoritos />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Rutas />
    </BrowserRouter>
  );
}

export default App;
