import type { Score } from '../../domain/types'
import ZoomableImage from './ZoomableImage'

interface ScoreGalleryProps {
  items: { score: Score; rhythmName: string }[]
}

/** Galería de partituras: miniatura + nombre del ritmo; al pulsar se amplía. */
export default function ScoreGallery({ items }: ScoreGalleryProps) {
  return (
    <ul className="score-gallery">
      {items.map(({ score, rhythmName }) => (
        <li key={score.image.src}>
          <ZoomableImage image={score.image} title={score.title} />
          <span>{rhythmName}</span>
        </li>
      ))}
    </ul>
  )
}
