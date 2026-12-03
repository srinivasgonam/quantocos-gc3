import type { TrackId } from '../data/commercial';

export interface Meta { title: string; description: string }
export interface TitledText { title: string; text: string }
export interface Tagged extends TitledText { tag: string }
export interface QA { q: string; a: string }
export interface Stat { value: string; label: string }

/** Reusable 11-part landing page (capabilities, solutions, industries). */
export interface Landing {
  id: string;
  kind: 'capability' | 'solution' | 'industry';
  meta: Meta;
  eyebrow: string;
  title: string;
  intro: string;
  /** Primary track for capability pages; track mix for solution/industry pages. */
  tracks: TrackId[];
  /** Short value proposition (home "What it is" for capabilities). */
  value?: string;
  /** Home-page "Problems it solves" (capabilities only). */
  problems?: string[];
  /** Home-page illustrative scenario. */
  scenario?: { label: 'month' | 'project'; text: string };
  friction: { title: string; items: TitledText[] };
  deliverables: { title: string; intro: string; items: Tagged[] };
  process: { title: string; intro: string; items: TitledText[] };
  fit: { title: string; text: string; list: string[] };
  faq: { title: string; intro: string; items: QA[] };
  back: { label: string; page: string };
  next: { label: string; page: string };
  cta: { title: string; text: string };
}

export interface HubCard { page: string; title: string; text: string; tracks?: string; price?: string }
