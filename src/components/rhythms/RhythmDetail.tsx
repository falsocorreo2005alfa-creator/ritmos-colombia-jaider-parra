import type { Rhythm } from '../../domain/types'
import ScoreGallery from '../media/ScoreGallery'
import VideoCard from '../media/VideoCard'
import SectionContent from './SectionContent'

/** Ficha completa de un ritmo: secciones de texto, partituras y video explicativo. */
export default function RhythmDetail({ rhythm }: { rhythm: Rhythm }) {
  return (
    <article className="rhythm-detail" aria-live="polite">
      <h3>{rhythm.name}</h3>
      {rhythm.sections.map((section) => (
        <SectionContent key={section.title} section={section} />
      ))}
      {rhythm.scores.length > 0 && (
        <section className="rhythm-section">
          <h4>Guías en partitura</h4>
          <ScoreGallery items={rhythm.scores.map((score) => ({ score, rhythmName: rhythm.name }))} />
        </section>
      )}
      {rhythm.videos.length > 0 && (
        <section className="rhythm-section">
          <h4>Video explicativo</h4>
          {rhythm.videos.map((video) => (
            <VideoCard key={video.url} video={video} />
          ))}
        </section>
      )}
    </article>
  )
}
