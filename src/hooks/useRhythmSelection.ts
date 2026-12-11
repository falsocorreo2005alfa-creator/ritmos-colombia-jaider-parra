import { useState } from 'react'
import type { Rhythm } from '../domain/types'

/**
 * CAPA DE APLICACIÓN · Ritmo seleccionado en la vista de región.
 *
 * Separa «cuál se muestra» de «está abierto» para que, al cerrar, el contenido
 * siga visible mientras dura la animación de cierre.
 */
export function useRhythmSelection(rhythms: Rhythm[]) {
  const [shownId, setShownId] = useState<string | null>(null)
  const [isOpen, setIsOpen] = useState(false)

  const toggle = (id: string) => {
    if (isOpen && shownId === id) {
      setIsOpen(false)
    } else {
      setShownId(id)
      setIsOpen(true)
    }
  }

  return {
    shown: rhythms.find((r) => r.id === shownId) ?? null,
    isOpen,
    isSelected: (id: string) => isOpen && id === shownId,
    toggle,
  }
}
