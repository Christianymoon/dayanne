import { useState } from 'react'
import { Link } from 'react-router-dom'
import EnlaceWhatsApp from '../components/EnlaceWhatsApp'
import Foto from '../components/Foto'
import { mensajes } from '../config/sitio'
import { usePortada } from '../hooks/usePortada'

// Foto incluida en la página, por si WordPress no responde.
function PortadaDeRespaldo() {
  return (
    // En horizontal se ven los tres bolsos; en vertical, solo el del centro.
    <Foto
      nombre="portada"
      vertical="portada-vertical"
      alt="Bolsas de piel con relieve floral sobre la arena de una playa, con el mar al fondo"
      prioritaria
      sizes="(orientation: portrait) max(100vw, 43vh), max(100vw, 178vh)"
      className="absolute inset-0 -z-10 h-full object-bottom portrait:object-[50%_69%]"
    />
  )
}

// Una foto horizontal llena la pantalla. Una vertical se ve completa, para no cortar el bolso,
// y alrededor se prolonga su fondo: la parte de arriba de la misma foto, ampliada y desenfocada.
function PortadaDeWordPress({ foto, alFallar }) {
  const { alt, ...imagen } = foto

  if (foto.width > foto.height) {
    return (
      <img {...imagen} alt={alt} sizes="max(100vw, 178vh)" fetchPriority="high" onError={alFallar} className="absolute inset-0 -z-10 size-full object-cover" />
    )
  }

  return (
    <>
      <img {...imagen} alt="" sizes="300px" className="absolute -top-20 left-0 -z-20 size-full origin-top scale-250 object-cover object-top blur-xl" />
      <img
        {...imagen}
        alt={alt}
        sizes="(orientation: portrait) 100vw, 75vh"
        fetchPriority="high"
        onError={alFallar}
        className="absolute left-1/2 -z-10 h-full w-auto max-w-none -translate-x-1/2 landscape:top-0 landscape:mask-x-from-80% landscape:mask-x-to-100% portrait:top-[45%] portrait:h-auto portrait:w-full portrait:-translate-y-1/2 portrait:mask-y-from-85% portrait:mask-y-to-100%"
      />
    </>
  )
}

// Ocupa toda la pantalla, también por debajo del encabezado transparente.
export default function Hero() {
  const portada = usePortada()
  const [fallo, setFallo] = useState(false)

  return (
    <section
      id="inicio"
      className="relative isolate -mt-(--alto-header) flex h-svh min-h-128 flex-col justify-end overflow-hidden bg-marfil text-center text-marfil"
    >
      {portada && !fallo && <PortadaDeWordPress foto={portada} alFallar={() => setFallo(true)} />}
      {(portada === null || fallo) && <PortadaDeRespaldo />}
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
