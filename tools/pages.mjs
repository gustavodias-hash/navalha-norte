// The pages of the site, one per language, shared by the other tools.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const PUBLIC = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
export const PAGES = [
  { pt: 'index.html', en: 'en/index.html' },
  { pt: '404.html', en: 'en/404.html' },
];
export const FILES = PAGES.flatMap(({ pt, en }) => [pt, en]);
