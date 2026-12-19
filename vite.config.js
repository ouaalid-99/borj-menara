
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: import.meta.env?.GITHUB_PAGES === 'true'
    ? '/borj-menara/'
    : '/',
  plugins: [react()],
})
