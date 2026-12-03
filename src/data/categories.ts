/**
 * Category themes (see CATEGORY-THEMES.md and DESIGN-SYSTEM.md §5).
 * Every page belongs to one category. A category changes DESIGN STYLE only:
 * hero composition, picture positioning, section composition, card style,
 * background treatment and geometry motif. Colour stays the single brand gold;
 * the one per-category colour detail is a 1px --spec-* hairline (categories.css).
 * Locale pages share their en-US page id, so they inherit the same category.
 */

export type CategoryId =
  | 'core' | 'capabilities' | 'solutions' | 'industries' | 'model' | 'pricing' | 'resources' | 'company';

export type HeroVariant =
  | 'default' | 'showcase' | 'split' | 'editorial' | 'panorama' | 'blueprint' | 'compact' | 'magazine' | 'statement';

const PAGES_BY_CATEGORY: Record<Exclude<CategoryId, 'core'>, string[]> = {
  capabilities: ['capabilities', 'cap-creative', 'cap-digital', 'cap-strategy', 'cap-interactive', 'cap-automation', 'cap-remau'],
  solutions: ['solutions', 'sol-internal', 'sol-external', 'sol-growth', 'sol-operations'],
  industries: ['industries', 'ind-real-estate', 'ind-professional', 'ind-retail', 'ind-technology'],
  model: ['gc3', 'how', 'why'],
  pricing: ['pricing', 'pilot', 'calculator', 'custom-pod'],
  resources: ['resources', 'insights', 'faq'],
  company: ['about', 'structure', 'trust', 'security', 'contact'],
};

const CATEGORY_OF: Record<string, CategoryId> = Object.fromEntries(
  Object.entries(PAGES_BY_CATEGORY).flatMap(([cat, ids]) => ids.map((id) => [id, cat as CategoryId])),
);

/** Category for any page id; home, book, legal and 404 are 'core' (left exactly as they are). */
export function categoryFor(pageId: string): CategoryId {
  return CATEGORY_OF[pageId] ?? 'core';
}

export const HERO_VARIANT: Record<CategoryId, HeroVariant> = {
  core: 'default',
  capabilities: 'showcase',
  solutions: 'split',
  industries: 'panorama',
  model: 'blueprint',
  pricing: 'compact',
  resources: 'magazine',
  company: 'statement',
};

export const heroVariantFor = (pageId: string): HeroVariant => HERO_VARIANT[categoryFor(pageId)];
