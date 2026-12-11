/**
 * CAPA DE DOMINIO · Utilidades de YouTube (funciones puras, sin React).
 *
 * Aceptan los formatos de enlace habituales:
 *   https://youtu.be/ID?si=…   https://www.youtube.com/watch?v=ID
 *   https://www.youtube.com/embed/ID   https://www.youtube.com/shorts/ID
 */

const ID_PATTERN = /^[\w-]{11}$/

/** Devuelve el ID de 11 caracteres o `null` si la URL no es de un video de YouTube. */
export function getYoutubeId(url: string): string | null {
  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    return null
  }
  const host = parsed.hostname.replace(/^www\./, '')
  let id: string | null = null

  if (host === 'youtu.be') {
    id = parsed.pathname.slice(1)
  } else if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
    id = parsed.searchParams.get('v') ?? parsed.pathname.match(/^\/(?:embed|shorts)\/([^/?]+)/)?.[1] ?? null
  }
  return id && ID_PATTERN.test(id) ? id : null
}

/** URL del reproductor integrado (dominio sin cookies de seguimiento). */
export const youtubeEmbedUrl = (id: string, autoplay = false): string =>
  `https://www.youtube-nocookie.com/embed/${id}?rel=0${autoplay ? '&autoplay=1' : ''}`

/** Miniatura oficial del video. */
export const youtubeThumbnailUrl = (id: string): string => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`

/** Enlace para verlo directamente en YouTube. */
export const youtubeWatchUrl = (id: string): string => `https://www.youtube.com/watch?v=${id}`
