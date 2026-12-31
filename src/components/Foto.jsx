// Cada foto se convierte a WebP en varios anchos al compilar.
const archivos = import.meta.glob('../assets/fotos/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
  query: '?w=480;800;1200;1920&withoutEnlargement&format=webp&as=srcset',
})

const fotos = Object.fromEntries(
  Object.entries(archivos).map(([ruta, srcset]) => [ruta.split('/').pop().replace(/\.[^.]+$/, ''), srcset]),
)

export const existeFoto = (nombre) => nombre in fotos

// Si el archivo aún no existe, no muestra nada.
// `vertical` es el nombre de otra foto para pantallas más altas que anchas (opcional).
export default function Foto({ nombre, vertical, alt, sizes = '100vw', prioritaria = false, className = '' }) {
  const srcset = fotos[nombre]

  if (!srcset) return null

  return (
    <picture className="contents">
      {fotos[vertical] && <source media="(orientation: portrait)" srcSet={fotos[vertical]} sizes={sizes} />}
      <img
        src={srcset.split(', ').pop().split(' ')[0]}
        srcSet={srcset}
        sizes={sizes}
        alt={alt}
        loading={prioritaria ? 'eager' : 'lazy'}
        fetchPriority={prioritaria ? 'high' : 'auto'}
        className={`w-full object-cover ${className}`}
      />
    </picture>
  )
}
