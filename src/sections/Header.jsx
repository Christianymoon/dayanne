import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import logotipo from '../assets/marca/logotipo-arena.svg'
import EnlaceWhatsApp from '../components/EnlaceWhatsApp'
import { mensajes, navegacion } from '../config/sitio'

export default function Header() {
  const [abierto, setAbierto] = useState(false)
  const cerrar = () => setAbierto(false)
  const { pathname } = useLocation()
  const actual = (destino) => (destino === pathname ? 'page' : undefined)

  useEffect(() => {
    if (!abierto) return
    const alPulsar = (e) => e.key === 'Escape' && setAbierto(false)
    window.addEventListener('keydown', alPulsar)
    return () => window.removeEventListener('keydown', alPulsar)
  }, [abierto])

  return (
    <header className="sticky top-0 z-20 bg-onix text-marfil">
      <div className="contenedor flex h-20 items-center justify-between gap-6">
        <Link to="/" onClick={cerrar} className="shrink-0">
          <img src={logotipo} alt="Dayanne, hecho a mano, piel genuina. Ir al inicio" width="178" height="34" />
        </Link>

        <nav aria-label="Principal" className="hidden gap-8 lg:flex">
          {navegacion.map(({ texto, destino }) => (
            <Link
              key={destino}
              to={destino}
              aria-current={actual(destino)}
              className="py-3 text-base font-normal decoration-dorado underline-offset-8 transition-colors duration-300 hover:text-arena hover:underline aria-[current=page]:text-arena aria-[current=page]:underline"
            >
              {texto}
            </Link>
          ))}
        </nav>

        <EnlaceWhatsApp
          mensaje={mensajes.general}
          className="boton hidden border border-arena text-arena hover:bg-arena hover:text-onix lg:inline-flex"
        >
          Contacto
        </EnlaceWhatsApp>

        <button
          type="button"
          aria-expanded={abierto}
          aria-controls="menu-movil"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setAbierto(!abierto)}
          className="-mr-3 grid size-12 cursor-pointer place-items-center lg:hidden"
        >
          {abierto ? <X strokeWidth={1.5} /> : <Menu strokeWidth={1.5} />}
        </button>
      </div>

      <div
        id="menu-movil"
        hidden={!abierto}
        className="absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto bg-onix lg:hidden"
      >
        <nav aria-label="Menú móvil" className="contenedor flex flex-col pt-4 pb-10">
          {navegacion.map(({ texto, destino }) => (
            <Link
              key={destino}
              to={destino}
              aria-current={actual(destino)}
              onClick={cerrar}
              className="py-3 font-titulo text-4xl aria-[current=page]:text-arena"
            >
              {texto}
            </Link>
          ))}
          <EnlaceWhatsApp mensaje={mensajes.general} onClick={cerrar} className="boton mt-8 bg-arena text-onix">
            Escribir por WhatsApp
          </EnlaceWhatsApp>
        </nav>
      </div>
    </header>
  )
}
