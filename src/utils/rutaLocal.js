// Quita el dominio de WordPress a las fotos para que también pasen por el dominio de la página.
export const rutaLocal = (texto) => texto?.replace(/https?:\/\/[^/\s]+(?=\/wp-content\/)/g, '')
