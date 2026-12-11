import { ExternalLink } from 'lucide-react'
import { youtubeWatchUrl } from '../../domain/youtube'
import Modal from '../ui/Modal'
import YoutubeEmbed from './YoutubeEmbed'

interface VideoModalProps {
  videoId: string
  title: string
  onClose: () => void
}

/** Mini ventana con el reproductor; si YouTube bloquea la reproducción externa queda el enlace. */
export default function VideoModal({ videoId, title, onClose }: VideoModalProps) {
  return (
    <Modal title={title} onClose={onClose}>
      <YoutubeEmbed videoId={videoId} title={title} autoplay />
      <a className="modal__link" href={youtubeWatchUrl(videoId)} target="_blank" rel="noopener noreferrer">
        <ExternalLink size={14} aria-hidden="true" /> ¿No carga? Ábrelo en YouTube
      </a>
    </Modal>
  )
}
