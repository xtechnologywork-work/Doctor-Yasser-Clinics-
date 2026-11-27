// Builds a single self-contained HTML file (video, images, fonts, CSS and JS embedded) for
// presenting the site without a web server. Output: preview/doctor-yasser-clinics-preview.html
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(root, 'dist-preview');
const env = { ...process.env, VITE_PREVIEW: '1', OUT_DIR: 'dist-preview', SSR_DIR: 'dist-preview-ssr' };
const run = (cmd) => execSync(cmd, { cwd: root, stdio: 'inherit', env });

run('npx vite build --outDir dist-preview');
run('npx vite build --ssr src/entry-server.tsx --outDir dist-preview-ssr');
run('node scripts/prerender.mjs');

const b64 = (file, type) => `data:${type};base64,${readFileSync(file).toString('base64')}`;
let html = readFileSync(resolve(out, 'index.html'), 'utf8');

// Images: largest WebP of each still, embedded once in a lookup table and in the static markup.
const imgDir = resolve(root, 'public/images');
const largest = {};
for (const f of readdirSync(imgDir)) {
  const m = f.match(/^(.+)-(\d+)\.webp$/);
  if (m && (!largest[m[1]] || +m[2] > largest[m[1]].w)) largest[m[1]] = { w: +m[2], f };
}
const assets = {};
for (const [name, { f }] of Object.entries(largest)) assets[name] = b64(resolve(imgDir, f), 'image/webp');
html = html.replace(/\.\/images\/([a-z-]+)-\d+\.(?:webp|jpg)/g, (all, name) => assets[name] ?? all);

// Video: one H.264 file, referenced by the hero <video> in the markup; the app reuses it from there.
html = html.replace('./media/clinic-walkthrough-preview.mp4', b64(resolve(root, 'source-media/clinic-walkthrough-preview.mp4'), 'video/mp4'));

// Head clean-up: no external preloads, social tags or files.
html = html
  .replace(/<link rel="preload"[^>]*>\s*/g, '')
  .replace(/<link rel="apple-touch-icon"[^>]*>\s*/g, '')
  .replace(/<meta (property="og:image|name="twitter:image)[^>]*>\s*/g, '')
  .replace('href="./favicon.svg"', `href="${b64(resolve(root, 'public/favicon.svg'), 'image/svg+xml')}"`);

// CSS and JS inline.
html = html.replace(/<link rel="stylesheet"[^>]*href="\.\/(assets\/[^"]+\.css)"[^>]*>/, (_, p) => `<style>${readFileSync(resolve(out, p), 'utf8')}</style>`);
html = html.replace(/<script type="module" crossorigin src="\.\/(assets\/[^"]+\.js)"><\/script>/, (_, p) => {
  const js = readFileSync(resolve(out, p), 'utf8').replace(/<\/script/gi, '<\\/script');
  return `<script>window.__ASSETS=${JSON.stringify(assets)}</script>\n<script type="module">${js}</script>`;
});

mkdirSync(resolve(root, 'preview'), { recursive: true });
const dest = resolve(root, 'preview/doctor-yasser-clinics-preview.html');
writeFileSync(dest, html);
rmSync(out, { recursive: true, force: true });
console.log(`Preview written: ${dest} (${(html.length / 1024 / 1024).toFixed(1)} MB)`);
