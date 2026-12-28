import EnlaceWhatsApp from '../components/EnlaceWhatsApp'
import { mensajes } from '../config/sitio'

export default function Mayoreo() {
  return (
    <section id="mayoreo" className="bg-arena py-20 text-onix lg:py-28">
      <div className="contenedor grid gap-8 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-16">
        <h2 className="text-5xl leading-none font-semibold sm:text-6xl lg:text-8xl">Vende Dayanne en tu negocio</h2>
        <div>
          <p className="max-w-md text-xl">
            También vendemos al mayoreo a quienes quieren revender nuestras bolsas. Escríbenos y te contamos las condiciones.
          </p>
          <EnlaceWhatsApp
            mensaje={mensajes.mayoreo}
            className="boton mt-7 w-full bg-onix text-marfil hover:bg-marfil hover:text-onix sm:w-auto"
          >
            Pedir información de mayoreo
          </EnlaceWhatsApp>
        </div>
      </div>
    </section>
  )
}
