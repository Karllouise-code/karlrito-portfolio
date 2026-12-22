import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { nodePolyfills } from 'vite-plugin-node-polyfills'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))

// NOTE: Vite resolves `vite.config.js` before `vite.config.ts`, so this file
// takes over the build for the Vue 3 port while the legacy scaffold config
// remains untouched on disk.
export default defineConfig({
  plugins: [vue(), nodePolyfills()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@assets': resolve(__dirname, 'src/assets'),
      '@components': resolve(__dirname, 'src/components'),
    },
  },
  assetsInclude: ['**/*.pdf'],
  build: {
    chunkSizeWarningLimit: 1800,
  },
})
