import { Link } from 'react-router-dom'
import EnlaceWhatsApp from '../components/EnlaceWhatsApp'
import Foto from '../components/Foto'
import { mensajes } from '../config/sitio'

// Ocupa toda la pantalla, también por debajo del encabezado transparente.
export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate -mt-(--alto-header) flex h-svh min-h-128 flex-col justify-end overflow-hidden bg-onix text-center text-marfil"
    >
      {/* En horizontal se ven los tres bolsos; en vertical, solo el del centro. */}
      <Foto
        nombre="portada"
        vertical="portada-vertical"
        alt="Bolsas de piel con relieve floral sobre la arena de una playa, con el mar al fondo"
        prioritaria
        sizes="(orientation: portrait) max(100vw, 43vh), max(100vw, 178vh)"
        className="absolute inset-0 -z-10 h-full object-bottom portrait:object-[50%_69%]"
      />
      {/* Oscurece la parte baja para que se lea la frase. */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-88 bg-linear-to-t from-onix via-onix/65 to-transparent md:h-80" />

      <div className="contenedor pb-6">
        <h1 className="mx-auto max-w-3xl text-4xl leading-[1.1] font-semibold sm:text-5xl lg:max-w-none">
          Bolsas de piel genuina, hechas a mano
        </h1>
        <p className="mx-auto mt-3 max-w-md text-base font-normal lg:mt-2 lg:max-w-none lg:text-lg">
          Somos una marca mexicana de León, Guanajuato, con fabricación propia.
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-x-8">
          <Link to="/tienda" className="enlace-chico">
            Ir a la tienda
          </Link>
          <EnlaceWhatsApp mensaje={mensajes.general} className="enlace-chico">
            Escribir por WhatsApp
          </EnlaceWhatsApp>
        </div>
      </div>
    </section>
  )
}
