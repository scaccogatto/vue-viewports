import { defineConfig } from 'vitest/config'

export default defineConfig({
  build: {
    lib: {
      entry: 'src/index.ts',
      name: 'VueViewports',
      formats: ['es', 'cjs'],
      fileName: (format) =>
        format === 'es' ? 'vue-viewports.js' : 'vue-viewports.cjs',
    },
    rolldownOptions: {
      external: ['vue'],
      output: { exports: 'named' },
    },
  },
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.ts'],
    coverage: { provider: 'v8', include: ['src/**'], reporter: ['text', 'json-summary'] },
  },
})
