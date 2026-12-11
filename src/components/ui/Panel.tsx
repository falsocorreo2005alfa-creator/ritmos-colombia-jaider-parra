import type { ReactNode } from 'react'

interface PanelProps {
  /** Se usa también como ancla (`#id`) y para enlazar el título con la sección. */
  id: string
  title: string
  children: ReactNode
}

/** Bloque con título: contenedor común de Géneros, Guías y Videos. */
export default function Panel({ id, title, children }: PanelProps) {
  return (
    <section id={id} className="panel" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="section-title">{title}</h2>
      {children}
    </section>
  )
}
