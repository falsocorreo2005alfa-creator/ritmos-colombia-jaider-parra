import { Play } from 'lucide-react'
import { youtubeThumbnailUrl } from '../../domain/youtube'

interface VideoThumbnailProps {
  videoId: string
  title: string
  onPlay: () => void
}

/** Portada del video con botón de play; no carga el reproductor hasta que se pulsa. */
export default function VideoThumbnail({ videoId, title, onPlay }: VideoThumbnailProps) {
  return (
    <button type="button" className="video-thumb" onClick={onPlay} aria-label={`Reproducir: ${title}`}>
      <img src={youtubeThumbnailUrl(videoId)} alt="" loading="lazy" />
      <span className="video-thumb__play" aria-hidden="true">
        <Play size={28} fill="currentColor" />
      </span>
    </button>
  )
}
