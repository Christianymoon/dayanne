import { apiFetch } from "./client";
import { rutaLocal } from "../utils/rutaLocal";

// WooCommerce no indica en el producto que está en la categoría predeterminada: llega sin categorías.
const SIN_CATEGORIA = { name: "Sin categorizar", slug: "sin-categorizar" }

const conCategoria = (product) => ({
    ...product,
    categories: product.categories.length ? product.categories : [SIN_CATEGORIA]
})

const conFotosLocales = (product) => ({
    ...product,
    images: product.images.map((image) => ({
        ...image,
        src: rutaLocal(image.src),
        srcset: rutaLocal(image.srcset)
    }))
})

// 100 es el máximo que WooCommerce entrega por petición; sin indicarlo serían 10.
const PRODUCTOS = "wp-json/wc/store/v1/products?per_page=100"

export const productsApi = {


    // Cada producto lleva en `variaciones` los datos completos de sus variaciones (foto, precio, estatus...).
    async getAll(options) {
        const products = (await apiFetch(PRODUCTOS, options)).map(conFotosLocales).map(conCategoria)

        if (!products.some((product) => product.variations.length)) {
            return products.map((product) => ({ ...product, variaciones: [] }))
        }

        // Si esta petición falla, los productos se muestran igual, sin opciones para elegir.
        const detalles = await apiFetch(`${PRODUCTOS}&type=variation`, options).catch(() => [])
        const porId = new Map(detalles.map((detalle) => [detalle.id, conFotosLocales(detalle)]))

        return products.map((product) => ({
            ...product,
            variaciones: product.variations
                .filter(({ id }) => porId.has(id))
                .map(({ id, attributes }) => ({ ...porId.get(id), attributes }))
        }))
    },

    getCategories(options) {
        return apiFetch("wp-json/wc/store/v1/products/categories", options)
    }

}