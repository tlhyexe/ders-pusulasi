import fs from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const buildDir = path.join(root, 'dist-single');
let html = await fs.readFile(path.join(buildDir, 'index.html'), 'utf8');
const scriptTag = html.match(/<script[^>]+src="([^"]+\.js)"[^>]*><\/script>/i)?.[0];
const scriptMatch = scriptTag?.match(/src="([^"]+\.js)"/i);
const jsPath = scriptMatch?.[1];
const cssTag = html.match(/<link[^>]+href="([^"]+\.css)"[^>]*>/i)?.[0];
const cssPath = cssTag?.match(/href="([^"]+\.css)"/i)?.[1];
if (!jsPath || !scriptTag) throw new Error('Derlenmiş JavaScript dosyası bulunamadı.');
const jsFile = path.join(buildDir, decodeURIComponent(jsPath.replace(/^\.\//, '')));
let js = await fs.readFile(jsFile, 'utf8');
js = js.replace(/<\/script/gi, '<\\/script');
html = html.replace(/<meta[^>]+http-equiv="Content-Security-Policy"[^>]*>/i, '');
if (cssPath) {
  const css = await fs.readFile(path.join(buildDir, decodeURIComponent(cssPath.replace(/^\.\//, ''))), 'utf8');
  html = html.replace(cssTag, () => `<style>${css}</style>`);
}
html = html.replace(scriptTag, () => `<script type="module">${js}</script>`);
if (html.includes(scriptTag) || (cssTag && html.includes(cssTag))) throw new Error('Tek dosyaya gömülemeyen varlık kaldı.');
const output = path.join(root, 'docs');
await fs.mkdir(output, { recursive: true });
await fs.writeFile(path.join(output, 'index.html'), html, 'utf8');
await fs.rm(buildDir, { recursive: true, force: true });
console.log(`GitHub Pages web sürümü oluşturuldu: ${path.join(output, 'index.html')}`);
