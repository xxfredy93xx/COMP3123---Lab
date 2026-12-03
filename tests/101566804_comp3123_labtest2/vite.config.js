import { cwd } from 'node:process'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, cwd(), 'OPENWEATHER_')

  return {

    plugins: [react()],
    
    server: {
      
      proxy: {
        '/api/weather': {
          target: 'https://api.openweathermap.org',
          changeOrigin: true,
          rewrite(path) {
            const url = new URL(path, 'https://api.openweathermap.org')
            url.searchParams.set('units', 'metric')
            url.searchParams.set('appid', env.OPENWEATHER_API_KEY ?? '')
            return `/data/2.5/weather${url.search}`
          },
        },
      },
    },
  }
})