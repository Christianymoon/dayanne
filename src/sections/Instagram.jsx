import Placeholder from '../components/Placeholder'
import { sitio, urlInstagram } from '../config/sitio'

export default function Instagram() {
  return (
    <section id="instagram" className="bg-marfil py-10 lg:py-16">
      <div className="contenedor">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <h2 className="titulo-seccion">Dayanne en Instagram</h2>
          <a
            href={urlInstagram}
            target="_blank"
            rel="noopener noreferrer"
            className="boton border border-onix hover:bg-onix hover:text-marfil"
          >
            Seguir a @{sitio.instagram}
          </a>
        </div>

        <div className="@container mt-10 lg:mt-14">
          {sitio.instagramVisible ? (
            // Inserción de Instagram: cabecera fija más dos filas de tres fotos cuadradas.
            // Sin carga diferida: tarda unos segundos y está cerca del inicio.
            <iframe
              src={`${urlInstagram}embed/`}
              title={`Últimas publicaciones de @${sitio.instagram} en Instagram`}
              scrolling="no"
              className="h-[calc(66.67cqw+10rem)] w-full border-0 bg-white"
            />
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <Placeholder key={n} titulo="Publicación pendiente" detalle={n} className="aspect-square" />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
