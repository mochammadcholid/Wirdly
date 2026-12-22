import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT_DIR = resolve('.');
const OUT_DIR = join(ROOT_DIR, 'www');

const EXCLUDED_NAMES = new Set([
  '.git',
  '.github',
  '.gitignore',
  '.nojekyll',
  '.well-known',
  '.DS_Store',
  'android',
  'ios',
  'node_modules',
  'scripts',
  'www',
  'README.md',
  'package.json',
  'package-lock.json',
  'capacitor.config.json',
  'capacitor.config.ts',
]);

if (existsSync(OUT_DIR)) {
  rmSync(OUT_DIR, { recursive: true, force: true });
}
mkdirSync(OUT_DIR, { recursive: true });

let copiedCount = 0;
for (const entry of readdirSync(ROOT_DIR)) {
  if (EXCLUDED_NAMES.has(entry)) continue;
  const src = join(ROOT_DIR, entry);
  const dest = join(OUT_DIR, entry);
  cpSync(src, dest, { recursive: true });
  copiedCount++;
}

console.log(`Built web assets into www/ (${copiedCount} top-level entries copied).`);
