import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { imagetools } from 'vite-imagetools'

export default defineConfig(({ mode }) => {
  const { VITE_API_URL } = loadEnv(mode, process.cwd())
  const wordpress = { target: VITE_API_URL, changeOrigin: true }

  return {
    plugins: [react(), tailwindcss(), imagetools()],
    // En local, la API y las fotos de WordPress pasan por Vite. En Vercel lo hace vercel.json.
    server: {
      proxy: VITE_API_URL ? { '/wp-json': wordpress, '/wp-content': wordpress } : undefined,
    },
  }
})
