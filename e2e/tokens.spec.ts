import { expect, test } from '@playwright/test';
import { tokens } from '../packages/tokens/src/index.js';

const story = (id: string, theme: 'light' | 'dark') =>
  `/iframe.html?viewMode=story&id=tokens-overview--${id}&globals=theme:${theme}`;

const rgb = (hex: string): string => {
  const n = Number.parseInt(hex.slice(1), 16);
  return `rgb(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255})`;
};

for (const theme of ['light', 'dark'] as const) {
  test(`Tokens page shows the primary colour from the tokens (${theme})`, async ({ page }) => {
    await page.goto(story('colors', theme));
    const swatch = page.getByTestId('swatch-primary');
    await expect(swatch.locator('code')).toHaveText(tokens.colors[theme].primary);
    await expect(swatch.locator('div').first()).toHaveCSS(
      'background-color',
      rgb(tokens.colors[theme].primary)
    );
  });
}

test('sample card uses primary for the ADD button', async ({ page }) => {
  await page.goto(story('sample', 'light'));
  await expect(page.getByTestId('sample-add')).toHaveCSS(
    'background-color',
    rgb(tokens.colors.light.primary)
  );
});
