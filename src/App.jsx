import Header from './sections/Header'
import Hero from './sections/Hero'
import Marca from './sections/Marca'
import Productos from './sections/Productos'
import Fabricacion from './sections/Fabricacion'
import Instagram from './sections/Instagram'
import Mayoreo from './sections/Mayoreo'
import Footer from './sections/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main className="bg-marfil">
        <Hero />
        <Marca />
        <Instagram />
        <Productos />
        <Fabricacion />
        <Mayoreo />
      </main>
      <Footer />
    </>
  )
}
