// Las peticiones van al mismo dominio de la página, que las reenvía a WordPress:
// en local con el proxy de vite.config.js y en Vercel con vercel.json.
const API_URL = "/";


export async function apiFetch(endpoint, options = {}) {
    const response = await fetch(`${API_URL}${endpoint}`,
        {
            ...options,
            headers: {
                "content-type": "Application/json",
                ...options.headers
            }
        }
    )


    if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`)
    }

    if (response.status === 204) {
        return null
    }

    return response.json()
}

