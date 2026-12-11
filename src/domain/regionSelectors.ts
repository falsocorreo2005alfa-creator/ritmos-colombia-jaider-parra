import type { Region, RegionScore, RegionVideo } from './types'

/**
 * CAPA DE DOMINIO · Consultas sobre las regiones.
 * Las guías y videos de una región se DERIVAN de sus ritmos: así el contenido
 * se escribe una sola vez y nunca se desincroniza.
 */

export const findRegion = (regions: Region[], id: string | null): Region | null =>
  regions.find((r) => r.id === id) ?? null

export const getRegionVideos = (region: Region): RegionVideo[] =>
  region.rhythms.flatMap((rhythm) => rhythm.videos.map((video) => ({ video, rhythmName: rhythm.name })))

export const getRegionScores = (region: Region): RegionScore[] =>
  region.rhythms.flatMap((rhythm) => rhythm.scores.map((score) => ({ score, rhythmName: rhythm.name })))
