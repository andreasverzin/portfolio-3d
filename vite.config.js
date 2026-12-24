import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // React and the animation library change rarely: in a file of their
        // own, browsers keep them cached when only the site's content changes.
        // Three.js is left to the automatic split: it then loads only with
        // the 3D scenes, after the page text. (Forcing it into a named file
        // also moves helpers the page needs into that file, making the page
        // wait for all of Three.js again.)
        manualChunks(id) {
          if (/[\\/]node_modules[\\/](react|react-dom|scheduler|framer-motion)[\\/]/.test(id)) return "react";
        },
      },
    },
  },
})
