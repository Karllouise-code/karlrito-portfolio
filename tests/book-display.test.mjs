import test from 'node:test';
import assert from 'node:assert/strict';
import { formatFinishedDate, initials, starClass } from '../src/utils/bookDisplay.js';

test('initials returns the first two initials', () => {
  assert.equal(initials('The Book Thief'), 'TB');
  assert.equal(initials('Strange Houses (The Strange Series, #2)'), 'SH');
  assert.equal(initials(''), '');
});

test('starClass returns full, half, and empty icons', () => {
  assert.equal(starClass(4, 1), 'bi bi-star-fill');
  assert.equal(starClass(4, 5), 'bi bi-star');
  assert.equal(starClass(3.5, 4), 'bi bi-star-half');
});

test('formatFinishedDate formats month and year', () => {
  assert.equal(formatFinishedDate('2026-11-27'), 'Nov 2026');
  assert.equal(formatFinishedDate('2019-01'), 'Jan 2019');
  assert.equal(formatFinishedDate(''), '');
});

test('formatFinishedDate falls back when month is missing or invalid', () => {
  assert.equal(formatFinishedDate('2026'), '2026');
  assert.equal(formatFinishedDate('not-a-date'), 'not-a-date');
});
