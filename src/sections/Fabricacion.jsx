import Foto from '../components/Foto'
import Pendiente from '../components/Pendiente'
import { caracteristicas } from '../data/fabricacion'

export default function Fabricacion() {
  return (
    <section id="fabricacion" className="bg-grafito py-20 text-marfil lg:py-32">
      <div className="contenedor">
        <div className="grid gap-x-12 gap-y-5 lg:grid-cols-2 lg:items-end">
          <h2 className="titulo-seccion">Del taller a tus manos</h2>
          <p className="max-w-lg text-xl text-arena">
            Fabricamos nuestras propias bolsas. Así cuidamos los acabados y la calidad de cada pieza.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:mt-16 lg:grid-cols-4">
          <Foto
            nombre="proceso-1"
            alt="Proceso de fabricación de una bolsa Dayanne"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="col-span-2 aspect-3/2 lg:aspect-auto lg:h-full"
          />
          <Foto nombre="detalle-costado" alt="Costado de una bolsa crema: costuras, broches y relieve floral en la piel" sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-4/5" />
          <Foto nombre="proceso-2" alt="Detalle del proceso de fabricación" sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-4/5" />
        </div>

        <dl className="mt-12 grid gap-x-12 sm:grid-cols-2 lg:mt-16">
          {caracteristicas.map(({ titulo, texto }) => (
            <div key={titulo} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-arena/40 py-5">
              <dt className="font-titulo text-2xl">{titulo}</dt>
              <dd className="text-arena">{texto || <Pendiente>Información pendiente</Pendiente>}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
