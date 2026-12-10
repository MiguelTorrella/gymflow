const tokens = require('../../gymflow/docs/disseny/tokens.json');

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function getLuminance([r, g, b]) {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function getContrastRatio(hex1, hex2) {
  const l1 = getLuminance(hexToRgb(hex1));
  const l2 = getLuminance(hexToRgb(hex2));
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

describe('Validació de contrast WCAG AA (tokens.json)', () => {
  const { colors } = tokens;

  test('Text principal sobre fons general >= 4.5:1', () => {
    expect(getContrastRatio(colors.textPrimary, colors.background)).toBeGreaterThanOrEqual(4.5);
  });

  test('Text principal sobre superfície blanca >= 4.5:1', () => {
    expect(getContrastRatio(colors.textPrimary, colors.surface)).toBeGreaterThanOrEqual(4.5);
  });

  test('Text sobre botó primari >= 4.5:1', () => {
    expect(getContrastRatio(colors.textOnPrimary, colors.primary)).toBeGreaterThanOrEqual(4.5);
  });

  test('Text sobre menú secundari fosc >= 4.5:1', () => {
    expect(getContrastRatio(colors.textOnSecondary, colors.secondary)).toBeGreaterThanOrEqual(4.5);
  });

  test('Text blanc sobre color accent >= 4.5:1', () => {
    expect(getContrastRatio(colors.textOnPrimary, colors.accent)).toBeGreaterThanOrEqual(4.5);
  });
});