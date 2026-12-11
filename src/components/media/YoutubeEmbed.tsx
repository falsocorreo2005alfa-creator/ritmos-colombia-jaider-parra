import { youtubeEmbedUrl } from '../../domain/youtube'

interface YoutubeEmbedProps {
  videoId: string
  title: string
  autoplay?: boolean
}

/** Reproductor integrado de YouTube (solo el iframe, 16:9). */
export default function YoutubeEmbed({ videoId, title, autoplay = false }: YoutubeEmbedProps) {
  return (
    <div className="video-container">
      <iframe
        src={youtubeEmbedUrl(videoId, autoplay)}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    </div>
  )
}
