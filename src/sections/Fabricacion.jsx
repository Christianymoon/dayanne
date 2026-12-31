import Foto, { existeFoto } from '../components/Foto'
import { caracteristicas } from '../data/fabricacion'

// Solo se muestran las que ya están en src/assets/fotos.
const fotos = [
  { nombre: 'proceso-1', alt: 'Proceso de fabricación de una bolsa Dayanne' },
  { nombre: 'detalle-costado', alt: 'Costado de una bolsa crema: costuras, broches y relieve floral en la piel' },
  { nombre: 'proceso-2', alt: 'Detalle del proceso de fabricación' },
].filter(({ nombre }) => existeFoto(nombre))

export default function Fabricacion() {
  return (
    <section id="fabricacion" className="bg-grafito py-20 text-marfil lg:py-32">
      <div className="contenedor grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <h2 className="titulo-seccion">Del taller a tus manos</h2>
          <p className="mt-5 max-w-lg text-xl text-arena">
            Fabricamos nuestras propias bolsas. Así cuidamos los acabados y la calidad de cada pieza.
          </p>
          <dl className="mt-10 border-b border-arena/40 lg:mt-14">
            {caracteristicas.map(({ titulo, texto }) => (
              <div key={titulo} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-arena/40 py-5">
                <dt className="font-titulo text-2xl">{titulo}</dt>
                <dd className="text-arena">{texto}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          {fotos.map(({ nombre, alt }, i) => {
            // Si el total es impar, la primera ocupa todo el ancho.
            const ancha = i === 0 && fotos.length % 2 === 1
            return (
              <Foto
                key={nombre}
                nombre={nombre}
                alt={alt}
                sizes={ancha ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'}
                className={ancha ? `col-span-2 ${fotos.length === 1 ? 'aspect-4/5' : 'aspect-3/2'}` : 'aspect-4/5'}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}
