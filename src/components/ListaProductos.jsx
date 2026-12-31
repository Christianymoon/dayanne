import EnlaceWhatsApp from './EnlaceWhatsApp'
import Pendiente from './Pendiente'
import Placeholder from './Placeholder'
import { mensajes } from '../config/sitio'
import { useProducts } from '../hooks/useProduct'

// WooCommerce envía los textos con HTML; aquí solo se usa su contenido.
const textoPlano = (html) => new DOMParser().parseFromString(html ?? '', 'text/html').body.textContent.trim()

// WooCommerce envía los precios sin decimales: "42000" con 2 decimales son $420.
const formatearPrecio = (cantidad, { currency_code, currency_minor_unit }) =>
  new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: currency_code,
    trailingZeroDisplay: 'stripIfInteger',
  }).format(Number(cantidad) / 10 ** currency_minor_unit)

function Precio({ prices, enOferta }) {
  // Un producto sin precio llega vacío o en cero: no se muestra.
  if (!Number(prices.price)) return null

  return (
    <p className="mt-2 font-normal">
      {prices.price_range && 'Desde '}
      {formatearPrecio(prices.price, prices)} {prices.currency_code}
      {enOferta && !prices.price_range && (
        <>
          <span className="sr-only">, antes </span>
          <s className="ml-3 font-light">{formatearPrecio(prices.regular_price, prices)}</s>
        </>
      )}
    </p>
  )
}

const filaUnica = 'col-span-2 md:grid md:grid-cols-2 md:items-center md:gap-12 lg:gap-20'

function Producto({ producto, unico, titulo: Titulo, className }) {
  const nombre = textoPlano(producto.name)
  const descripcion = textoPlano(producto.short_description || producto.description)
  const imagen = producto.images[0]

  return (
    <li className={`group flex flex-col ${unico ? filaUnica : className}`}>
      <div className="overflow-hidden">
        {imagen ? (
          <img
            src={imagen.src}
            srcSet={imagen.srcset || undefined}
            sizes={unico ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
            alt={imagen.alt || nombre}
            loading="lazy"
            className="aspect-4/5 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
          />
        ) : (
          <Placeholder titulo="Foto pendiente" detalle={nombre} className="aspect-4/5" />
        )}
      </div>
      <div className="flex flex-1 flex-col">
        <Titulo className={`mt-4 leading-tight font-semibold ${unico ? 'text-4xl lg:text-5xl' : 'text-2xl sm:text-3xl'}`}>
          {nombre}
        </Titulo>
        <div className={`mt-1.5 text-base leading-snug sm:text-lg sm:leading-snug ${unico ? 'max-w-lg' : ''}`}>
          {descripcion || <Pendiente>Descripción pendiente</Pendiente>}
        </div>
        <Precio prices={producto.prices} enOferta={producto.on_sale} />
        <EnlaceWhatsApp
          mensaje={mensajes.producto(nombre)}
          aria-label={`Consultar ${nombre} por WhatsApp`}
          className="mt-auto inline-flex min-h-12 items-center gap-2 self-start pt-2 text-base font-normal underline decoration-dorado underline-offset-8 transition-[text-underline-offset] duration-300 hover:underline-offset-4"
        >
          Consultar
        </EnlaceWhatsApp>
      </div>
    </li>
  )
}

const cuadricula = 'mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:mt-14 lg:gap-y-16'

function Cargando({ unico }) {
  const bloque = 'aspect-4/5 bg-arena/40 motion-safe:animate-pulse'

  return (
    <div role="status" className={`${cuadricula} ${unico ? '' : 'lg:grid-cols-3'}`}>
      <span className="sr-only">Cargando productos</span>
      {unico ? (
        <div className={filaUnica}>
          <div className={bloque} />
        </div>
      ) : (
        [0, 1, 2].map((i) => <div key={i} className={`${bloque} ${i === 0 ? 'col-span-2 lg:col-span-1' : ''}`} />)
      )}
    </div>
  )
}

function Aviso({ children }) {
  return (
    <div className="mt-10 border-y border-grafito/25 py-10 lg:mt-14">
      <p className="max-w-xl text-xl">{children}</p>
      <EnlaceWhatsApp mensaje={mensajes.general} className="boton mt-6 bg-onix text-marfil hover:bg-grafito">
        Escribir por WhatsApp
      </EnlaceWhatsApp>
    </div>
  )
}

// limite: cuántos productos mostrar (todos si se omite). titulo: nivel del encabezado de cada producto.
export default function ListaProductos({ limite, titulo = 'h2' }) {
  const { products, error, loading } = useProducts()

  if (loading) return <Cargando unico={limite === 1} />
  if (error) return <Aviso>No pudimos cargar los productos. Escríbenos y te enviamos los modelos disponibles.</Aviso>
  if (!products.length) return <Aviso>Pronto publicaremos nuestros modelos. Escríbenos y te contamos cuáles hay disponibles.</Aviso>

  const visibles = products.slice(0, limite)
  const columnas = { 1: '', 2: '', 4: 'lg:grid-cols-4' }[visibles.length] ?? 'lg:grid-cols-3'

  return (
    <ul className={`${cuadricula} ${columnas}`}>
      {visibles.map((producto, i) => (
        <Producto
          key={producto.id}
          producto={producto}
          titulo={titulo}
          unico={visibles.length === 1}
          // En dos columnas, si el total es impar, el primero ocupa todo el ancho.
          className={i === 0 && visibles.length % 2 ? 'col-span-2 lg:col-span-1' : ''}
        />
      ))}
    </ul>
  )
}
