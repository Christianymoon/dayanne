import Placeholder from './Placeholder'

// Cada foto se convierte a WebP en varios anchos al compilar.
const archivos = import.meta.glob('../assets/fotos/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
  query: '?w=480;800;1200&withoutEnlargement&format=webp&as=srcset',
})

const fotos = Object.fromEntries(
  Object.entries(archivos).map(([ruta, srcset]) => [ruta.split('/').pop().replace(/\.[^.]+$/, ''), srcset]),
)

// Muestra la foto o, si el archivo aún no existe, un placeholder que dice cuál falta.
export default function Foto({ nombre, alt, sizes = '100vw', prioritaria = false, className = '' }) {
  const srcset = fotos[nombre]

  if (!srcset) return <Placeholder titulo="Foto pendiente" detalle={nombre} className={className} />

  return (
    <img
      src={srcset.split(', ').pop().split(' ')[0]}
      srcSet={srcset}
      sizes={sizes}
      alt={alt}
      loading={prioritaria ? 'eager' : 'lazy'}
      fetchPriority={prioritaria ? 'high' : 'auto'}
      className={`w-full object-cover ${className}`}
    />
  )
}
