// WooCommerce envía los textos con HTML; aquí solo se usa su contenido.
export const textoPlano = (html) =>
  new DOMParser().parseFromString(html ?? '', 'text/html').body.textContent.trim()
