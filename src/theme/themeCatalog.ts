import blockyJson from '../../public/themes/blocky.json';
import { ThemeSchema, type ThemeConfig } from './themeSchema';

export const PRESET_THEMES: ThemeConfig[] = [
  ThemeSchema.parse(blockyJson),
];

export const DEFAULT_PRESET_THEME: ThemeConfig = PRESET_THEMES[0];
export const FALLBACK_PRESET_THEME: ThemeConfig = PRESET_THEMES[0];

export function isPresetThemeId(themeId: string): boolean {
  return PRESET_THEMES.some((preset) => preset.id === themeId);
}

export function findPresetTheme(themeId: string): ThemeConfig | undefined {
  return PRESET_THEMES.find((preset) => preset.id === themeId);
}
