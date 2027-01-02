# Dayanne: landing page MVP

Consultar este archivo antes de cada cambio. Si el usuario toma una decisión nueva, anotarla en «Decisiones».

## Contexto y objetivo

Dayanne es una marca mexicana de bolsas y accesorios de piel genuina, de fabricación propia. Vende por WhatsApp e Instagram a particulares y mayoristas. La página debe **convertir visitantes en contactos por WhatsApp**; no es una tienda en línea.

Principio rector: una landing page comercial elegante, clara y funcional que presente la marca y convierta visitantes en contactos potenciales.

## Tecnología

React, Vite (JavaScript), Tailwind CSS 4 y Lucide React. Los productos se leen de un backend WordPress con WooCommerce (Store API), **solo lectura**. Sin carrito, pagos ni autenticación.

- `npm run dev` para desarrollar, `npm run build` para compilar.

## Páginas

- `/` (`src/pages/Inicio.jsx`): secciones de presentación.
- `/tienda` (`src/pages/Tienda.jsx`): productos del backend, con consulta por WhatsApp.

## Secciones

- **Header:** logotipo al centro. Sobre el hero es transparente, con logotipo y texto negros; al bajar, fondo negro con texto claro. Desde tablet todo está visible en una sola fila centrada y justificada bajo el logotipo: primero las colecciones y después las secciones. En móvil, botón de menú a la izquierda y WhatsApp a la derecha; el menú muestra primero las colecciones (categorías de WooCommerce) y después las secciones.
- **Hero:** foto a pantalla completa, tomada de WordPress, con la frase encima en la parte baja y enlaces pequeños a la tienda y a WhatsApp.
- **Marca:** descripción, fabricación propia, atributos reales.
- **Productos destacados (inicio):** un solo producto y botón «Ver más» a la tienda.
- **Tienda (página aparte):** foto, modelo, descripción breve, precio solo si está confirmado, consulta por WhatsApp.
- **Fabricación:** fotos del proceso, materiales, diferenciadores.
- **Instagram:** cuadrícula con las 6 últimas publicaciones mediante la inserción oficial del perfil. Se actualiza sola. Con `instagramVisible: false` en `sitio.js` se oculta la cuadrícula.
- **Mayoreo:** mensaje para revendedores y CTA de WhatsApp. Sin mínimos, descuentos ni condiciones inventadas.
- **Contacto y footer:** WhatsApp, Instagram, información comercial, navegación secundaria, aviso de privacidad.

## Mensajes de WhatsApp

- General: "Hola, me interesa conocer más sobre sus productos."
- Producto: "Hola, estoy interesado/a en el modelo [nombre]. ¿Me podrían proporcionar más información?"
- Mayoreo: "Hola, me interesa conocer sus condiciones de venta al mayoreo."

## Fuera del alcance

Páginas individuales de producto, carrito, checkout, pagos, panel administrativo, inventario, autenticación, CRM, marketplaces y automatizaciones.

## Identidad de marca (respetar estrictamente)

Originales en `C:\Users\Chris\Desktop\Project assets` (incluye `Manual de Marca.pdf`).

| Color | Código | Uso |
|---|---|---|
| Negro Ónix | `#0A0908` | Fondos principales, textos, estructura |
| Grafito Profundo | `#1C1A18` | Fondos principales, textos, estructura |
| Marfil | `#EAE0D5` | Fondo alternativo claro |
| Arena Cuero | `#D4B896` | Texto secundario sobre oscuro, detalles, líneas |
| Dorado Envejecido | `#B8922A` | Solo acento, con mesura: líneas separadoras y detalles |

- Títulos: Cormorant Garamond SemiBold. Subtítulos: Cormorant Garamond Regular.
- Acentos: Jost Regular. Cuerpo: Jost Light. Pies de foto y notas: Jost Regular Italic.
- Logo completo (bolso, nombre y lema) por preferencia. En la navegación, logotipo sin bolso.
- Prohibido en el logo: degradados, rotarlo, cambiar colores, bajo contraste.
- Valores: autenticidad, calidad artesanal, elegancia, confianza, exclusividad.

## Diseño

Mobile-first, enfoque en los productos, espaciado generoso, animaciones sutiles. Evitar el aspecto de ecommerce genérico y los adornos innecesarios.

## Reglas de contenido

- No inventar fotografías, precios, atributos ni condiciones comerciales. Solo información de la propietaria o del manual.
- Lo que falte no se muestra en la página; se anota en «Pendiente de la propietaria».

## Código

- `src/config/sitio.js`: WhatsApp, Instagram, información comercial, navegación.
- `src/api/` y `src/hooks/useProduct.js`: productos del backend. La API (`/wp-json`) y las fotos (`/wp-content`) pasan por el dominio de la página: en local con el proxy de `vite.config.js` (dirección en `VITE_API_URL` de `.env`) y en producción con `vercel.json`. Si cambia la dirección de WordPress, actualizar ambos.
- `src/sections/`: una sección por archivo. `src/components/`: piezas compartidas.
- `src/styles/index.css`: colores y tipografías de marca.
- `src/assets/fotos/`: fotografías; el nombre del archivo decide dónde aparecen (ver su `LEEME.md`).
- Código sencillo, sin abstracciones innecesarias. Datos separados de los componentes.

## Criterios de aceptación

Identidad correcta; todas las secciones; enlaces y botones funcionales; mensajes de WhatsApp correctos; bien en escritorio, tablet y móvil; imágenes optimizadas; SEO básico; código limpio; nada comercial inventado.

## Decisiones

- 2026-12-28: solo una Home Page. Donde falte una imagen se deja un placeholder visible.
- 2026-12-28: WhatsApp 477 290 0124, Instagram @dayanne_.oficial (con una sola «f»).
- 2026-12-28: se publica temporalmente en Vercel, conectado al repositorio de GitHub (rama `main`).
- 2026-12-29: los productos vienen de la API en localhost:8881; se eliminaron los estáticos. Por ahora la API solo se usa para obtener productos.
- 2026-12-29: todos los productos van en `/tienda`. En el inicio, «Productos destacados» muestra solo uno, con el botón «Ver más» hacia la tienda.
- 2026-12-30: WordPress pasa de localhost a la nube, `http://159.54.157.118` (solo http).
- 2026-12-30: el backend pasa a `https://happy-panda-land.wpcomstaging.com` (WordPress.com); sustituye a la IP anterior.
- 2026-12-31: las descripciones de producto ocupan un espacio fijo de cuatro líneas; «Leer más» muestra el resto.
- 2026-12-31: cada producto muestra su estatus según WooCommerce: «Disponible», «Por pedido» o «Agotado».
- 2026-12-31: la tienda tiene un filtro por categorías arriba de los productos; las categorías salen de WooCommerce.
- 2026-12-31: se quitan todos los avisos de «pendiente» de la página; lo que falte no se muestra (sustituye a los placeholders visibles).
- 2026-12-31: el menú empieza por La marca y sigue Tienda. La marca está en León, Guanajuato (se indica en el hero).
- 2026-12-31: encabezado y hero al estilo de las casas de lujo (referencia del usuario: portada móvil de Hermès), con colores, tipografías y fotos propias. Las colecciones van primero en el menú y enlazan a `/tienda?categoria=...`.
- 2026-12-31: el hero usa una escena de jardín generada con IA (Higgsfield) a partir de la foto real del bolso beige; solo la versión vertical. Original en `Project assets\generadas`. En la tienda se usan únicamente fotos reales.
- 2026-12-31: en tablet y monitores el menú no se oculta; colecciones y secciones van juntas en una fila centrada y justificada bajo el logotipo, sin enlaces a los lados. En móvil sigue el menú desplegable.
- 2026-12-31: el hero pasa a una escena de playa con tres bolsos (rojo, beige y azul), generada con IA a partir de fotos reales; en pantallas verticales se usa el recorte central del bolso beige. Sustituye a la del jardín. Original en `Project assets\generadas`.
- 2026-12-31: los productos con varias fotos en WooCommerce las muestran en un deslizador (`src/components/FotosProducto.jsx`); con una sola foto no aparecen controles.
- 2027-01-01: los productos variables muestran sus atributos debajo de la foto (`src/hooks/useVariacion.js`). Al elegir una opción cambian fotos, descripción, precio, estatus y mensaje de WhatsApp. Si la foto de la variación es la principal del producto se muestra toda la galería; si no, solo la suya.
- 2027-01-01: los productos sin categoría se agrupan en «Sin categorizar», como en WooCommerce (`SIN_CATEGORIA` en `src/api/products.api.js`; si allá cambia su slug, actualizarlo). La opción solo aparece si hay productos sin clasificar.
- 2027-01-01: la foto del hero se administra en WordPress: imagen destacada de la página «Fotografía de Inicio» (`src/api/portada.api.js`). Por ahora la misma en todas las pantallas; el usuario avisará cuando haya una horizontal y otra vertical. La escena de la playa queda como respaldo si WordPress no responde.

## Pendiente de la propietaria

- Información comercial.
- Fotografías (lista en `src/assets/fotos/LEEME.md`).
- Cargar el resto de los modelos en WooCommerce.
- Materiales y diferenciadores. Texto del aviso de privacidad. Dominio definitivo.
