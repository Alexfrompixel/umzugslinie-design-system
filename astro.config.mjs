// @ts-check
import { defineConfig } from 'astro/config';

// The style guide is a static page. It is a working reference, not a public site.
export default defineConfig({
  server: { port: 4330 },
});
