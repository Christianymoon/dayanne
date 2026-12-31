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
      {/* La foto es vertical: en pantallas anchas va al centro y los lados se llenan con la misma foto desenfocada. */}
      <Foto
        nombre="portada"
        alt=""
        sizes="480px"
        className="absolute inset-0 -z-20 hidden h-full scale-110 object-top blur-xl brightness-75 lg:block"
      />
      <Foto
        nombre="portada"
        alt="Bolsa de piel color crema con relieve floral sobre una piedra con musgo, en un jardín con agaves y helechos"
        prioritaria
        sizes="(min-width: 1024px) 92vh, (min-width: 640px) 100vw, 125vw"
        className="absolute inset-0 -z-10 h-full lg:mx-auto lg:w-[92svh] lg:object-[50%_42%] lg:mask-x-from-65% lg:mask-x-to-100%"
      />
      {/* Oscurece la foto arriba y abajo para que se lean el logotipo y la frase. */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-onix/90 to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-onix via-onix/70 to-transparent" />

      <div className="contenedor pb-6 lg:pb-10">
        <h1 className="mx-auto max-w-3xl text-4xl leading-[1.1] font-semibold sm:text-5xl lg:text-6xl">
          Bolsas de piel genuina, hechas a mano
        </h1>
        <p className="mx-auto mt-3 max-w-md text-base font-normal lg:text-lg">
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
