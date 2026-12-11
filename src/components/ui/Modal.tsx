import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useModalBehavior } from '../../hooks/useModalBehavior'

interface ModalProps {
  /** Título visible y nombre accesible del diálogo. */
  title: string
  onClose: () => void
  children: ReactNode
}

/**
 * Ventana emergente genérica. El padre decide cuándo montarla (`{open && <Modal …/>}`).
 * Se dibuja en `document.body` (portal) para que ningún contenedor con
 * `backdrop-filter` o `transform` la recorte o la desplace.
 */
export default function Modal({ title, onClose, children }: ModalProps) {
  const closeRef = useModalBehavior(onClose)

  return createPortal(
    <div className="modal" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className="modal__box" onClick={(e) => e.stopPropagation()}>
        <div className="modal__bar">
          <strong>{title}</strong>
          <button type="button" ref={closeRef} onClick={onClose} aria-label="Cerrar">
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="modal__body">{children}</div>
      </div>
    </div>,
    document.body,
  )
}
