import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'remote_app',
      filename: 'remoteEntry.js',
      exposes: {
        './RemoteElement': './src/defineRemoteElement.tsx',
      },
      shared: {},
    }),
  ],
  server: {
    port: 5174,
  },
  build: {
    target: 'esnext',
    minify: false,
  },
});
