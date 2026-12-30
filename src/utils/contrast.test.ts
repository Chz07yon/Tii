import { describe, expect, it } from 'vitest';
import { DEFAULT_PRESET_THEME } from '../theme/themeCatalog';
import { evaluateContrast } from './contrast';

describe('WCAG contrast checker', () => {
  it('passes WCAG AA for Blocky preset', () => {
    const blockyBg = evaluateContrast(
      DEFAULT_PRESET_THEME.colors.text,
      DEFAULT_PRESET_THEME.colors.bg,
    );
    const blockyPanel = evaluateContrast(
      DEFAULT_PRESET_THEME.colors.text,
      DEFAULT_PRESET_THEME.colors.panel,
    );
    expect(blockyBg.passesAA).toBe(true);
    expect(blockyPanel.passesAA).toBe(true);
  });

  it('flags low contrast combinations below 4.5:1', () => {
    const low = evaluateContrast('#777777', '#555555');
    expect(low.passesAA).toBe(false);
    expect(low.ratio).toBeLessThan(4.5);
  });
});
