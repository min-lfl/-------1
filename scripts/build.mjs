import { cp, mkdir, readFile, stat } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const source = new URL('public/', root);
const html = await readFile(new URL('index.html', source), 'utf8');
// Fail before deployment if a referenced local image, stylesheet or script is missing.
const paths = new Set([...html.matchAll(/\b(?:src|href)="([^"]+)"/g)].map(match => match[1]));
for (const relativePath of paths) {
  if (/^(?:#|[a-z][a-z\d+.-]*:|\/\/)/i.test(relativePath)) continue;
  const file = new URL(relativePath, source);
  if (!file.href.startsWith(source.href)) throw new Error(`Asset outside public: ${relativePath}`);
  if (!(await stat(file)).isFile()) throw new Error(`Missing asset: ${relativePath}`);
}
await mkdir(new URL('dist/', root), { recursive: true });
await cp(source, new URL('dist/', root), { recursive: true });
console.log('Build successful: dist/index.html and all referenced assets are ready.');
