import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

/**
 * AC "accessible": every story in the built Storybook passes axe (WCAG 2.1 A + AA, colour contrast
 * included). The whole page is scanned, not only #storybook-root, because open dialogs, sheets,
 * menus and toasts render in a portal under <body>.
 */
type Entry = { id: string; type: string; title: string };
const index = JSON.parse(readFileSync('storybook-static/index.json', 'utf8')) as {
  entries: Record<string, Entry>;
};
const stories = Object.values(index.entries).filter(
  (e) => e.type === 'story' && e.title.startsWith('Components/')
);

test('Storybook has component stories', () => {
  expect(stories.length).toBeGreaterThan(30);
});

for (const story of stories) {
  test(`a11y: ${story.id}`, async ({ page }) => {
    await page.goto(`/iframe.html?viewMode=story&id=${story.id}`);
    await page.locator('#storybook-root > *').first().waitFor();
    // Stories that fetch (DataTable) settle once nothing is busy; Loading stories stay busy, so cap the wait.
    await page
      .waitForFunction(() => !document.querySelector('[aria-busy="true"]'), undefined, {
        timeout: 2000
      })
      .catch(() => undefined);
    // Let open/enter animations finish so contrast is measured on the final colours
    // (endless ones like the spinner and skeleton pulse are ignored).
    await page.waitForFunction(() =>
      document
        .getAnimations()
        .every((a) => a.playState !== 'running' || a.effect?.getTiming().iterations === Infinity)
    );
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    const problems = results.violations.map(
      (v) =>
        `${v.id}: ${v.help}\n` +
        v.nodes.map((n) => `  ${n.html}\n  ${n.failureSummary ?? ''}`).join('\n')
    );
    expect(problems).toEqual([]);
  });
}
