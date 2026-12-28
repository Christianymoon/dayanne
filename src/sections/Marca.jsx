// Textos basados en el Manual de Marca y el brief.
const atributos = [
  { titulo: 'Fabricación propia', texto: 'Hacemos las bolsas que vendemos, así que tratas directamente con quien las fabrica.' },
  { titulo: 'Piel genuina', texto: 'Es el material de todas nuestras bolsas y accesorios.' },
  { titulo: 'Trabajo artesanal', texto: 'Elaboramos cada pieza a mano, por eso no hay dos idénticas.' },
]

export default function Marca() {
  return (
    <section id="marca" className="bg-marfil pt-20 pb-10 lg:pt-32 lg:pb-16">
      <div className="contenedor">
        <h2 className="max-w-5xl text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
          Dayanne une la elegancia atemporal con la autenticidad del trabajo artesanal mexicano.
        </h2>
        <div aria-hidden="true" className="costura costura-animada mt-12 lg:mt-20" />
        <dl className="mt-10 grid gap-10 md:grid-cols-3 md:gap-12">
          {atributos.map(({ titulo, texto }) => (
            <div key={titulo}>
              <dt className="font-titulo text-3xl font-semibold">{titulo}</dt>
              <dd className="mt-2 max-w-sm">{texto}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
