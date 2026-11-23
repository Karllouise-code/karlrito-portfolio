import test from 'node:test';
import assert from 'node:assert/strict';
import { books, sortBooks } from '../src/data/books.js';

test('books data has required fields and valid values', () => {
  assert.ok(books.length > 0);
  for (const book of books) {
    assert.equal(typeof book.title, 'string');
    assert.ok(book.title.length > 0);
    assert.equal(typeof book.author, 'string');
    assert.ok(book.author.length > 0);
    assert.ok(['reading', 'finished'].includes(book.status));
    assert.equal(typeof book.rating, 'number');
    assert.ok(book.rating >= 0 && book.rating <= 5);
    assert.equal(typeof book.note, 'string');
    assert.ok(book.note.length > 0);
    assert.equal(typeof book.cover, 'string');
    assert.equal(typeof book.link, 'string');
    assert.equal(typeof book.finishedDate, 'string');
  }
});

test('sortBooks puts reading first and finished newest first', () => {
  const result = sortBooks([
    { title: 'Old', status: 'finished', finishedDate: '2026-01-01' },
    { title: 'New', status: 'finished', finishedDate: '2026-11-01' },
    { title: 'Now', status: 'reading' },
  ]);
  assert.deepEqual(result.map((book) => book.title), ['Now', 'New', 'Old']);
});

test('sortBooks does not mutate the input array', () => {
  const input = [
    { title: 'Old', status: 'finished', finishedDate: '2026-01-01' },
    { title: 'Now', status: 'reading' },
  ];
  sortBooks(input);
  assert.deepEqual(input.map((book) => book.title), ['Old', 'Now']);
});
