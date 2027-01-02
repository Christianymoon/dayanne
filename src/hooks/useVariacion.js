import { useState } from 'react'

// Un atributo sin valor en la variación significa «cualquiera».
const coincide = (variacion, eleccion) =>
  variacion.attributes.every(({ name, value }) => !value || value === eleccion[name])

// Como coincide, pero sin exigir los atributos que aún no se eligen.
const compatible = (variacion, eleccion) =>
  variacion.attributes.every(({ name, value }) => !value || !eleccion[name] || value === eleccion[name])

// Opciones de un producto variable y los datos que se muestran según lo elegido.
export function useVariacion(producto) {
  const { variaciones } = producto

  // Solo las opciones que tienen alguna variación cargada.
  const atributos = producto.attributes
    .filter((atributo) => atributo.has_variations)
    .map(({ name, terms }) => ({
      nombre: name,
      opciones: terms.filter(({ slug }) => variaciones.some((v) => compatible(v, { [name]: slug }))),
    }))
    .filter(({ opciones }) => variaciones.length && opciones.length)

  // Empieza con las opciones predeterminadas en WooCommerce, si las hay.
  const [eleccion, setEleccion] = useState(() =>
    Object.fromEntries(
      atributos.flatMap(({ nombre, opciones }) =>
        opciones.filter((opcion) => opcion.default).map(({ slug }) => [nombre, slug]),
      ),
    ),
  )

  // Si la combinación no existe, se conserva solo lo último que se eligió.
  const elegir = (nombre, slug) => {
    const nueva = { ...eleccion, [nombre]: slug }
    setEleccion(variaciones.some((v) => compatible(v, nueva)) ? nueva : { [nombre]: slug })
  }

  const variacion = variaciones.find((v) => coincide(v, eleccion))
  if (!variacion) return { atributos, eleccion, elegir, actual: producto, detalle: '' }

  // WooCommerce da una sola foto por variación. Si es la principal del producto, le corresponde toda la galería.
  const foto = variacion.images[0]
  const conGaleria = !foto || foto.id === producto.images[0]?.id

  return {
    atributos,
    eleccion,
    elegir,
    actual: {
      ...variacion,
      images: conGaleria ? producto.images : variacion.images,
      description: variacion.description || producto.short_description || producto.description,
    },
    // Por ejemplo: «Color: Azul, Talla: Grande»
    detalle: atributos
      .filter(({ nombre }) => eleccion[nombre])
      .map(({ nombre, opciones }) => `${nombre}: ${opciones.find((o) => o.slug === eleccion[nombre]).name}`)
      .join(', '),
  }
}
