import { V2_PAGES } from './public-sitemap-v2.ts';

// Owner requested live editorial review on 30 November 2026.
// Keep this list explicit: future V2 pages require their own publication decision.
export const MODULAR_PUBLIC_REFS = [
  '7.1', '7.2', '7.2.1', '7.2.2', '7.2.3', '7.2.4', '7.2.5',
  '7.2.6', '7.2.7', '7.2.8', '7.2.9', '7.3', '7.4', '7.4.1', '7.5', '7.6',
] as const;
const refs: ReadonlySet<string> = new Set(MODULAR_PUBLIC_REFS);
export const MODULAR_PUBLIC_PAGES = V2_PAGES.filter(p => p.mode === 'review' && refs.has(p.ref));
export const MODULAR_ENQUIRY_ALIAS = '/modular/enquire-now';
export function isModularPublicPath(path: string): boolean {
  return MODULAR_PUBLIC_PAGES.some(p => p.path === path);
}
export function isModularEditorialPath(path: string): boolean {
  return path === '/modular' || path === MODULAR_ENQUIRY_ALIAS || isModularPublicPath(path);
}
