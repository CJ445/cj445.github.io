import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'
import type { Plugin } from 'vite'
import { buildAgentMarkdown } from './src/data/agentMarkdown.ts'

// The whole portfolio as one plain text file, for tools that never run JavaScript.
const agentMarkdown = (): Plugin => ({
  name: 'agent-markdown',
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'agent.md', source: buildAgentMarkdown() })
  },
})


// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), agentMarkdown()],
  // The inference worker code-splits (WASM vs WebGPU runtimes), which needs ES module workers.
  worker: { format: 'es' },
  // Pre-bundling would break the runtime's relative .wasm URLs in dev.
  optimizeDeps: { exclude: ['onnxruntime-web'] },
  // The portfolio, the live demo, and a redirect from the old case study address.
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        demo: resolve(__dirname, 'demo/index.html'),
        satelliteSr: resolve(__dirname, 'reports/satellite-sr/index.html'),
      },
    },
  },
})
