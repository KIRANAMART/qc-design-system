import type { StorybookConfig } from '@storybook/react-vite';

// One Storybook for the whole design system. Stories live next to the code:
// packages/<package>/src/**/*.stories.tsx
const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: ['../packages/*/src/**/*.stories.@(ts|tsx)'],
  core: { disableTelemetry: true }
};

export default config;
