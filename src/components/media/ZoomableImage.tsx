import { useState } from 'react'
import { ExternalLink, ZoomIn } from 'lucide-react'
import type { ImageRef } from '../../domain/types'
import Modal from '../ui/Modal'

interface ZoomableImageProps {
  image: ImageRef
  /** Título de la ventana emergente. */
  title: string
  /**
   * - `thumb`: miniatura cuadrada para galerías.
   * - `inline`: imagen a ancho completo dentro de una sección.
   * - `link`: solo texto (nombre); no muestra la imagen hasta que se pulsa.
   */
  variant?: 'thumb' | 'inline' | 'link'
  /** Texto del botón cuando `variant` es `link`. Si no se indica, se usa `title`. */
  label?: string
}

/** Imagen que se abre en una ventana emergente al pulsarla. */
export default function ZoomableImage({ image, title, variant = 'thumb', label }: ZoomableImageProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      {variant === 'link' ? (
        <button type="button" className="guide-link" onClick={() => setOpen(true)}>
          {label ?? title}
        </button>
      ) : (
        <button type="button" className={`zoomable zoomable--${variant}`} onClick={() => setOpen(true)} aria-label={`Ampliar: ${title}`}>
          <img src={image.src} alt={image.alt} loading="lazy" />
          <span className="zoomable__icon" aria-hidden="true"><ZoomIn size={18} /></span>
        </button>
      )}
      {open && (
        <Modal title={title} onClose={() => setOpen(false)}>
          <img className="modal__image" src={image.src} alt={image.alt} />
          <a className="modal__link" href={image.src} target="_blank" rel="noopener noreferrer">
            <ExternalLink size={14} aria-hidden="true" /> Abrir imagen en una pestaña nueva
          </a>
        </Modal>
      )}
    </>
  )
}
