import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    passWithNoTests: false,
    projects: [
      {
        test: { name: 'tokens', include: ['packages/tokens/src/**/*.test.ts'], environment: 'node' }
      },
      {
        test: {
          name: 'ui-native',
          include: ['packages/ui-native/src/**/*.test.{ts,tsx}'],
          environment: 'node'
        }
      },
      {
        test: {
          name: 'ui-web',
          include: ['packages/ui-web/src/**/*.test.{ts,tsx}'],
          environment: 'jsdom',
          setupFiles: ['./vitest.setup.ui-web.ts']
        }
      }
    ]
  }
});
