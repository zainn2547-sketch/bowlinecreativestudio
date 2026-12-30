import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://bowlinecreative.ca',
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'directory',
  },
});
