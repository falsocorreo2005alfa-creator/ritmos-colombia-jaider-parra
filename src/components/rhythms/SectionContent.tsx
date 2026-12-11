import type { RhythmSection } from '../../domain/types'
import ZoomableImage from '../media/ZoomableImage'

/** Dibuja una sección de un ritmo según el tipo de cada bloque de contenido. */
export default function SectionContent({ section }: { section: RhythmSection }) {
  return (
    <section className="rhythm-section">
      <h4>{section.title}</h4>
      {section.blocks.map((block, i) => {
        switch (block.kind) {
          case 'term':
            return (
              <p key={i}>
                <strong>{block.label}:</strong> {block.text}
              </p>
            )
          case 'subtitle':
            return <h5 key={i}>{block.text}</h5>
          case 'text':
            return <p key={i}>{block.text}</p>
        }
      })}
      {section.figure && <ZoomableImage image={section.figure} title={section.title} variant="inline" />}
    </section>
  )
}
