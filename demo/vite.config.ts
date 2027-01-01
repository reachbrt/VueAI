import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  define: {
    'process.env': {}
  },
  server: {
    proxy: {
      '/openai': {
        target: 'https://api.openai.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/openai/, '')
      }
    }
  },
  optimizeDeps: {
    include: ['compromise'],
    exclude: []
  },
  build: {
    commonjsOptions: {
      include: [/node_modules/]
    }
  }
});
