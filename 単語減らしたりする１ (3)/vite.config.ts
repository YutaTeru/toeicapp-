import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'copy-pwa-files',
      writeBundle() {
        // ビルド後にPWA関連ファイルをdistフォルダにコピーする
        try {
          fs.copyFileSync('manifest.json', 'dist/manifest.json');
          fs.copyFileSync('sw.js', 'dist/sw.js');
          console.log('PWA files copied successfully.');
        } catch (e) {
          console.error('Error copying PWA files:', e);
        }
      }
    }
  ],
  build: {
    outDir: 'dist',
  },
})