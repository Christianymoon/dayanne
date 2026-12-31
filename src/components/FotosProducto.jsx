import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const flecha =
  'absolute top-1/2 hidden size-11 -translate-y-1/2 cursor-pointer place-items-center bg-marfil/85 text-onix transition-colors duration-300 hover:bg-marfil pointer-fine:grid'

// Fotos de un producto. Con varias, se deslizan con el dedo, las flechas o el teclado.
export default function FotosProducto({ imagenes, nombre, sizes, className = '' }) {
  const carril = useRef(null)
  const [actual, setActual] = useState(0)
  const total = imagenes.length

  const fotos = imagenes.map((imagen, i) => (
    <div key={imagen.id} className="w-full shrink-0 snap-center snap-always overflow-hidden">
      <img
        src={imagen.src}
        srcSet={imagen.srcset || undefined}
        sizes={sizes}
        alt={i === 0 ? imagen.alt || nombre : `${imagen.alt || nombre}, foto ${i + 1} de ${total}`}
        loading="lazy"
        draggable="false"
        className={`aspect-4/5 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none ${className}`}
      />
    </div>
  ))

  if (total === 1) return fotos

  // Después de la última vuelve a la primera, y al revés.
  const mover = (paso) => {
    const destino = (actual + paso + total) % total
    carril.current.scrollTo({ left: carril.current.children[destino].offsetLeft })
  }

  return (
    <div role="group" aria-label={`Fotos de ${nombre}`} className="relative">
      <div
        ref={carril}
        tabIndex={0}
        role="region"
        aria-label={`Foto ${actual + 1} de ${total}`}
        onScroll={({ currentTarget: c }) => setActual(Math.round(c.scrollLeft / c.clientWidth))}
        className="flex gap-1 snap-x snap-mandatory overflow-x-auto overscroll-x-contain -outline-offset-2 [scrollbar-width:none] motion-safe:scroll-smooth [&::-webkit-scrollbar]:hidden"
      >
        {fotos}
      </div>
      <button type="button" aria-label={`Foto anterior de ${nombre}`} onClick={() => mover(-1)} className={`${flecha} left-0`}>
        <ChevronLeft aria-hidden="true" size={22} strokeWidth={1.5} />
      </button>
      <button type="button" aria-label={`Foto siguiente de ${nombre}`} onClick={() => mover(1)} className={`${flecha} right-0`}>
        <ChevronRight aria-hidden="true" size={22} strokeWidth={1.5} />
      </button>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center">
        <div className="flex gap-1.5 rounded-full bg-marfil/85 px-2.5 py-2">
          {imagenes.map((imagen, i) => (
            <span
              key={imagen.id}
              className={`size-1.5 rounded-full transition-colors duration-300 ${i === actual ? 'bg-onix' : 'bg-onix/30'}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
