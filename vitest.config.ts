// Copyright 2026 hrzlgnm
// SPDX-License-Identifier: MIT

import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  // Coverage has to compile the components to count them.
  plugins: [svelte()],
  test: {
    reporters: ['default', 'junit'],
    outputFile: {
      junit: './test-results/junit.xml',
    },
    // Only with --coverage. Files no test loads count as uncovered.
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,svelte}'],
      exclude: ['src/**/*.test.ts'],
      reporter: ['text-summary', 'lcovonly'],
    },
  },
})
