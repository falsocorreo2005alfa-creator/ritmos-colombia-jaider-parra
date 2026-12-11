import type { Region } from '../../domain/types'
import RegionCard from './RegionCard'

interface RegionGridProps {
  regions: Region[]
  onSelect: (id: string) => void
  hoveredId?: string | null
  onHover?: (id: string | null) => void
}

/** Cuadrícula adaptable: crece con el número de regiones sin cambiar el diseño. */
export default function RegionGrid({ regions, onSelect, hoveredId = null, onHover }: RegionGridProps) {
  return (
    <div className="region-grid">
      {regions.map((region) => (
        <RegionCard key={region.id} region={region} onSelect={onSelect} onHover={onHover} highlighted={region.id === hoveredId} />
      ))}
    </div>
  )
}
