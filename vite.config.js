
import { defineConfig } from 'vite';
import handlebars from 'vite-plugin-handlebars';

import {
  resolve,
  relative
} from 'path';

import {
  readdirSync
} from 'fs';

// Recursively discover all HTML files
function getHtmlFiles(directory) {
  return readdirSync(directory, { withFileTypes: true })
    .flatMap((entry) => {
      const fullPath = resolve(directory, entry.name);

      if (entry.isDirectory()) {
        return getHtmlFiles(fullPath);
      }

      if (entry.isFile() && entry.name.endsWith('.html')) {
        return [fullPath];
      }

      return [];
    });
}

// Generate Vite multi-page inputs
const htmlFiles = getHtmlFiles(resolve(__dirname, 'pages'));

const innerPages = Object.fromEntries(
  htmlFiles.map((file) => [
    relative(__dirname, file)
      .replace(/\\/g, '/')
      .replace(/\.html$/, ''),
    file
  ])
);

const pages = {
  main: resolve(__dirname, 'index.html'),
  ...innerPages,
};

export default defineConfig({
  plugins: [
    handlebars({
      partialDirectory: resolve(__dirname, 'src/partials')
    }),
  ],

  build: {
    rollupOptions: {
      input: pages,
    },
  },

  css: {
    preprocessorOptions: {
      scss: {
        quietDeps: true,
      },
    },
  },
});
