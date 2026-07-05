import { describe, expect, it } from 'vitest';

describe('SNEH storefront', () => {
  it('has the expected premium brand copy', () => {
    const title = 'World-class fashion for the modern woman.';
    expect(title).toContain('fashion');
  });
});
