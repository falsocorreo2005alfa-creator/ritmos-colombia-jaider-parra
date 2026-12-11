import { useEffect, useRef } from 'react'
import type { MapLayer } from '../data/mapLayers'

interface Bounds { x: number; y: number; w: number; h: number }
interface Pixels { ctx: CanvasRenderingContext2D; w: number; h: number }

/** Por debajo de este valor de opacidad (0–255) se considera «fuera» de la pieza. */
const ALPHA_THRESHOLD = 40

/**
 * CAPA DE APLICACIÓN · Detecta sobre qué pieza del mapa está el puntero.
 *
 * Las piezas son imágenes rectangulares con fondo transparente y sus cajas se
 * solapan, así que no basta con el evento del navegador: se lee la opacidad del
 * píxel exacto de cada imagen (de arriba hacia abajo) para saber cuál se toca.
 *
 * @returns `containerRef` para el contenedor del mapa y `layerAt(clientX, clientY)`.
 */
export function useLayerHitTest(layers: MapLayer[], bounds: Bounds) {
  const containerRef = useRef<HTMLDivElement>(null)
  const pixels = useRef<Record<string, Pixels>>({})

  useEffect(() => {
    let alive = true
    for (const layer of layers) {
      const img = new Image()
      img.onload = () => {
        if (!alive) return
        const canvas = document.createElement('canvas')
        canvas.width = img.naturalWidth
        canvas.height = img.naturalHeight
        const ctx = canvas.getContext('2d', { willReadFrequently: true })
        if (!ctx) return
        ctx.drawImage(img, 0, 0)
        pixels.current[layer.id] = { ctx, w: canvas.width, h: canvas.height }
      }
      img.src = layer.src
    }
    return () => { alive = false }
  }, [layers])

  const layerAt = (clientX: number, clientY: number): MapLayer | null => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return null
    // Posición del puntero en las coordenadas del lienzo original de las piezas.
    const ux = bounds.x + ((clientX - rect.left) / rect.width) * bounds.w
    const uy = bounds.y + ((clientY - rect.top) / rect.height) * bounds.h

    for (let i = layers.length - 1; i >= 0; i--) {
      const layer = layers[i]
      const [x0, y0, x1, y1] = layer.box
      const p = pixels.current[layer.id]
      if (!p || ux < x0 || ux >= x1 || uy < y0 || uy >= y1) continue
      const px = Math.floor(((ux - x0) / (x1 - x0)) * p.w)
      const py = Math.floor(((uy - y0) / (y1 - y0)) * p.h)
      if (p.ctx.getImageData(px, py, 1, 1).data[3] > ALPHA_THRESHOLD) return layer
    }
    return null
  }

  return { containerRef, layerAt }
}
