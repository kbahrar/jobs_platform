import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'tanstack-router-hmr-fix',
      enforce: 'pre',
      handleHotUpdate({ file, server, modules }) {
        // Force full page reload for ANY route-related file changes
        const isRouteFile = 
          file.includes('/routes/') || 
          file.includes('routeTree.gen.ts') ||
          file.includes('__root') ||
          file.endsWith('.route.tsx') ||
          file.endsWith('.route.ts');
        
        if (isRouteFile) {
          // Immediately invalidate all route-related modules to prevent duplicate registration
          const routeModules = modules.filter((mod) => 
            mod.file && (
              mod.file.includes('/routes/') || 
              mod.file.includes('routeTree') ||
              mod.file.includes('main.tsx')
            )
          );
          
          routeModules.forEach((mod) => {
            server.moduleGraph.invalidateModule(mod);
          });
          
          // Force immediate full page reload - don't wait
          server.ws.send({
            type: 'full-reload',
          });
          
          // Return empty array to prevent HMR update
          return [];
        }
      },
    },
  ],
  server: {
    port: 3000,
    host: '127.0.0.1',
    strictPort: true,
    hmr: {
      overlay: true,
    },
  },
  resolve: {
    alias: {
      '~': path.resolve(__dirname, './src'),
    },
  },
});

