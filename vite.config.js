import { defineConfig } from 'vite';
import handlebars from 'vite-plugin-handlebars';
import { resolve } from 'path';
import { readdirSync } from 'fs';


const innerPages = Object.fromEntries(
  readdirSync(resolve(__dirname, 'pages'))
    .filter((file) => file.endsWith('.html'))
    .map((file) => [file.replace('.html', ''), resolve(__dirname, 'pages', file)])
);

const pages = {
  main: resolve(__dirname, 'index.html'),
  ...innerPages,
};

export default defineConfig({
  plugins: [
    handlebars({ partialDirectory: resolve(__dirname, 'src/partials') }),
  ],
  build: {
    rollupOptions: { input: pages },
  },
  css: {
    preprocessorOptions: {
      scss: {
        quietDeps: true,
        silenceDeprecations: ['import', 'global-builtin', 'color-functions'],
        devSourcemap: true,
      },
    },
  },
});