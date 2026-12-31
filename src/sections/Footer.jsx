import { useRef } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/marca/logo-arena.svg'
import EnlaceWhatsApp from '../components/EnlaceWhatsApp'
import Pendiente from '../components/Pendiente'
import { mensajes, navegacion, sitio, urlInstagram } from '../config/sitio'

const enlace = 'inline-flex min-h-11 items-center decoration-dorado underline-offset-8 hover:underline'

export default function Footer() {
  const aviso = useRef(null)

  return (
    <footer id="contacto" className="bg-onix pt-20 pb-8 text-marfil lg:pt-28">
      <div className="contenedor">
        <div className="grid gap-14 lg:grid-cols-[2fr_1fr_1fr] lg:gap-12">
          <div>
            <h2 className="titulo-seccion">Hablemos</h2>
            <p className="mt-4 max-w-md text-xl text-arena">Cuéntanos qué buscas y te ayudamos a encontrar tu bolsa.</p>
            <EnlaceWhatsApp
              mensaje={mensajes.general}
              className="boton mt-8 w-full bg-arena text-onix hover:bg-marfil sm:w-auto"
            >
              Escribir por WhatsApp
            </EnlaceWhatsApp>
          </div>

          <nav aria-label="Secundaria">
            <h3 className="text-2xl text-arena">Secciones</h3>
            <ul className="mt-2">
              {navegacion.map(({ texto, destino }) => (
                <li key={destino}>
                  <Link to={destino} className={enlace}>{texto}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-2xl text-arena">Encuéntranos</h3>
            <ul className="mt-2 space-y-2">
              <li>
                {sitio.instagram ? (
                  <a
                    href={urlInstagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={enlace}
                  >
                    Instagram: @{sitio.instagram}
                  </a>
                ) : (
                  <Pendiente>Instagram pendiente</Pendiente>
                )}
              </li>
              {sitio.informacionComercial.length ? (
                sitio.informacionComercial.map((linea) => <li key={linea}>{linea}</li>)
              ) : (
                <li><Pendiente>Información comercial pendiente</Pendiente></li>
              )}
            </ul>
          </div>
        </div>

        <div aria-hidden="true" className="costura mt-16" />
        <div className="mt-8 flex flex-col items-center justify-between gap-6 sm:flex-row">
          <img src={logo} alt="Dayanne, hecho a mano, piel genuina" width="200" height="108" loading="lazy" />
          <button type="button" onClick={() => aviso.current.showModal()} className={`${enlace} cursor-pointer text-base`}>
            Aviso de privacidad
          </button>
        </div>
      </div>

      <dialog
        ref={aviso}
        aria-labelledby="titulo-aviso"
        className="m-auto max-h-[85dvh] w-[min(40rem,calc(100%-2.5rem))] overflow-y-auto bg-marfil p-6 text-grafito backdrop:bg-onix/80 sm:p-10"
      >
        <h2 id="titulo-aviso" className="text-4xl font-semibold">Aviso de privacidad</h2>
        <div className="mt-5 space-y-4">
          {sitio.avisoPrivacidad.length ? (
            sitio.avisoPrivacidad.map((parrafo) => <p key={parrafo}>{parrafo}</p>)
          ) : (
            <Pendiente>Texto legal pendiente de la propietaria</Pendiente>
          )}
        </div>
        <form method="dialog" className="mt-8">
          <button className="boton cursor-pointer bg-onix text-marfil hover:bg-grafito">Cerrar</button>
        </form>
      </dialog>
    </footer>
  )
}
