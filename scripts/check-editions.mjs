import { locales, stem } from './languages.mjs';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';

const base = process.argv[2];
assert(/^[0-9a-f]{40}$/.test(base), 'Pass the base commit SHA');
const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 });
const current = new Map(locales.map(locale => [locale, JSON.parse(readFileSync('artifacts/' + locale + '/' + stem(locale) + '.json')).templates]));
for (const path of git('ls-tree', '-r', '--name-only', base, 'templates').split('\n').filter(Boolean)) {
  const pack = JSON.parse(git('show', base + ':' + path));
  if (pack.version !== 2) continue;
  const [old] = pack.templates;
  // Before the directory split the only published v2 package was simplified Chinese.
  const parts = path.split('/');
  const locale = parts.length === 3 ? 'zh' : parts[1];
  const item = current.get(locale).find(entry => entry.id === old.id);
  assert(item, path + ' lost its language or permanent ID. Keep it even when moving a file.');
  assert(item.format === old.format, path + ' changed format. Create a new template.');
  assert(isDeepStrictEqual(old, item) || item.edition > old.edition, path + ' needs a higher edition');
}
