import { useState } from 'react'
import type { ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import Reveal from './Reveal'

interface AccordionProps {
  /** ID del contenido desplegable (para `aria-controls`). */
  id: string
  /** Texto cuando está cerrado, p. ej. «Ver guías». */
  openLabel: string
  /** Texto cuando está abierto, p. ej. «Ocultar guías». */
  closeLabel: string
  /** Cantidad de elementos que se muestran al abrir. */
  count?: number
  children: ReactNode
}

/**
 * Desplegable sencillo: una fila con línea superior, sin cajas.
 * El contenido se anima con `Reveal` y queda oculto para teclado y lectores de pantalla mientras está cerrado.
 */
export default function Accordion({ id, openLabel, closeLabel, count, children }: AccordionProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="accordion">
      <button type="button" className="accordion__toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}>
        <span>{open ? closeLabel : openLabel}</span>
        {count !== undefined && <span className="accordion__count">{count}</span>}
        <ChevronDown size={18} aria-hidden="true" className={`accordion__icon${open ? ' is-open' : ''}`} />
      </button>
      <Reveal open={open}>
        <div id={id} className="accordion__body">{children}</div>
      </Reveal>
    </div>
  )
}
