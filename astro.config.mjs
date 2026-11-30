// @ts-check
import { defineConfig } from 'astro/config';

// Publicado em https://leticiabrondi.github.io/Portifolio/
export default defineConfig({
  site: 'https://leticiabrondi.github.io',
  base: '/Portifolio',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false }
});
