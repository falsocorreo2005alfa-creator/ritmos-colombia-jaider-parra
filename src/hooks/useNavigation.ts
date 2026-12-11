import { useEffect, useRef, useState } from 'react'
import { findRegion } from '../domain/regionSelectors'
import type { Region } from '../domain/types'

/** ID del bloque de guías y videos en la vista de región (ancla de scroll). */
export const GUIDES_VIDEOS_ANCHOR = 'guias-videos'

/**
 * CAPA DE APLICACIÓN · Navegación entre las dos vistas (inicio / región).
 *
 * Sin librería de rutas: el estado es solo «qué región está abierta».
 * Cada cambio de vista lleva al inicio de la página, salvo que se pida
 * ir directamente a «Guías y videos».
 */
export function useNavigation(regions: Region[], siteTitle: string) {
  const [regionId, setRegionId] = useState<string | null>(null)
  const pendingGuidesScroll = useRef(false)
  const region = findRegion(regions, regionId)

  useEffect(() => {
    document.title = region ? `${region.name} · ${siteTitle}` : siteTitle
    if (pendingGuidesScroll.current) {
      document.getElementById(GUIDES_VIDEOS_ANCHOR)?.scrollIntoView({ behavior: 'smooth' })
      pendingGuidesScroll.current = false
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [region, siteTitle])

  const goHome = () => setRegionId(null)

  /** Desde el inicio abre la primera región; desde una región baja hasta el bloque. */
  const goToGuidesAndVideos = () => {
    if (region) {
      document.getElementById(GUIDES_VIDEOS_ANCHOR)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      pendingGuidesScroll.current = true
      setRegionId(regions[0].id)
    }
  }

  return { region, goHome, selectRegion: setRegionId, goToGuidesAndVideos }
}
