import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { getYoutubeId, youtubeWatchUrl } from '../../domain/youtube'
import type { Video } from '../../domain/types'
import VideoModal from './VideoModal'
import VideoThumbnail from './VideoThumbnail'

interface VideoCardProps {
  video: Video
  /** Texto opcional sobre el título, p. ej. el ritmo al que pertenece. */
  context?: string
}

/** Miniatura + título + ventana emergente. Si la URL no es de YouTube lo indica en vez de fallar. */
export default function VideoCard({ video, context }: VideoCardProps) {
  const [open, setOpen] = useState(false)
  const videoId = getYoutubeId(video.url)

  if (!videoId) {
    return <p className="empty">No se pudo cargar «{video.title}»: el enlace no es un video de YouTube válido.</p>
  }

  return (
    <figure className="video-card">
      <VideoThumbnail videoId={videoId} title={video.title} onPlay={() => setOpen(true)} />
      <figcaption>
        <span>
          {context && <small>{context}</small>}
          {video.title}
        </span>
        <a href={youtubeWatchUrl(videoId)} target="_blank" rel="noopener noreferrer">
          <ExternalLink size={14} aria-hidden="true" /> Abrir en YouTube
        </a>
      </figcaption>
      {open && <VideoModal videoId={videoId} title={video.title} onClose={() => setOpen(false)} />}
    </figure>
  )
}
