import { apiFetch } from './client'
import { rutaLocal } from '../utils/rutaLocal'

// Página de WordPress cuya imagen destacada es la foto del hero.
const PAGINA = 'fotografia-de-inicio'

// Devuelve null si la página no existe, no está publicada o no tiene imagen destacada.
export async function obtenerPortada(options) {
  const [pagina] = await apiFetch(
    `wp-json/wp/v2/pages?slug=${PAGINA}&_embed=wp:featuredmedia&_fields=_links,_embedded`,
    options,
  )
  const foto = pagina?._embedded?.['wp:featuredmedia']?.[0]
  if (!foto?.source_url) return null

  const { width, height, sizes = {} } = foto.media_details
  // Solo los tamaños con la misma proporción que la original; los demás están recortados.
  const anchos = new Map(
    Object.values(sizes)
      .filter((t) => Math.abs(t.width / t.height - width / height) < 0.02)
      .map((t) => [t.width, rutaLocal(t.source_url)]),
  )

  return {
    src: rutaLocal(foto.source_url),
    srcSet: [...anchos].map(([ancho, url]) => `${url} ${ancho}w`).join(', ') || undefined,
    alt: foto.alt_text || 'Bolsa de piel Dayanne',
    width,
    height,
  }
}
