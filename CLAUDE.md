# Dayanne: landing page MVP

Consultar este archivo antes de cada cambio. Si el usuario toma una decisión nueva, anotarla en «Decisiones».

## Contexto y objetivo

Dayanne es una marca mexicana de bolsas y accesorios de piel genuina, de fabricación propia. Vende por WhatsApp e Instagram a particulares y mayoristas. La página debe **convertir visitantes en contactos por WhatsApp**; no es una tienda en línea.

Principio rector: una landing page comercial elegante, clara y funcional que presente la marca y convierta visitantes en contactos potenciales.

## Tecnología

React, Vite (JavaScript), Tailwind CSS 4 y Lucide React. Sin WordPress, WooCommerce, backend, base de datos ni autenticación.

- `npm run dev` para desarrollar, `npm run build` para compilar.

## Secciones (una sola página)

- **Header:** logotipo, enlaces a secciones, botón de contacto, menú móvil.
- **Hero:** fotografía principal, mensaje, texto breve, CTA a productos y CTA de WhatsApp.
- **Marca:** descripción, fabricación propia, atributos reales.
- **Productos destacados:** foto, modelo, descripción breve, precio solo si está confirmado, consulta por WhatsApp.
- **Fabricación:** fotos del proceso, materiales, diferenciadores.
- **Instagram:** cuadrícula con las 6 últimas publicaciones mediante la inserción oficial del perfil. Se actualiza sola. Con `instagramVisible: false` en `sitio.js` muestra placeholders.
- **Mayoreo:** mensaje para revendedores y CTA de WhatsApp. Sin mínimos, descuentos ni condiciones inventadas.
- **Contacto y footer:** WhatsApp, Instagram, información comercial, navegación secundaria, aviso de privacidad.

## Mensajes de WhatsApp

- General: "Hola, me interesa conocer más sobre sus productos."
- Producto: "Hola, estoy interesado/a en el modelo [nombre]. ¿Me podrían proporcionar más información?"
- Mayoreo: "Hola, me interesa conocer sus condiciones de venta al mayoreo."

## Fuera del alcance

Catálogo independiente, páginas de producto, carrito, checkout, pagos, panel administrativo, backend, base de datos, inventario, autenticación, CRM, marketplaces y automatizaciones.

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
- `src/data/`: productos y materiales.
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

## Pendiente de la propietaria

- Información comercial.
- Fotografías (lista en `src/assets/fotos/LEEME.md`).
- Nombres, descripciones y precios de los modelos.
- Materiales y diferenciadores. Texto del aviso de privacidad. Dominio definitivo.
