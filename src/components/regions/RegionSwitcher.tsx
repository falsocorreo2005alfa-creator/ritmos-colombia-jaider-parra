import type { Region } from '../../domain/types'
import RegionGrid from './RegionGrid'

interface RegionSwitcherProps {
  regions: Region[]
  currentId: string
  onSelect: (id: string) => void
}

/** Selector inferior: cambia de región sin pasar por el inicio. */
export default function RegionSwitcher({ regions, currentId, onSelect }: RegionSwitcherProps) {
  return (
    <section className="region-switcher" aria-labelledby="otras-regiones">
      <h2 id="otras-regiones" className="section-title">Otras regiones</h2>
      <RegionGrid regions={regions.filter((r) => r.id !== currentId)} onSelect={onSelect} />
    </section>
  )
}
