import { apiFetch } from "./client";

// Quita el dominio de WordPress a las fotos para que también pasen por el dominio de la página.
const rutaLocal = (texto) => texto?.replace(/https?:\/\/[^/\s]+(?=\/wp-content\/)/g, "")

export const productsApi = {


    async getAll(options) {
        // 100 es el máximo que WooCommerce entrega por petición; sin indicarlo serían 10.
        const products = await apiFetch("wp-json/wc/store/v1/products?per_page=100", options)

        return products.map((product) => ({
            ...product,
            images: product.images.map((image) => ({
                ...image,
                src: rutaLocal(image.src),
                srcset: rutaLocal(image.srcset)
            }))
        }))
    },

    getCategories(options) {
        return apiFetch("wp-json/wc/store/v1/products/categories", options)
    }

}