import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base ensures GitHub Pages works cleanly under any repository subpath.
export default defineConfig({
  plugins: [react()],
  base: './',
});
