// Configuración comercial. Lo que esté vacío no se muestra en la página.

export const sitio = {
  // Con código de país (52 para México) y solo dígitos.
  whatsapp: '524772900124',
  // Usuario sin @
  instagram: 'dayanne_.oficial',
  // true = muestra las 6 últimas publicaciones. Requiere que el perfil sea público;
  // comprobar antes que https://www.instagram.com/USUARIO/embed/ las muestra.
  instagramVisible: true,
  // Ubicación, horario, correo... Una línea por elemento.
  informacionComercial: [],
  // Un párrafo por elemento. El enlace del pie aparece cuando hay texto.
  avisoPrivacidad: [],
}

export const urlInstagram = `https://www.instagram.com/${sitio.instagram}/`

export const navegacion = [
  { texto: 'La marca', destino: '/#marca' },
  { texto: 'Tienda', destino: '/tienda' },
  { texto: 'Fabricación', destino: '/#fabricacion' },
  { texto: 'Mayoreo', destino: '/#mayoreo' },
]

export const mensajes = {
  general: 'Hola, me interesa conocer más sobre sus productos.',
  producto: (nombre) =>
    `Hola, estoy interesado/a en el modelo ${nombre}. ¿Me podrían proporcionar más información?`,
  mayoreo: 'Hola, me interesa conocer sus condiciones de venta al mayoreo.',
}

export const urlWhatsApp = (mensaje) =>
  `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensaje)}`
