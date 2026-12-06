import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(join(here, '..', 'src', 'components', 'ReadingShelf.vue'), 'utf8');

test('reading shelf uses a 3:4 poster card with a blurred whole-cover backdrop', () => {
  assert.match(source, /book-cover-blur/);
  assert.match(source, /aspect-ratio:\s*3\s*\/\s*4/);
  assert.match(source, /object-fit:\s*contain/);
  assert.match(source, /max-width:\s*320px/);
  assert.match(source, /max-width:\s*960px/);
});

test('reading shelf no longer uses the old fixed-height mobile cover', () => {
  assert.doesNotMatch(source, /height:\s*120px/);
});

test('reading shelf cards open an accessible book details modal', () => {
  assert.match(source, /<BookDetailsModal/);
  assert.match(source, /aria-haspopup="dialog"/);
  assert.match(source, /View details for/);
  assert.match(source, /book-card-trigger/);
  assert.doesNotMatch(source, /class="book-link"/);
});
