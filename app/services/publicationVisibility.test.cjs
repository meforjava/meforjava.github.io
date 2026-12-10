const assert = require('node:assert/strict');
const { test } = require('node:test');
const { publicationDay, isPublished, isValidPublicationDate } = require('./publicationVisibility.cjs');

test('publication date is inclusive and drafts remain hidden', () => {
  const today = '2026-12-02';
  assert.equal(isPublished({ date: '2026-12-01', draft: false }, today), true);
  assert.equal(isPublished({ date: today, draft: false }, today), true);
  assert.equal(isPublished({ date: '2026-12-03', draft: false }, today), false);
  assert.equal(isPublished({ date: today, draft: false }, today), false);
});

test('publication day changes at midnight in São Paulo', () => {
  assert.equal(publicationDay(new Date('2026-12-02T02:59:59Z')), '2026-12-01');
  assert.equal(publicationDay(new Date('2026-12-02T03:00:00Z')), '2026-12-02');
});

test('invalid dates do not publish', () => {
  assert.equal(isValidPublicationDate('2026-02-30'), false);
  assert.equal(isPublished({ date: '2026-02-30', draft: false }, '2026-12-02'), false);
  assert.equal(isPublished({ date: 'December 2, 2026', draft: false }, '2026-12-02'), false);
});
