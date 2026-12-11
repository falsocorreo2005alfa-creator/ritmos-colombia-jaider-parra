/**
 * CAPA DE DATOS · Piezas del mapa interactivo. `box` = [x0, y0, x1, y1] de cada pieza dentro del
 * lienzo original (1400x2000) de los PNG de regiones; así encajan sin ajustes.
 * Para sumar una región: agrega su pieza aquí con el mismo id que en regions.ts.
 * El orden es el apilado (la última queda encima).
 */
export interface MapLayer {
  id: string
  label: string
  src: string
  box: [number, number, number, number]
  color: string
}

export const MAP_BOUNDS = { x: 300, y: 415, w: 851, h: 1094 }

export const MAP_LAYERS: MapLayer[] = [
  { id: 'amazonia', label: 'Región Amazonía', src: '/images/mapas/mapa-amazonia.webp', box: [410, 1021, 1151, 1509], color: '#D9D2CC' },
  { id: 'orinoquia', label: 'Región Orinoquía', src: '/images/mapas/mapa-orinoquia.webp', box: [702, 788, 1116, 1108], color: '#F21B07' },
  { id: 'pacifica', label: 'Región Pacífico', src: '/images/mapas/mapa-pacifica.webp', box: [300, 681, 568, 1265], color: '#307B8C' },
  { id: 'caribe', label: 'Región Caribe', src: '/images/mapas/mapa-caribe.webp', box: [452, 415, 849, 772], color: '#D9B855' },
  { id: 'andina', label: 'Región Andina', src: '/images/mapas/mapa-andina.webp', box: [393, 624, 825, 1275], color: '#BF907E' },
]
