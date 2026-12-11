/**
 * CAPA DE DOMINIO · Modelos de datos.
 *
 * Describen el contenido de la página sin depender de React ni de CSS.
 * Región → Ritmo → Secciones de texto + Partituras + Videos.
 */

/** Imagen con su texto alternativo (accesibilidad). */
export interface ImageRef {
  src: string
  alt: string
}

/** Fragmento de texto dentro de una sección de un ritmo. */
export type ContentBlock =
  /** Párrafo normal. */
  | { kind: 'text'; text: string }
  /** Dato con etiqueta, p. ej. «Compás: 6/8». */
  | { kind: 'term'; label: string; text: string }
  /** Subtítulo corto que agrupa los bloques siguientes. */
  | { kind: 'subtitle'; text: string }

/** Apartado de un ritmo: «¿Qué es…?», «Características principales», etc. */
export interface RhythmSection {
  title: string
  blocks: ContentBlock[]
  /** Imagen opcional que acompaña la sección (p. ej. una tabla). */
  figure?: ImageRef
}

/** Partitura de percusión (imagen). */
export interface Score {
  title: string
  image: ImageRef
}

/** Video de YouTube. Se guarda la URL tal como se comparte; el ID se extrae en `youtube.ts`. */
export interface Video {
  title: string
  url: string
}

export interface Rhythm {
  id: string
  name: string
  sections: RhythmSection[]
  scores: Score[]
  videos: Video[]
}

export interface Region {
  id: string
  name: string
  /** Color propio de la región; tiñe tarjetas, mapa y título. */
  accent: string
  /** Imagen de la tarjeta. */
  image: string
  /** Imagen del mapa en la vista interna. */
  map: string
  /** Reseña de la región, un párrafo por elemento. */
  summary: string[]
  rhythms: Rhythm[]
}

/** Video de una región junto al ritmo al que pertenece. */
export interface RegionVideo {
  video: Video
  rhythmName: string
}

/** Partitura de una región junto al ritmo al que pertenece. */
export interface RegionScore {
  score: Score
  rhythmName: string
}
