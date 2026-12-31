import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, MessageCircle, X } from 'lucide-react'
import logotipoArena from '../assets/marca/logotipo-arena.svg'
import logotipoNegro from '../assets/marca/logotipo-negro.svg'
import EnlaceWhatsApp from '../components/EnlaceWhatsApp'
import { mensajes, navegacion, urlWhatsApp } from '../config/sitio'
import { useCategorias } from '../hooks/useCategorias'
import { textoPlano } from '../utils/textoPlano'

const enlaceMovil =
  'flex min-h-11 items-center font-titulo text-2xl transition-colors duration-300 hover:text-arena aria-[current=page]:text-arena'
const enlaceAncho =
  'inline-flex min-h-11 items-center text-sm font-normal decoration-dorado underline-offset-8 hover:underline aria-[current=page]:text-arena aria-[current=page]:underline'

// Móvil: menú desplegable. Desde tablet: una sola fila bajo el logotipo con colecciones y secciones.
export default function Header() {
  const [abierto, setAbierto] = useState(false)
  const [bajado, setBajado] = useState(false)
  const cerrar = () => setAbierto(false)
  const { pathname, search } = useLocation()
  const colecciones = useCategorias().map(({ name, slug }) => ({
    texto: textoPlano(name),
    destino: `/tienda?categoria=${slug}`,
  }))

  // Sobre la foto del inicio el encabezado es transparente con texto negro; al bajar o abrir el menú, negro con texto claro.
  const transparente = pathname === '/' && !bajado && !abierto

  useEffect(() => {
    const alBajar = () => setBajado(window.scrollY > 16)
    alBajar()
    window.addEventListener('scroll', alBajar, { passive: true })
    return () => window.removeEventListener('scroll', alBajar)
  }, [])

  useEffect(() => {
    if (!abierto) return
    const alPulsar = (e) => e.key === 'Escape' && setAbierto(false)
    window.addEventListener('keydown', alPulsar)
    return () => window.removeEventListener('keydown', alPulsar)
  }, [abierto])

  const enlaces = (lista, className) =>
    lista.map(({ texto, destino }) => (
      <li key={destino}>
        <Link
          to={destino}
          onClick={cerrar}
          aria-current={destino === pathname + search ? 'page' : undefined}
          className={className}
        >
          {texto}
        </Link>
      </li>
    ))

  return (
    <header
      className={`sticky top-0 z-20 transition-colors duration-300 ${transparente ? 'bg-transparent text-onix' : 'bg-onix text-marfil'}`}
    >
      <div className="grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-3 px-3 sm:px-6 lg:px-10">
        <button
          type="button"
          aria-expanded={abierto}
          aria-controls="menu"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setAbierto(!abierto)}
          className="grid size-11 cursor-pointer place-items-center transition-opacity duration-300 hover:opacity-70 md:hidden"
        >
          {abierto ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
        </button>

        <Link to="/" onClick={cerrar} className="col-start-2">
          <img src={transparente ? logotipoNegro : logotipoArena} alt="Dayanne, hecho a mano, piel genuina. Ir al inicio" width="178" height="34" />
        </Link>

        <a
          href={urlWhatsApp(mensajes.general)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contacto por WhatsApp"
          className="grid size-11 place-items-center justify-self-end transition-opacity duration-300 hover:opacity-70"
        >
          <MessageCircle aria-hidden="true" size={22} strokeWidth={1.5} />
        </a>
      </div>

      <nav aria-label="Principal" className="mx-auto hidden h-11 max-w-2xl px-6 md:block">
        <ul className="flex justify-between gap-4 whitespace-nowrap">
          {enlaces([...colecciones, ...navegacion], enlaceAncho)}
        </ul>
      </nav>

      <div hidden={!abierto} className="md:hidden">
        <div aria-hidden="true" onClick={cerrar} className="fixed inset-0 top-(--alto-header) bg-onix/60" />
        <nav
          id="menu"
          aria-label="Principal"
          className="absolute top-full left-0 h-[calc(100dvh-var(--alto-header))] w-full overflow-y-auto bg-onix px-5 pt-4 pb-10 sm:w-96 sm:px-8"
        >
          {colecciones.length > 0 && (
            <div className="mb-4 border-b border-arena/40 pb-4">
              <p id="titulo-colecciones" className="text-sm font-normal text-arena">Colecciones</p>
              <ul aria-labelledby="titulo-colecciones" className="mt-1">{enlaces(colecciones, enlaceMovil)}</ul>
            </div>
          )}
          <ul>{enlaces(navegacion, enlaceMovil)}</ul>
          <EnlaceWhatsApp mensaje={mensajes.general} onClick={cerrar} className="enlace-chico mt-6 text-arena">
            Escribir por WhatsApp
          </EnlaceWhatsApp>
        </nav>
      </div>
    </header>
  )
}
