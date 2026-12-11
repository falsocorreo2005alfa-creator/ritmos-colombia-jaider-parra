import { useEffect, useRef } from 'react'

/**
 * CAPA DE APLICACIÓN · Comportamiento accesible de una ventana emergente.
 *
 * Mientras el componente que lo usa está montado:
 *  - cierra con la tecla Escape,
 *  - bloquea el scroll de la página de fondo,
 *  - mueve el foco al botón de cerrar y lo devuelve al elemento que abrió la ventana.
 */
export function useModalBehavior(onClose: () => void) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  // Guarda siempre el `onClose` más reciente sin reiniciar el efecto de abajo.
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    const onKeyDown = (e: KeyboardEvent) => e.key === 'Escape' && onCloseRef.current()

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      opener?.focus()
    }
  }, [])

  return closeButtonRef
}
