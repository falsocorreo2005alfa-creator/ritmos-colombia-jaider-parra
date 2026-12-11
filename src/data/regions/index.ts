import type { Region } from '../../domain/types'
import { andina } from './andina'
import { caribe } from './caribe'
import { orinoquia } from './orinoquia'
import { pacifica } from './pacifica'

/**
 * CAPA DE DATOS · Regiones disponibles, en el orden en que se muestran.
 * Para añadir una región: crea su archivo (copia uno existente), agrégala aquí
 * y suma su pieza en `../mapLayers.ts` si quieres que aparezca en el mapa.
 */
export const regions: Region[] = [andina, caribe, pacifica, orinoquia]
