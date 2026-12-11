import type { CSSProperties } from 'react'
import { ArrowLeft } from 'lucide-react'
import RegionMap from '../components/regions/RegionMap'
import RegionSwitcher from '../components/regions/RegionSwitcher'
import RhythmCard from '../components/rhythms/RhythmCard'
import RhythmDetail from '../components/rhythms/RhythmDetail'
import GuidesSection from '../components/sections/GuidesSection'
import VideosSection from '../components/sections/VideosSection'
import Panel from '../components/ui/Panel'
import Reveal from '../components/ui/Reveal'
import type { Region } from '../domain/types'
import { GUIDES_VIDEOS_ANCHOR } from '../hooks/useNavigation'
import { useRhythmSelection } from '../hooks/useRhythmSelection'

interface RegionPageProps {
  region: Region
  regions: Region[]
  onSelectRegion: (id: string) => void
  onGoHome: () => void
}

/** Vista 2: reseña, mapa, géneros, guías, videos y selector de otras regiones. */
export default function RegionPage({ region, regions, onSelectRegion, onGoHome }: RegionPageProps) {
  const selection = useRhythmSelection(region.rhythms)

  return (
    <main className="region-page view" style={{ '--accent': region.accent } as CSSProperties}>
      <button type="button" className="back-link" onClick={onGoHome}>
        <ArrowLeft size={16} aria-hidden="true" /> Todas las regiones
      </button>

      <section className="region-intro">
        <div>
          <h1 className="region-title">{region.name}</h1>
          {region.summary.map((paragraph) => (
            <p key={paragraph} className="region-description">{paragraph}</p>
          ))}
        </div>
        <RegionMap region={region} />
      </section>

      <Panel id="generos" title="Géneros">
        {region.rhythms.length === 0 ? (
          <p className="empty">Los ritmos de esta región se incorporarán próximamente.</p>
        ) : (
          <>
            <div className="rhythm-grid">
              {region.rhythms.map((rhythm) => (
                <RhythmCard key={rhythm.id} rhythm={rhythm} selected={selection.isSelected(rhythm.id)} onSelect={selection.toggle} />
              ))}
            </div>
            <Reveal open={selection.isOpen}>{selection.shown && <RhythmDetail rhythm={selection.shown} />}</Reveal>
          </>
        )}
      </Panel>

      <div id={GUIDES_VIDEOS_ANCHOR} className="two-col">
        <GuidesSection region={region} />
        <VideosSection region={region} />
      </div>

      <RegionSwitcher regions={regions} currentId={region.id} onSelect={onSelectRegion} />
    </main>
  )
}
