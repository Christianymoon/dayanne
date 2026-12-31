import { apiFetch } from "./client";

// Quita el dominio de WordPress a las fotos para que también pasen por el dominio de la página.
const rutaLocal = (texto) => texto?.replace(/https?:\/\/[^/\s]+(?=\/wp-content\/)/g, "")

export const productsApi = {


    async getAll(options) {
        const products = await apiFetch("wp-json/wc/store/v1/products", options)

        return products.map((product) => ({
            ...product,
            images: product.images.map((image) => ({
                ...image,
                src: rutaLocal(image.src),
                srcset: rutaLocal(image.srcset)
            }))
        }))
    }

}