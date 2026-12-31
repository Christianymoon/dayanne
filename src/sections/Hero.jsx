import { Link } from 'react-router-dom'
import EnlaceWhatsApp from '../components/EnlaceWhatsApp'
import Foto from '../components/Foto'
import { mensajes } from '../config/sitio'

export default function Hero() {
  return (
    <section id="inicio" className="bg-onix text-marfil lg:grid lg:min-h-[calc(100svh-5rem)] lg:grid-cols-2">
      <div className="flex flex-col justify-center px-5 pt-8 pb-10 sm:px-8 lg:py-16 lg:pr-16 lg:pl-[max(3rem,calc((100vw-80rem)/2+3rem))]">
        <h1 className="text-5xl leading-[1.08] font-semibold sm:text-6xl xl:text-7xl">
          Bolsas de piel genuina, hechas a mano
        </h1>
        <p className="mt-6 max-w-md text-xl text-arena">
          Somos una marca mexicana con fabricación propia. Cada pieza es única y cuida hasta el último detalle.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link to="/tienda" className="boton bg-arena text-onix hover:bg-marfil">
            Ir a la tienda
          </Link>
          <EnlaceWhatsApp
            mensaje={mensajes.general}
            className="boton border border-arena text-arena hover:bg-arena hover:text-onix"
          >
            Escribir por WhatsApp
          </EnlaceWhatsApp>
        </div>
      </div>
      <div className="relative">
        <Foto
          nombre="portada"
          alt="Bolsa de piel color crema con relieve floral, asas redondas y herrajes plateados"
          prioritaria
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="aspect-4/5 sm:aspect-square lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
        />
      </div>
    </section>
  )
}
