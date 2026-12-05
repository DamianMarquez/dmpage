import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    react(),
    {
      name: 'rewrite-blog',
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (req.url === '/blog' || req.url === '/blog/') {
            req.url = '/blog.html';
          }
          if (req.url === '/en/blog' || req.url === '/en/blog/') {
            req.url = '/blog.en.html';
          }
          next();
        });
      }
    }
  ],
  // El bundle de prerender incluye sus dependencias (MUI no se puede importar como ESM en Node)
  ssr: isSsrBuild ? { noExternal: true as const } : undefined,
  build: isSsrBuild ? {} : {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        blog: resolve(__dirname, 'blog.html'),
        blogEn: resolve(__dirname, 'blog.en.html'),
      },
    },
  },
}))
