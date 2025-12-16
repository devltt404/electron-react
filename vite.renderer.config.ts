import type { UserConfig } from 'vite';
import { defineConfig } from 'vite';

// https://vitejs.dev/config
export default defineConfig(async (env) => {
  // Dynamically import the React plugin to avoid ESM issues
  const react = await import('@vitejs/plugin-react').then(m => m.default);
  
  return {
    plugins: [react()],
  } as UserConfig;
});
