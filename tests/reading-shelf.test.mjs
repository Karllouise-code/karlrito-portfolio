import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { books, goodreadsProfileUrl, sortBooks } from '../src/data/books.js';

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

test('book data includes Goodreads links and The Book Thief as the only reading book', () => {
  assert.equal(goodreadsProfileUrl, 'https://www.goodreads.com/review/list/128431182-karl-louise-rito');
  assert.equal(books.length, 10);

  const readingBooks = books.filter((book) => book.status === 'reading');
  assert.deepEqual(readingBooks.map((book) => book.title), ['The Book Thief']);
  assert.equal(sortBooks(books)[0].title, 'The Book Thief');

  for (const book of books) {
    assert.match(book.link, /^https:\/\/www\.goodreads\.com\/book\/show\//);
  }

  const bookThief = books.find((book) => book.title === 'The Book Thief');
  assert.equal(bookThief.author, 'Markus Zusak');
  assert.equal(bookThief.rating, 0);
  assert.equal(bookThief.finishedDate, '');
  assert.equal(bookThief.cover, '/images/books/the-book-thief.jpg');
  assert.ok(existsSync(new URL('../public/images/books/the-book-thief.jpg', import.meta.url)));

  const strangeBuildings = books.find((book) => book.title === 'Strange Buildings');
  assert.equal(strangeBuildings.status, 'finished');
  assert.equal(strangeBuildings.rating, 3);

  const strangeHouses = books.find((book) => book.title.startsWith('Strange Houses'));
  assert.equal(strangeHouses.status, 'finished');
  assert.equal(strangeHouses.rating, 3);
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
