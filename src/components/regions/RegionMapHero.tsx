import type { CSSProperties } from 'react'
import { MAP_BOUNDS, MAP_LAYERS } from '../../data/mapLayers'
import type { Region } from '../../domain/types'
import { useLayerHitTest } from '../../hooks/useLayerHitTest'

interface RegionMapHeroProps {
  regions: Region[]
  hoveredId: string | null
  onHover: (id: string | null) => void
  onSelect: (id: string) => void
}

/**
 * Mapa de Colombia armado con una pieza por región. Cada pieza se ilumina al
 * pasar el cursor y entra a su región al pulsarla. Las piezas sin contenido
 * (Amazonía) se muestran pero indican «Próximamente».
 *
 * Es solo presentación: la detección del puntero vive en `useLayerHitTest`.
 */
export default function RegionMapHero({ regions, hoveredId, onHover, onSelect }: RegionMapHeroProps) {
  const { containerRef, layerAt } = useLayerHitTest(MAP_LAYERS, MAP_BOUNDS)
  const available = new Set(regions.map((r) => r.id))
  const hovered = MAP_LAYERS.find((l) => l.id === hoveredId) ?? null
  const isLink = hovered !== null && available.has(hovered.id)

  return (
    <figure className="map-hero">
      <div
        ref={containerRef}
        className={`map-hero__stage${isLink ? ' is-link' : ''}`}
        style={{ aspectRatio: `${MAP_BOUNDS.w} / ${MAP_BOUNDS.h}` }}
        role="img"
        aria-label="Mapa de Colombia dividido en regiones. Usa las tarjetas de abajo para entrar a una región."
        onPointerMove={(e) => onHover(layerAt(e.clientX, e.clientY)?.id ?? null)}
        onPointerLeave={() => onHover(null)}
        onClick={(e) => {
          const layer = layerAt(e.clientX, e.clientY)
          if (layer && available.has(layer.id)) onSelect(layer.id)
        }}
      >
        {MAP_LAYERS.map((layer, i) => {
          const [x0, y0, x1] = layer.box
          const state = hoveredId === layer.id ? ' is-active' : hoveredId ? ' is-dim' : ''
          return (
            <div
              key={layer.id}
              className={`map-layer${state}`}
              style={{
                left: `${((x0 - MAP_BOUNDS.x) / MAP_BOUNDS.w) * 100}%`,
                top: `${((y0 - MAP_BOUNDS.y) / MAP_BOUNDS.h) * 100}%`,
                width: `${((x1 - x0) / MAP_BOUNDS.w) * 100}%`,
                zIndex: i,
                '--i': i,
                '--c': layer.color,
              } as CSSProperties}
            >
              <img src={layer.src} alt="" draggable={false} />
            </div>
          )
        })}
      </div>
      <figcaption aria-live="polite" style={{ '--c': hovered?.color ?? 'var(--crema)' } as CSSProperties}>
        {hovered ? (
          <>
            <strong>{hovered.label}</strong>
            <span>{available.has(hovered.id) ? 'Toca para entrar' : 'Próximamente'}</span>
          </>
        ) : (
          <span>Pasa el cursor o toca una región del mapa</span>
        )}
      </figcaption>
    </figure>
  )
}
