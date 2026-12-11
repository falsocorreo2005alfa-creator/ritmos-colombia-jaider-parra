import { Music2 } from 'lucide-react'
import { SITE } from '../../data/site'

interface HeaderProps {
  activeView: 'home' | 'region'
  onGoHome: () => void
  onGoGuidesAndVideos: () => void
}

export default function Header({ activeView, onGoHome, onGoGuidesAndVideos }: HeaderProps) {
  return (
    <header className="site-header">
      <button type="button" className="brand" onClick={onGoHome} aria-label={`${SITE.title}: ir al inicio`}>
        <Music2 size={22} aria-hidden="true" />
        <span>{SITE.title}</span>
      </button>
      <nav aria-label="Principal">
        <button type="button" className={activeView === 'home' ? 'is-active' : ''} onClick={onGoHome}>
          Regiones
        </button>
        <button type="button" className={activeView === 'region' ? 'is-active' : ''} onClick={onGoGuidesAndVideos}>
          Guías y videos
        </button>
      </nav>
    </header>
  )
}
