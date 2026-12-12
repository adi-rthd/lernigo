import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command, mode }) => {
  if (command === 'build') {
    const { VITE_FIREBASE_API_KEY } = loadEnv(mode, process.cwd(), 'VITE_FIREBASE_API_KEY');
    if (!/^AIza[A-Za-z0-9_-]{35}$/.test(VITE_FIREBASE_API_KEY ?? '')) {
      throw new Error('Set a valid VITE_FIREBASE_API_KEY before building Lernigo.');
    }
  }
  return { plugins: [react()], base: './' };
});
