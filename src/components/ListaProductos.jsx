import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import EnlaceWhatsApp from './EnlaceWhatsApp'
import FotosProducto from './FotosProducto'
import Placeholder from './Placeholder'
import { mensajes } from '../config/sitio'
import { useProducts } from '../hooks/useProduct'
import { useVariacion } from '../hooks/useVariacion'
import { textoPlano } from '../utils/textoPlano'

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

// Estado del inventario marcado en WooCommerce. Un producto por pedido también llega con is_in_stock.
const estatus = ({ is_in_stock, is_on_backorder }) => {
  if (!is_in_stock) return 'Agotado'
  return is_on_backorder ? 'Por pedido' : 'Disponible'
}

// Reserva siempre cuatro líneas; si el texto no cabe, «Leer más» lo muestra completo.
function Descripcion({ texto, nombre }) {
  const parrafo = useRef(null)
  const [abierta, setAbierta] = useState(false)
  const [cortada, setCortada] = useState(false)

  useEffect(() => {
    if (abierta) return
    const observador = new ResizeObserver(([{ target }]) => setCortada(target.scrollHeight > target.clientHeight + 1))
    observador.observe(parrafo.current)
    return () => observador.disconnect()
  }, [abierta, texto])

  return (
    <>
      <p ref={parrafo} className={`min-h-[4lh] ${abierta ? '' : 'line-clamp-4'}`}>
        {texto}
      </p>
      <div className="min-h-11">
        {cortada && (
          <button
            type="button"
            aria-expanded={abierta}
            aria-label={`${abierta ? 'Leer menos' : 'Leer más'} sobre ${nombre}`}
            onClick={() => setAbierta(!abierta)}
            className="min-h-11 cursor-pointer text-base font-normal decoration-dorado underline-offset-4 hover:underline"
          >
            {abierta ? 'Leer menos' : 'Leer más'}
          </button>
        )}
      </div>
    </>
  )
}

const filaUnica = 'col-span-2 md:grid md:grid-cols-2 md:items-center md:gap-12 lg:gap-20'

// Opciones de un producto variable (color, tamaño...), debajo de la foto.
function Opciones({ atributos, eleccion, alElegir, producto }) {
  return atributos.map(({ nombre, opciones }) => (
    <div key={nombre} role="group" aria-label={`${textoPlano(nombre)} de ${producto}`} className="mt-3">
      <p className="text-sm font-normal">{textoPlano(nombre)}</p>
      <div className="mt-1.5 flex flex-wrap gap-2">
        {opciones.map(({ slug, name }) => (
          <button
            key={slug}
            type="button"
            aria-pressed={eleccion[nombre] === slug}
            onClick={() => alElegir(nombre, slug)}
            className="min-h-11 min-w-11 cursor-pointer border border-grafito/30 px-3.5 text-base font-normal transition-colors duration-300 hover:border-onix aria-pressed:border-onix aria-pressed:bg-onix aria-pressed:text-marfil"
          >
            {textoPlano(name)}
          </button>
        ))}
      </div>
    </div>
  ))
}

function Producto({ producto, unico, titulo: Titulo, className }) {
  // actual: el producto o, si tiene variaciones, la que está elegida.
  const { atributos, eleccion, elegir, actual, detalle } = useVariacion(producto)
  const nombre = textoPlano(producto.name)
  const modelo = detalle ? `${nombre} (${textoPlano(detalle)})` : nombre
  const descripcion = textoPlano(actual.short_description || actual.description)

  return (
    <li className={`group flex flex-col ${unico ? filaUnica : className}`}>
      <div className="min-w-0">
        {actual.images.length ? (
          <FotosProducto
            // Al cambiar de fotos, el deslizador vuelve a la primera.
            key={actual.images.map(({ id }) => id).join()}
            imagenes={actual.images}
            nombre={modelo}
            sizes={unico ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
            className={actual.is_in_stock ? '' : 'opacity-50'}
          />
        ) : (
          <Placeholder className="aspect-4/5" />
        )}
        <Opciones atributos={atributos} eleccion={eleccion} alElegir={elegir} producto={nombre} />
      </div>
      <div className="flex flex-1 flex-col">
        <Titulo className={`mt-4 leading-tight font-semibold ${unico ? 'text-4xl lg:text-5xl' : 'text-2xl sm:text-3xl'}`}>
          {nombre}
        </Titulo>
        <div className={`mt-1.5 text-base leading-snug sm:text-lg sm:leading-snug ${unico ? 'max-w-lg' : ''}`}>
          <Descripcion key={descripcion} texto={descripcion} nombre={nombre} />
        </div>
        <div aria-live="polite">
          <Precio prices={actual.prices} enOferta={actual.on_sale} />
          <p className="mt-1 text-base font-normal">{estatus(actual)}</p>
        </div>
        <EnlaceWhatsApp
          mensaje={mensajes.producto(modelo)}
          aria-label={`Consultar ${modelo} por WhatsApp`}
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

// Categorías que tienen al menos un producto, sin repetir y en orden alfabético.
const obtenerCategorias = (productos) => {
  const nombres = new Map(productos.flatMap((p) => p.categories.map((c) => [c.slug, textoPlano(c.name)])))
  return [...nombres]
    .map(([slug, nombre]) => ({ slug, nombre }))
    .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))
}

function Filtro({ categorias, activa, alElegir }) {
  return (
    <div
      role="group"
      aria-label="Filtrar por categoría"
      className="mt-8 flex min-h-13 flex-wrap gap-x-8 border-b border-grafito/25 lg:mt-12"
    >
      {[{ slug: null, nombre: 'Todos' }, ...categorias].map(({ slug, nombre }) => (
        <button
          key={slug ?? 'todos'}
          type="button"
          aria-pressed={slug === activa}
          onClick={() => alElegir(slug)}
          className="-mb-px min-h-13 cursor-pointer border-b-2 border-transparent text-lg font-normal transition-colors duration-300 hover:border-grafito/40 aria-pressed:border-dorado"
        >
          {nombre}
        </button>
      ))}
    </div>
  )
}

// limite: cuántos productos mostrar (todos si se omite). titulo: nivel del encabezado de cada producto.
// conFiltro: muestra las categorías arriba de los productos. La elegida va en la dirección: /tienda?categoria=dama
export default function ListaProductos({ limite, titulo = 'h2', conFiltro = false }) {
  const { products, error, loading } = useProducts()
  const [parametros, setParametros] = useSearchParams()

  if (loading) return <Cargando unico={limite === 1} />
  if (error) return <Aviso>No pudimos cargar los productos. Escríbenos y te enviamos los modelos disponibles.</Aviso>
  if (!products.length) return <Aviso>Pronto publicaremos nuestros modelos. Escríbenos y te contamos cuáles hay disponibles.</Aviso>

  const categorias = conFiltro ? obtenerCategorias(products) : []
  // Una categoría que no existe se trata como «Todos».
  const activa = categorias.find((c) => c.slug === parametros.get('categoria'))?.slug ?? null
  const elegir = (slug) =>
    setParametros(slug ? { categoria: slug } : {}, { replace: true, state: { mantenerPosicion: true } })

  const filtrados = activa ? products.filter((p) => p.categories.some((c) => c.slug === activa)) : products
  const visibles = filtrados.slice(0, limite)
  const columnas = { 1: '', 2: '', 4: 'lg:grid-cols-4' }[visibles.length] ?? 'lg:grid-cols-3'

  return (
    <>
      {conFiltro && <Filtro categorias={categorias} activa={activa} alElegir={elegir} />}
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
    </>
  )
}
