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

        {sitio.instagramVisible && (
          // Inserción de Instagram: cabecera fija más dos filas de tres fotos cuadradas.
          // Sin carga diferida: tarda unos segundos y está cerca del inicio.
          <div className="@container mt-10 lg:mt-14">
            <iframe
              src={`${urlInstagram}embed/`}
              title={`Últimas publicaciones de @${sitio.instagram} en Instagram`}
              scrolling="no"
              className="h-[calc(66.67cqw+10rem)] w-full border-0 bg-white"
            />
          </div>
        )}
      </div>
    </section>
  )
}
