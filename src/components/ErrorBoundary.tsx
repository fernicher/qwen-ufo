import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}
interface State {
  error: Error | null;
}

/**
 * Red de seguridad para una ruta: si un componente lanza durante el render, la
 * web entera se quedaba en blanco. Aquí se muestra un aviso en el estilo del
 * sitio y se deja recargar. La `key` del boundary es la ruta, así que navegar
 * a otra página lo reinicia solo.
 */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Error de render:', error, info.componentStack);
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    return (
      <div role="alert" className="flex min-h-[70vh] items-center justify-center px-5 py-20">
        <div className="w-full max-w-xl border border-ink/15 bg-paper-light p-8 sm:p-12">
          <p className="eyebrow-lg text-signal">
            <span className="inline-block h-2 w-2 bg-signal" aria-hidden="true" />
            Archivo interrumpido
          </p>
          <h1 className="mt-5 font-display text-4xl leading-[1.02] tracking-[-0.03em] text-ink sm:text-5xl">
            Esta página no pudo cargarse.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            El fallo quedó registrado en la consola del navegador. Puedes reintentar la carga o volver a la portada
            del archivo.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => this.setState({ error: null })} className="btn btn-outline">
              Reintentar
            </button>
            <a href="/" className="btn btn-primary">
              Volver al inicio
            </a>
          </div>
        </div>
      </div>
    );
  }
}
