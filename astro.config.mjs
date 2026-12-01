import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  site: process.env.ASTRO_SITE || 'https://rax0r-cmd.github.io',
  base: process.env.ASTRO_BASE || '/Abogada',
  vite: {
    plugins: [tailwindcss()],
  },
});
