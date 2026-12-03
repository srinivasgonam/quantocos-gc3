/**
 * Every page and every card uses the single brand gold theme, so the whole site
 * matches the home page's palette and gradients. Per-category accents have been
 * disabled (see the THEMES section in src/styles/tokens.css) and must stay so.
 * Categories differ by DESIGN STYLE, not colour: see src/data/categories.ts,
 * src/styles/categories.css and DESIGN-SYSTEM.md §5 "Category themes".
 */
import type { TrackId } from './commercial';

export type ThemeId = 'brand' | TrackId | 'solutions' | 'industries' | 'company';

/** Theme for any page: always the brand gold. */
export function themeFor(_pageId: string): ThemeId {
  return 'brand';
}
