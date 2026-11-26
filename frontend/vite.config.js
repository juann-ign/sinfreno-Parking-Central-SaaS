import { defineConfig, loadEnv } from 'vite'
import { cwd } from 'node:process'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createConnectionConfig } from './config/connections.js'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, cwd(), 'VITE_')
  if (env.VITE_RENDER_DEMO === 'true') createConnectionConfig(env)
  return { plugins: [react(), tailwindcss()] }
})
