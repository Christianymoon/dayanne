import { useEffect, useState } from "react";
import { productsApi } from "../api/products.api"

export function useProducts() {

    const [products, setProducts] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {

        const controller = new AbortController()

        async function loadProducts() {
            try {
                setLoading(true)
                setError(null)

                const data = await productsApi.getAll({ signal: controller.signal })

                if (!controller.signal.aborted) {
                    setProducts(data)
                }

            } catch(err) {

                if (err.name !== "AbortError") {
                    setError(err.message)
                }
            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }
        }


        loadProducts()

        return () => controller.abort()
    }, [])

    return { products, error, loading }
}