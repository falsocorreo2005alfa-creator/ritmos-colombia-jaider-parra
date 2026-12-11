import type { ReactNode } from 'react'

/**
 * Despliega o contrae su contenido con una animación suave de altura
 * (transición de `grid-template-rows` 0fr → 1fr, sin medir alturas en JS).
 * Cuando está cerrado, su contenido queda oculto para lectores de pantalla y teclado.
 */
export default function Reveal({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <div className={`reveal${open ? ' is-open' : ''}`} aria-hidden={!open} inert={!open}>
      <div className="reveal__inner">{children}</div>
    </div>
  )
}
