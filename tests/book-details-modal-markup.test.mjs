import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(join(here, '..', 'src', 'components', 'BookDetailsModal.vue'), 'utf8');

test('book details modal uses a native dialog with accessible content', () => {
  assert.match(source, /<dialog/);
  assert.match(source, /showModal\(/);
  assert.match(source, /aria-labelledby="book-modal-title"/);
  assert.match(source, /aria-label="Close book details"/);
  assert.match(source, /View on Goodreads/);
  assert.match(source, /View all my reviews/);
  assert.match(source, /goodreadsProfileUrl/);
});

test('book details modal animates open and close through one close path', () => {
  assert.match(source, /@starting-style/);
  assert.match(source, /is-closing/);
  assert.match(source, /@cancel\.prevent="requestClose"/);
  assert.match(source, /prefers-reduced-motion/);
  assert.match(source, /requestClose/);
  assert.doesNotMatch(source, /const hide =/);
});

test('book details modal has a drag-to-dismiss handle', () => {
  assert.match(source, /class="book-modal-grab"[\s\S]*?aria-hidden="true"/);
  assert.match(source, /@pointerdown="onDragStart"/);
  assert.match(source, /@pointermove="onDragMove"/);
  assert.match(source, /@pointerup="onDragEnd"/);
  assert.match(source, /@pointercancel="onDragCancel"/);
  assert.match(source, /setPointerCapture/);
  assert.match(source, /shouldDismissDrag/);
  assert.match(source, /modalDrag/);
});
