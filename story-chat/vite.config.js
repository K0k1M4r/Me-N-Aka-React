import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  // Reads OPENROUTER_API_KEY from your .env file.
  // No "VITE_" prefix = it never gets bundled into the browser code.
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],
    server: {
      proxy: {
        // The browser calls /api/ai/... and Vite forwards it to OpenRouter,
        // adding the secret key on the way. The key stays on your machine.
        '/api/ai': {
          target: 'https://openrouter.ai',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api\/ai/, '/api/v1'),
          headers: {
            Authorization: `Bearer ${env.OPENROUTER_API_KEY || ''}`,
            'X-Title': 'Story Chat',
          },
        },
      },
    },
  }
})
