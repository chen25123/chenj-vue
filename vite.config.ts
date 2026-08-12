import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // Inject SCSS variables & mixins globally so every scss file can use $var / @include directly.
        additionalData: '@use "@/styles/variables.scss" as *;\n@use "@/styles/mixins.scss" as *;',
      },
    },
  },
  server: {
    port: 5173,
    host: true,
    proxy: {
      // Real product type API (read-only, raw array responses).
      '/productType': { target: 'http://127.0.0.1:8091', changeOrigin: true },
      // Sales order API.
      '/order': { target: 'http://127.0.0.1:8091', changeOrigin: true },
    },
  },
})
