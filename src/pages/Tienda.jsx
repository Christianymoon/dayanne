import ListaProductos from '../components/ListaProductos'

export default function Tienda() {
  return (
    <section className="min-h-[70svh] pt-12 pb-20 lg:pt-20 lg:pb-32">
      <div className="contenedor">
        <h1 className="titulo-seccion">Tienda</h1>
        <p className="mt-4 max-w-xl text-xl">Elige el modelo que te guste y pregúntanos por WhatsApp.</p>
        <ListaProductos conFiltro />
      </div>
    </section>
  )
}
