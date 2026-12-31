import { useEffect, useRef } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import Header from './sections/Header'
import Footer from './sections/Footer'
import Inicio from './pages/Inicio'
import Tienda from './pages/Tienda'

const titulos = {
  '/': 'Dayanne | Bolsas de piel genuina hechas a mano',
  '/tienda': 'Tienda | Dayanne',
}

export default function App() {
  const { pathname, hash, key, state } = useLocation()
  const tipo = useNavigationType()
  const anterior = useRef(pathname)

  useEffect(() => {
    document.title = titulos[pathname] ?? titulos['/']
  }, [pathname])

  // Lleva a la sección del enlace o al inicio de la página.
  // Con «atrás» y «adelante» (POP) el navegador recupera la posición por su cuenta.
  useEffect(() => {
    // Dentro de la misma página se desliza; al venir de otra, salta directo a la sección.
    const behavior = anterior.current === pathname ? 'auto' : 'instant'
    anterior.current = pathname

    // El filtro de la tienda cambia la dirección sin mover la página.
    if (state?.mantenerPosicion) return
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior })
    else if (tipo !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key, tipo, state])

  return (
    <>
      <Header />
      <main className="bg-marfil">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/tienda" element={<Tienda />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
