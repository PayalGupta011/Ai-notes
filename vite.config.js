import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { cwd } from 'node:process'
import { defineConfig, loadEnv } from 'vite'
import { createSummaryMiddleware } from './server/summary.js'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const { GEMINI_API_KEY } = loadEnv(mode, cwd(), 'GEMINI_')

  return {
    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      {
        name: 'gemini-summary',
        configureServer(server) {
          server.middlewares.use(createSummaryMiddleware(GEMINI_API_KEY?.trim()))
        },
        configurePreviewServer(server) {
          server.middlewares.use(createSummaryMiddleware(GEMINI_API_KEY?.trim()))
        },
      },
    ],
  }
})
