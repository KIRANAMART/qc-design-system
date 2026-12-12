import { describe, expect, it } from 'vitest';
import { PACKAGE_NAME } from './index.js';

describe('@kiranamart/ui-native', () => {
  it('exports its package name', () => {
    expect(PACKAGE_NAME).toBe('@kiranamart/ui-native');
  });
});
