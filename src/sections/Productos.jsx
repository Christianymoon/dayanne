import { Link } from 'react-router-dom'
import ListaProductos from '../components/ListaProductos'

export default function Productos() {
  return (
    <section id="productos" className="bg-marfil pt-10 pb-20 lg:pt-16 lg:pb-32">
      <div className="contenedor">
        <h2 className="titulo-seccion">Productos destacados</h2>
        <ListaProductos limite={1} titulo="h3" />
        <Link to="/tienda" className="boton mt-10 w-full bg-onix text-marfil hover:bg-grafito sm:w-auto lg:mt-14">
          Ver más
          <span className="sr-only"> productos en la tienda</span>
        </Link>
      </div>
    </section>
  )
}
