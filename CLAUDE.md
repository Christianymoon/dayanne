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

- **Header:** logotipo, enlaces a secciones, botón de contacto, menú móvil.
- **Hero:** fotografía principal, mensaje, texto breve, CTA a la tienda y CTA de WhatsApp.
- **Marca:** descripción, fabricación propia, atributos reales.
- **Productos destacados (inicio):** un solo producto y botón «Ver más» a la tienda.
- **Tienda (página aparte):** foto, modelo, descripción breve, precio solo si está confirmado, consulta por WhatsApp.
- **Fabricación:** fotos del proceso, materiales, diferenciadores.
- **Instagram:** cuadrícula con las 6 últimas publicaciones mediante la inserción oficial del perfil. Se actualiza sola. Con `instagramVisible: false` en `sitio.js` muestra placeholders.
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
- Lo que falte se muestra como placeholder claramente identificado.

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

## Pendiente de la propietaria

- Información comercial.
- Fotografías (lista en `src/assets/fotos/LEEME.md`).
- Cargar el resto de los modelos en WooCommerce.
- Materiales y diferenciadores. Texto del aviso de privacidad. Dominio definitivo.
