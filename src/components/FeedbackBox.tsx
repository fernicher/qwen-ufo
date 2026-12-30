import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Check, Loader2, MessageSquarePlus, Send, X } from 'lucide-react';

/**
 * Buzón de sugerencias. Lo que se envía llega al mantenedor del archivo y no se
 * publica en el sitio: no hay moderación pública que hacer ni spam a la vista.
 *
 * Se muestra plegado en una sola línea y sólo ocupa sitio cuando alguien lo abre.
 * Si la función serverless no está configurada, el bloque entero desaparece.
 */

type Estado = 'idle' | 'enviando' | 'enviado' | 'error';

export default function FeedbackBox() {
  const location = useLocation();
  const [abierto, setAbierto] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [email, setEmail] = useState('');
  const [web, setWeb] = useState(''); // campo trampa para bots
  const [estado, setEstado] = useState<Estado>('idle');
  const [error, setError] = useState('');
  const [oculto, setOculto] = useState(false);

  if (oculto) return null;

  async function enviar(event: React.FormEvent) {
    event.preventDefault();
    if (mensaje.trim().length < 4) return;
    setEstado('enviando');
    setError('');
    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mensaje, email, web, pagina: location.pathname }),
      });
      const payload = await response.json().catch(() => ({}));

      // Sin Upstash configurado no hay dónde guardar: se retira el bloque
      if (payload.configured === false) {
        setOculto(true);
        return;
      }
      if (!response.ok || payload.error) {
        setEstado('error');
        setError(payload.error || 'No se pudo enviar. Inténtalo más tarde.');
        return;
      }
      setEstado('enviado');
      setMensaje('');
      setEmail('');
    } catch {
      setEstado('error');
      setError('No se pudo enviar. Revisa tu conexión.');
    }
  }

  if (!abierto) {
    return (
      <button
        type="button"
        onClick={() => setAbierto(true)}
        aria-expanded={abierto}
        aria-controls="buzon-sugerencias"
        className="inline-flex w-fit items-center gap-2 border-b border-paper/30 pb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-paper/70 transition-colors hover:border-paper hover:text-paper"
      >
        <MessageSquarePlus className="h-3.5 w-3.5" aria-hidden="true" />
        ¿Qué mejorarías del archivo?
      </button>
    );
  }

  return (
    <div id="buzon-sugerencias" className="w-full max-w-lg text-left lg:w-[420px]">
      <div className="border border-paper/20 bg-paper/[0.04] p-5">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-xl leading-tight text-paper">Cuéntanos qué te parece</h2>
            <p className="mt-1 text-xs leading-relaxed text-paper/55">
              Qué te gustó, qué no, qué caso falta. Llega directo a quien mantiene el archivo y no se publica.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setAbierto(false);
              setEstado('idle');
            }}
            className="shrink-0 border border-paper/20 p-1.5 text-paper/60 transition-colors hover:border-paper/50 hover:text-paper"
            aria-label="Cerrar buzón de sugerencias"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {estado === 'enviado' ? (
          <div className="flex items-center gap-3 border border-paper/20 bg-paper/[0.06] p-4 text-sm text-paper/85">
            <Check className="h-5 w-5 shrink-0 text-sand" aria-hidden="true" />
            <p>Recibido, gracias. Se lee todo, aunque no siempre haya respuesta.</p>
          </div>
        ) : (
          <form onSubmit={enviar} className="space-y-3">
            <div>
              <label htmlFor="feedback-mensaje" className="sr-only">
                Tu sugerencia
              </label>
              <textarea
                id="feedback-mensaje"
                value={mensaje}
                onChange={(event) => setMensaje(event.target.value)}
                maxLength={1000}
                rows={4}
                required
                placeholder="Me faltó el caso de… / La sección X se entiende mal en el móvil…"
                className="w-full resize-y border border-paper/20 bg-field-deep px-3 py-2.5 text-sm text-paper placeholder:text-paper/55 focus:border-sand focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="feedback-email" className="sr-only">
                Tu correo electrónico (opcional)
              </label>
              <input
                id="feedback-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                maxLength={120}
                placeholder="Tu correo (opcional, sólo si quieres respuesta)"
                className="w-full border border-paper/20 bg-field-deep px-3 py-2.5 text-sm text-paper placeholder:text-paper/55 focus:border-sand focus:outline-none"
              />
            </div>

            {/* Trampa para bots: invisible y fuera del recorrido del teclado */}
            <input
              type="text"
              value={web}
              onChange={(event) => setWeb(event.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            {estado === 'error' && (
              <p role="alert" className="text-xs text-[#FFB9A8]">
                {error}
              </p>
            )}

            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] text-paper/60">{mensaje.length}/1000</span>
              <button
                type="submit"
                disabled={estado === 'enviando' || mensaje.trim().length < 4}
                className="btn btn-light btn-sm"
              >
                {estado === 'enviando' ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                Enviar
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
