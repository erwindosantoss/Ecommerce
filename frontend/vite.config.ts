import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],

  server: {
    host: true,      // 🔥 penting untuk docker
    port: 5173,
    watch: {
      usePolling: true, // 🔥 penting di docker (file change detect)
    },
  },
})