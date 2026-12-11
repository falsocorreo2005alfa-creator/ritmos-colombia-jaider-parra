import type { CSSProperties } from 'react'
import type { Region } from '../../domain/types'

interface RegionCardProps {
  region: Region
  onSelect: (id: string) => void
  /** Avisa al padre cuando el cursor o el foco entran/salen (sincroniza con el mapa). */
  onHover?: (id: string | null) => void
  highlighted?: boolean
}

export default function RegionCard({ region, onSelect, onHover, highlighted = false }: RegionCardProps) {
  return (
    <button
      type="button"
      className={`region-card${highlighted ? ' is-highlighted' : ''}`}
      style={{ '--accent': region.accent } as CSSProperties}
      onClick={() => onSelect(region.id)}
      onPointerEnter={() => onHover?.(region.id)}
      onPointerLeave={() => onHover?.(null)}
      onFocus={() => onHover?.(region.id)}
      onBlur={() => onHover?.(null)}
    >
      <span className="region-card__img">
        <img src={region.image} alt="" loading="lazy" />
      </span>
      <span className="region-card__name">{region.name}</span>
    </button>
  )
}
