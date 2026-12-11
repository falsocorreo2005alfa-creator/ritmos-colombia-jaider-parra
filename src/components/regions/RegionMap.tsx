import type { CSSProperties } from 'react'
import type { Region } from '../../domain/types'

/** Mapa de la región abierta, con un resplandor del color de la región. */
export default function RegionMap({ region }: { region: Region }) {
  return (
    <figure className="region-map" style={{ '--accent': region.accent } as CSSProperties}>
      <img src={region.map} alt={`Mapa de la ${region.name}`} />
    </figure>
  )
}
