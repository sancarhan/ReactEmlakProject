import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Geliştirmede /api ve /media istekleri Django sunucusuna yönlendirilir (CORS gerekmez).
const backend = process.env.VITE_PROXY_TARGET || 'http://localhost:8000';
export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/api': backend, '/media': backend } },
});
