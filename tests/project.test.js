import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

test('Vite app entry files exist', () => {
  assert.ok(existsSync('index.html'));
  assert.ok(existsSync('src/main.jsx'));
  assert.ok(existsSync('src/styles.css'));
});

test('document declares Turkish language and application mount', () => {
  const html = readFileSync('index.html', 'utf8');
  assert.match(html, /<html lang="tr">/);
  assert.match(html, /id="root"/);
});

test('GitHub Pages base path matches repository name', () => {
  const config = readFileSync('vite.config.js', 'utf8');
  assert.match(config, /\/Turkish-Turkish\//);
});

test('homepage includes the core learning areas', () => {
  const app = readFileSync('src/main.jsx', 'utf8');
  for (const term of ['Dinleme', 'konuşma', 'okuma', 'yazmayı']) {
    assert.ok(app.toLocaleLowerCase('tr-TR').includes(term.toLocaleLowerCase('tr-TR')));
  }
});
test('approved Turkish Academy design tokens are present', () => {
  const tokens = readFileSync('src/design-tokens.css', 'utf8');
  for (const value of ['#173d35', '#315e50', '#ede9df', '#f8f6f0', '#c58b54']) {
    assert.ok(tokens.includes(value), `Missing approved brand token: ${value}`);
  }
  const styles = readFileSync('src/styles.css', 'utf8');
  assert.match(styles, /design-tokens\.css/);
  assert.match(styles, /--ink:var\(--color-ink\)/);
});
