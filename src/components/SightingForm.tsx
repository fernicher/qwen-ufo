import { useState } from 'react';
import { Send, Check, Loader2, ShieldAlert } from 'lucide-react';

/**
 * Formulario para que quien vio algo lo cuente.
 *
 * Nada de lo que llega se publica solo: queda guardado a la espera de que
 * alguien lo lea y lo contraste. Un testimonio sin verificar no es un
 * expediente, y mezclarlos costaría la credibilidad del archivo entero, así que
 * el texto de la página lo dice tantas veces como haga falta.
 *
 * Tampoco se suben archivos: sólo un enlace al video o la foto. Alojar material
 * ajeno traería moderación, almacenamiento y responsabilidad legal que este
 * proyecto no puede sostener.
 */

type Estado = 'idle' | 'enviando' | 'enviado' | 'error';

const VACIO = {
  fecha: '',
  hora: '',
  lugar: '',
  duracion: '',
  descripcion: '',
  movimiento: '',
  testigos: '',
  descartado: '',
  enlace: '',
  alias: '',
  email: '',
  web: '', // campo trampa para bots
};

type Campos = typeof VACIO;

const MIN_RELATO = 30;
const MAX_RELATO = 4000;

/** Etiqueta del campo, con la marca discreta de opcional cuando corresponde. */
function Etiqueta({ children, opcional }: { children: React.ReactNode; opcional?: boolean }) {
  return (
    <span className="field-label mb-2 flex items-baseline justify-between gap-3">
      <span>{children}</span>
      {opcional && (
        <span className="font-sans text-[10px] font-normal normal-case tracking-normal text-ink-faint">
          opcional
        </span>
      )}
    </span>
  );
}

export default function SightingForm() {
  const [campos, setCampos] = useState<Campos>(VACIO);
  const [consentimiento, setConsentimiento] = useState(false);
  const [estado, setEstado] = useState<Estado>('idle');
  const [error, setError] = useState('');
  const [oculto, setOculto] = useState(false);

  const set = (campo: keyof Campos) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setCampos((prev) => ({ ...prev, [campo]: e.target.value }));

  if (oculto) return null;

  const relato = campos.descripcion.trim().length;
  const listo = relato >= MIN_RELATO && campos.lugar.trim().length > 1 && campos.fecha !== '' && consentimiento;

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (!listo) return;
    setEstado('enviando');
    setError('');
    try {
      const r = await fetch('/api/avistamiento', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...campos, consentimiento }),
      });
      const j = await r.json().catch(() => ({}));

      // Sin Upstash configurado no hay dónde guardar: se retira el bloque entero
      if (j.configured === false) {
        setOculto(true);
        return;
      }
      if (!r.ok || j.error) {
        setEstado('error');
        setError(j.error || 'No se pudo enviar. Inténtalo más tarde.');
        return;
      }
      setEstado('enviado');
      setCampos(VACIO);
      setConsentimiento(false);
    } catch {
      setEstado('error');
      setError('No se pudo enviar. Revisa tu conexión.');
    }
  }

  if (estado === 'enviado') {
    return (
      <div className="border border-ink/15 bg-paper-light" role="status" aria-live="polite">
        <div className="flex items-center justify-between gap-3 border-b border-ink/15 px-5 py-3.5 sm:px-8">
          <p className="eyebrow">Formulario de avistamiento</p>
          <span className="tag tag-field">
            <Check className="h-3 w-3" aria-hidden="true" />
            Recibido
          </span>
        </div>
        <div className="p-5 sm:p-8">
          <h3 className="font-display text-[clamp(1.75rem,3vw,2.3rem)] font-normal leading-[1.05] tracking-[-0.025em] text-ink">
            Relato recibido
          </h3>
          <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.72] text-ink-soft">
            Queda en espera de revisión. Se lee todo, se contrasta con registros de tráfico aéreo, efemérides y
            lanzamientos, y sólo entonces se decide si se publica. Puede llevar tiempo y puede que nunca se publique:
            eso no significa que no te creamos, sino que sin poder verificarlo no entra al archivo.
          </p>
          <button type="button" onClick={() => setEstado('idle')} className="btn btn-outline btn-sm mt-6">
            Enviar otro avistamiento
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={enviar} className="border border-ink/15 bg-paper-light">
      <div className="flex flex-col gap-2.5 border-b border-ink/15 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-5">
        <div>
          <p className="eyebrow">Formulario de avistamiento</p>
          <h3 className="mt-2 font-display text-[1.55rem] font-normal leading-tight tracking-[-0.02em] text-ink">
            Datos de tu avistamiento
          </h3>
        </div>
        <p className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-ink-muted sm:text-right">
          Fecha, lugar y relato
          <br className="hidden sm:block" /> son obligatorios
        </p>
      </div>

      <div className="space-y-8 px-5 py-6 sm:px-8 sm:py-8">
        <fieldset className="m-0 min-w-0 border-0 p-0">
          <legend className="mb-4 flex w-full items-baseline gap-3 border-b border-ink/10 pb-2 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ink-soft">
            <span className="text-ink-faint">01</span> Cuándo y dónde
          </legend>

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="block">
              <Etiqueta>Fecha</Etiqueta>
              <input
                type="date"
                value={campos.fecha}
                onChange={set('fecha')}
                max={new Date().toISOString().slice(0, 10)}
                min="1900-01-01"
                required
                className="input"
              />
            </label>
            <label className="block">
              <Etiqueta opcional>Hora</Etiqueta>
              <input type="time" value={campos.hora} onChange={set('hora')} className="input" />
            </label>
            <label className="block">
              <Etiqueta opcional>Cuánto duró</Etiqueta>
              <input
                type="text"
                value={campos.duracion}
                onChange={set('duracion')}
                maxLength={80}
                placeholder="unos 4 minutos"
                className="input"
              />
            </label>
          </div>

          <label className="mt-4 block">
            <Etiqueta>Lugar desde donde observaste</Etiqueta>
            <input
              type="text"
              value={campos.lugar}
              onChange={set('lugar')}
              maxLength={160}
              required
              placeholder="Capilla del Monte, Córdoba, Argentina — o las coordenadas si las tienes"
              className="input"
            />
          </label>
        </fieldset>

        <fieldset className="m-0 min-w-0 border-0 p-0">
          <legend className="mb-4 flex w-full items-baseline gap-3 border-b border-ink/10 pb-2 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ink-soft">
            <span className="text-ink-faint">02</span> El relato
          </legend>

          <div className="block">
            <label htmlFor="avistamiento-descripcion" className="block">
              <Etiqueta>Qué viste</Etiqueta>
              <textarea
                id="avistamiento-descripcion"
                value={campos.descripcion}
                onChange={set('descripcion')}
                maxLength={MAX_RELATO}
                rows={6}
                required
                aria-describedby="avistamiento-descripcion-contador"
                placeholder="Forma, color, brillo, hacia dónde mirabas, a qué altura sobre el horizonte, tamaño aparente comparado con la luna, si hubo sonido, cómo estaba el cielo…"
                className="input resize-y"
              />
            </label>
            <span className="mt-2 flex justify-end">
              <span
                id="avistamiento-descripcion-contador"
                aria-live="polite"
                className={`font-mono text-[10px] tabular-nums ${
                  relato < MIN_RELATO ? 'text-ink-muted' : 'text-field'
                }`}
              >
                {relato < MIN_RELATO ? `faltan ${MIN_RELATO - relato} caracteres` : `${relato}/${MAX_RELATO}`}
              </span>
            </span>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <Etiqueta opcional>Cómo se movía</Etiqueta>
              <input
                type="text"
                value={campos.movimiento}
                onChange={set('movimiento')}
                maxLength={300}
                placeholder="recto, en zigzag, estático, ascenso vertical"
                className="input"
              />
            </label>
            <label className="block">
              <Etiqueta opcional>Quién más lo vio</Etiqueta>
              <input
                type="text"
                value={campos.testigos}
                onChange={set('testigos')}
                maxLength={300}
                placeholder="dos vecinos, mi hermano"
                className="input"
              />
            </label>
          </div>
        </fieldset>

        <fieldset className="m-0 min-w-0 border-0 p-0">
          <legend className="mb-4 flex w-full items-baseline gap-3 border-b border-ink/10 pb-2 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ink-soft">
            <span className="text-ink-faint">03</span> Lo que ya descartaste
          </legend>

          <div className="block">
            <label htmlFor="avistamiento-descartado" className="block">
              <Etiqueta opcional>Qué ya descartaste</Etiqueta>
              <textarea
                id="avistamiento-descartado"
                value={campos.descartado}
                onChange={set('descartado')}
                maxLength={1000}
                rows={2}
                aria-describedby="avistamiento-descartado-ayuda"
                placeholder="No era un avión: no tenía luces de posición ni hacía ruido. Tampoco coincide con el paso de Starlink de esa noche."
                className="input resize-y"
              />
            </label>
            <span id="avistamiento-descartado-ayuda" className="mt-2 block text-[11px] leading-relaxed text-ink-muted">
              Es la parte que más peso le da a un relato. Revisa antes la lista de confusiones de arriba.
            </span>
          </div>
        </fieldset>

        <fieldset className="m-0 min-w-0 border-0 p-0">
          <legend className="mb-4 flex w-full items-baseline gap-3 border-b border-ink/10 pb-2 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ink-soft">
            <span className="text-ink-faint">04</span> Material y contacto
          </legend>

          <div className="block">
            <label htmlFor="avistamiento-enlace" className="block">
              <Etiqueta opcional>Enlace al video o la foto</Etiqueta>
              <input
                id="avistamiento-enlace"
                type="url"
                value={campos.enlace}
                onChange={set('enlace')}
                maxLength={300}
                aria-describedby="avistamiento-enlace-ayuda"
                placeholder="https://…"
                className="input"
              />
            </label>
            <span id="avistamiento-enlace-ayuda" className="mt-2 block text-[11px] leading-relaxed text-ink-muted">
              No se suben archivos: súbelo donde prefieras y pega aquí la dirección. Conserva siempre el original sin
              editar.
            </span>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <Etiqueta opcional>Cómo quieres figurar</Etiqueta>
              <input
                type="text"
                value={campos.alias}
                onChange={set('alias')}
                maxLength={60}
                placeholder="Marcelo R., o déjalo vacío para anónimo"
                className="input"
              />
            </label>
            <div className="block">
              <label htmlFor="avistamiento-email" className="block">
                <Etiqueta opcional>Tu correo</Etiqueta>
                <input
                  id="avistamiento-email"
                  type="email"
                  value={campos.email}
                  onChange={set('email')}
                  maxLength={120}
                  aria-describedby="avistamiento-email-ayuda"
                  placeholder="sólo para repreguntarte"
                  className="input"
                />
              </label>
              <span id="avistamiento-email-ayuda" className="mt-2 block text-[11px] leading-relaxed text-ink-muted">
                Nunca se publica.
              </span>
            </div>
          </div>
        </fieldset>

        {/* Trampa para bots: invisible y fuera del recorrido del teclado */}
        <input
          type="text"
          value={campos.web}
          onChange={set('web')}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <label className="flex cursor-pointer items-start gap-3 border border-ink/15 bg-paper p-4 transition-colors duration-200 hover:border-ink/30">
          <input
            type="checkbox"
            checked={consentimiento}
            onChange={(e) => setConsentimiento(e.target.checked)}
            required
            className="mt-0.5 h-4 w-4 shrink-0 accent-signal"
          />
          <span className="text-[13px] leading-[1.65] text-ink-soft">
            Autorizo a publicar este relato en el archivo, con el nombre que indiqué arriba o de forma anónima, y
            entiendo que se publicará marcado como <strong className="font-semibold text-ink">testimonio sin verificar</strong>.
            Mi correo no se publica.
          </span>
        </label>

        {estado === 'error' && (
          <p
            role="alert"
            className="flex items-start gap-2 border-l-2 border-signal bg-signal-soft/60 px-4 py-3 text-[13px] leading-relaxed text-signal-dark"
          >
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {error}
          </p>
        )}

        <div className="flex justify-end border-t border-ink/10 pt-6">
          <button type="submit" disabled={!listo || estado === 'enviando'} className="btn btn-signal w-full sm:w-auto">
            {estado === 'enviando' ? (
              <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
            ) : (
              <Send className="h-4 w-4" aria-hidden="true" />
            )}
            {estado === 'enviando' ? 'Enviando…' : 'Enviar mi avistamiento'}
          </button>
        </div>
      </div>
    </form>
  );
}
