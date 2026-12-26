import { locales, stem } from './languages.mjs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const formats = ['canvas', 'markdown', 'presentation', 'rich_text', 'spreadsheet'];
const ids = new Set();
const titles = new Set();
const libraries = new Map(locales.map(locale => [locale, []]));
const bytes = value => Buffer.byteLength(JSON.stringify(value));
function inspect(value, depth = 0, budget = { count: 0 }) {
  assert(++budget.count <= 100000 && depth <= 40, 'Content too large or deeply nested');
  if (typeof value === 'string') {
    assert(!value.includes('material:') && !/(?:^|\]\()\s*(javascript:|data:|blob:)/im.test(value), 'Unsafe or linked content');
    return;
  }
  if (!value || typeof value !== 'object') return;
  for (const [key, child] of Object.entries(value)) {
    assert(!['__proto__', 'constructor', 'prototype'].includes(key), 'Unsafe key');
    assert(!child || !['assetId', 'resourcePath', 'path', 'sourceUrl'].includes(key), 'Remove asset references');
    inspect(child, depth + 1, budget);
  }
}
function read(file) {
  const path = file.split('/');
  assert(path.length === 3 && libraries.has(path[0]) && formats.includes(path[1]) && /^[a-z0-9]+(-[a-z0-9]+)*\.json$/.test(path[2]), 'Use templates/<locale>/<format>/<slug>.json');
  const raw = readFileSync('templates/' + file);
  assert(raw.length <= 8*1024*1024);
  const pack = JSON.parse(raw);
  assert.deepEqual(Object.keys(pack).sort(), ['templates', 'version']);
  assert(pack.version === 2 && Array.isArray(pack.templates) && pack.templates.length === 1, 'Expected a single template export');
  const [item] = pack.templates;
  assert.deepEqual(Object.keys(item).sort(), ['category', 'content', 'edition', 'format', 'id', 'summary', 'title']);
  const { format, title, content: c } = item;
  assert.equal(format, path[1]);
  assert(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(item.id), 'Expected lowercase UUID v4');
  assert(!ids.has(item.id), 'Duplicate template ID');
  ids.add(item.id);
  assert(Number.isInteger(item.edition) && item.edition > 0 && item.edition <= 2147483647, 'Invalid edition');
  for (const [key, max] of Object.entries({ title:160, category:60, summary:500 })) {
    const text = item[key];
    assert(typeof text === 'string' && text === text.trim() && text.length > 0 && text.length <= max, 'Invalid ' + key);
  }
  assert(!titles.has(path[0] + '/' + format + '/' + title), 'Duplicate title within format');
  titles.add(path[0] + '/' + format + '/' + title);
  assert(bytes(c) <= 760*1024, 'Content exceeds 760 KiB');
  inspect(c);
  if (format === 'markdown') {
    assert(typeof c === 'string' && c.trim() && Buffer.byteLength(c) <= 512*1024);
    assert(!/\]\([a-f0-9-]{36}\)/i.test(c), 'Remove uploaded files');
  }
  if (format === 'rich_text') assert(Array.isArray(c) && c.length && c.every(block => Array.isArray(block.children)));
  if (format === 'canvas') assert(c.version === 1 && Array.isArray(c.scene.children) && c.scene.children.length);
  if (format === 'presentation') assert(c.schemaVersion === 2 && Array.isArray(c.slideOrder) && c.slideOrder.length && c.slideOrder.every(id => c.slides[id]?.id === id));
  if (format === 'spreadsheet') assert(Array.isArray(c.sheetOrder) && c.sheetOrder.length && c.sheetOrder.every(id => c.sheets[id]?.id === id));
  return item;
}
for (const file of readdirSync('templates', {recursive:true, withFileTypes:true}).filter(d => !d.isDirectory()).map(d => d.parentPath.slice('templates/'.length) + '/' + d.name).sort()) {
  try { const item = read(file); libraries.get(file.split('/')[0]).push(item); }
  catch (err) { throw new Error(file + ': ' + err.message, {cause:err}); }
}
for (const [locale, templates] of libraries) {
  assert(templates.length >= 1 && templates.length <= 50, locale + ' requires 1–50 templates');
  const body = JSON.stringify({version: 2, templates}) + '\n';
  assert(Buffer.byteLength(body) <= 8*1024*1024, 'Pack exceeds 8 MiB');
  const out = 'artifacts/' + locale + '/';
  mkdirSync(out, {recursive:true});
  const name = stem(locale) + '.json';
  const sha256 = createHash('sha256').update(body).digest('hex');
  const manifest = {version: 2, sha256, templates: templates.map(({id, edition, format, title}) => ({id, edition, format, title}))};
  writeFileSync(out + name, body);
  writeFileSync(out + stem(locale) + '.manifest.json', JSON.stringify(manifest) + '\n');
  writeFileSync(out + name + '.sha256', sha256 + '  ' + name + '\n');
  console.log(locale, name, templates.length, 'templates');
}
