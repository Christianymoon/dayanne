import EnlaceWhatsApp from '../components/EnlaceWhatsApp'
import Foto from '../components/Foto'
import Pendiente from '../components/Pendiente'
import { mensajes } from '../config/sitio'
import { nombresProvisionales, productos } from '../data/productos'

const pesos = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 })

function Producto({ producto, className }) {
  const { nombre, descripcion, precio, foto } = producto

  return (
    <li className={`group flex flex-col ${className}`}>
      <div className="overflow-hidden">
        <Foto
          nombre={foto}
          alt={`${nombre} de piel`}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="aspect-4/5 transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
        />
      </div>
      <h3 className="mt-4 text-2xl leading-tight font-semibold sm:text-3xl">{nombre}</h3>
      <div className="mt-1.5 text-base leading-snug sm:text-lg sm:leading-snug">
        {descripcion || <Pendiente>Descripción pendiente</Pendiente>}
      </div>
      {precio != null && <p className="mt-1.5 font-normal">{pesos.format(precio)} MXN</p>}
      <EnlaceWhatsApp
        mensaje={mensajes.producto(nombre)}
        aria-label={`Consultar ${nombre} por WhatsApp`}
        className="mt-auto inline-flex min-h-12 items-center gap-2 self-start pt-2 text-base font-normal underline decoration-dorado underline-offset-8 transition-[text-underline-offset] duration-300 hover:underline-offset-4"
      >
        Consultar
      </EnlaceWhatsApp>
    </li>
  )
}

// Móvil y tablet: el primero a lo ancho y el resto en dos columnas.
// Escritorio: una fila de tres y otra de cuatro.
const anchura = (i) => `${i === 0 ? 'col-span-2' : ''} ${i < 3 ? 'lg:col-span-4' : 'lg:col-span-3'}`

export default function Productos() {
  return (
    <section id="productos" className="bg-marfil pt-10 pb-20 lg:pt-16 lg:pb-32">
      <div className="contenedor">
        <h2 className="titulo-seccion">Productos destacados</h2>
        <p className="mt-4 max-w-xl text-xl">Elige el modelo que te guste y pregúntanos por WhatsApp.</p>
        {nombresProvisionales && (
          <p className="mt-4">
            <Pendiente>Nombres provisionales, por confirmar</Pendiente>
          </p>
        )}
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:mt-14 lg:grid-cols-12 lg:gap-y-16">
          {productos.map((producto, i) => (
            <Producto key={producto.foto} producto={producto} className={anchura(i)} />
          ))}
        </ul>
      </div>
    </section>
  )
}
