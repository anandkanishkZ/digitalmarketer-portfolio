import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  build: {
    // Enable source maps for better debugging in production
    sourcemap: false,
    // Reduce chunk size warnings threshold
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // Manual chunk splitting for better caching
        manualChunks: {
          // React core libraries
          'react-vendor': ['react', 'react-dom'],
          // Firebase services
          'firebase-vendor': [
            'firebase/app',
            'firebase/auth', 
            'firebase/firestore',
            'firebase/functions',
            'firebase/analytics'
          ],
          // UI and animation libraries
          'ui-vendor': [
            'framer-motion',
            'lucide-react'
          ],
          // Form and validation libraries
          'form-vendor': [
            'react-hook-form',
            '@hookform/resolvers',
            'yup'
          ],
          // Editor and content libraries
          'editor-vendor': [
            'react-quill',
            'dompurify'
          ],
          // Router
          'router-vendor': ['react-router-dom']
        },
        // Better file naming for caching
        entryFileNames: 'assets/[name]-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]'
      }
    },
    // Enable minification
    minify: 'terser',
    terserOptions: {
      compress: {
        // Remove console logs in production
        drop_console: true,
        drop_debugger: true,
      },
    },
  },
  // Performance optimizations for development
  server: {
    // Enable file watching optimizations
    watch: {
      usePolling: false,
    },
  },
});
