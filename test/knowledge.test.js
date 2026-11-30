import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { createKnowledge } from '../src/knowledge.js';
import { categories, formatPattern, parsePattern, readPatterns } from '../src/patterns.js';

test('loads the entire source corpus and preserves its structured contract', () => {
  const records = readPatterns();
  assert(records.length >= 100);
  assert.deepEqual([...new Set(records.map(r => r.category))].sort(), [...categories].sort());
  assert(records.every(r => r.sources.length > 0 && r.decisions.length >= 2 && r.checks.length >= 2));
  const sentenceSegmenter = new Intl.Segmenter('en', { granularity: 'sentence' });
  for (const record of records) {
    for (const field of ['discoveryAppliesWhen', 'discoveryCaveat']) {
      assert.equal([...sentenceSegmenter.segment(record[field])].length, 1, `${record.id} ${field}`);
      assert.match(record[field], /[.!?]$/u, `${record.id} ${field} punctuation`);
    }
  }
  const sample = records.find(r => r.id === 'music-shuffle');
  assert.match(formatPattern(sample), /Fisher–Yates/);
  assert.match(formatPattern(sample), /## Verification/);
  assert.throws(() => parsePattern('---\nid: invalid\n---\nhello'), /must have required property/);
});

test('ranks practical queries, limits results and keeps filter syntax literal', t => {
  const index = createKnowledge();
  t.after(() => index.close());
  assert.equal(index.search('karışık çalma aynı sanatçı')[0].id, 'music-shuffle');
  assert.equal(index.search('double charge payment retry')[0].id, 'payment-idempotency');
  assert.equal(index.search('infinite scroll duplicates cursor pagination')[0].id, 'cursor-pagination');
  assert.deepEqual(index.search('the and to !!!'), []);
  assert.deepEqual(index.search('Xylophonenebulazoom'), []);
  assert(index.search('near "payment" -1') instanceof Array);
  assert(index.search('cache', { category: 'data', limit: 1 }).every(r => r.category === 'data'));
  assert.equal(index.search('cache', { limit: 1 }).length, 1);
  assert.throws(() => index.search('cache', { limit: 21 }), /Limit/);
  assert.throws(() => index.search('cache', { category: 'bad' }), /Unknown category/);
  assert.throws(() => index.get('../../private'), /Unknown pattern/);
  assert.throws(() => index.search('x'.repeat(513)), /512/);
});

test('metadata index links to the canonical records', () => {
  const catalog = new URL('../skills/seniormode/references/catalog/index.json', import.meta.url);
  const index = JSON.parse(readFileSync(catalog, 'utf8'));
  assert.deepEqual(index.map(r => r.id), readPatterns().map(r => r.id));
  const canonical = new Map(readPatterns().map(record => [record.id, record]));
  for (const row of index) {
    const file = new URL(`../knowledge/${row.path}`, catalog);
    const record = parsePattern(readFileSync(file, 'utf8'));
    assert.equal(record.id, row.id);
    const selected = canonical.get(row.id).decisions[canonical.get(row.id).discoveryDecision];
    assert.equal(row.appliesWhen, canonical.get(row.id).discoveryAppliesWhen);
    assert.equal(row.keyLimitation, canonical.get(row.id).discoveryCaveat);
    assert.equal(row.keyTradeoff, selected.tradeoff);
  }
});

test('full metadata phrases preserve focus while broad discovery remains available', t => {
  const index = createKnowledge();
  t.after(() => index.close());

  const focused = index.search('karışık çalma aynı sanatçı', { limit: 10 });
  assert.equal(focused[0].id, 'music-shuffle');
  assert(!focused.some(record => record.id === 'geometry-coordinate-systems'));
  assert(index.search('cache', { limit: 6 }).length > 1);
});

test('MCP discovery returns the selected canonical decision and a bounded heuristic score', t => {
  const index = createKnowledge();
  t.after(() => index.close());
  const result = index.searchForMcp('artist aware shuffle', { limit: 1 })[0];
  assert.equal(result.id, 'music-shuffle');
  assert.equal(result.appliesWhen, 'The product prioritizes perceived variety.');
  assert.equal(result.keyLimitation, 'If one artist dominates the playlist, avoiding same-artist neighbors may be impossible.');
  assert.equal(result.keyTradeoff, 'Constrained schedules sacrifice permutation uniformity.');
  assert.equal(result.relevanceScore, 100);
  assert.deepEqual(Object.keys(index.search('artist aware shuffle', { limit: 1 })[0]),
    ['id', 'title', 'category', 'summary', 'path']);
  for (const row of index.searchForMcp('shuffle', { limit: 5 })) {
    assert(Number.isInteger(row.relevanceScore) && row.relevanceScore >= 0 && row.relevanceScore <= 100);
    assert(row.appliesWhen && row.keyLimitation && row.keyTradeoff);
  }
  assert.deepEqual(index.searchForMcp('unmatchablezzxy123'), []);
});

test('canonical search summaries reject multiple sentences', () => {
  const path = new URL('../skills/seniormode/references/knowledge/product/music-shuffle.md', import.meta.url);
  const raw = readFileSync(path, 'utf8');
  assert.throws(() => parsePattern(raw.replace(
    /^(discoveryAppliesWhen:) .*$/m,
    '$1 "The behavior fits this case. A second sentence is too much."',
  )), /discoveryAppliesWhen must be one complete sentence/);
  assert.throws(() => parsePattern(raw.replace(
    /^(discoveryCaveat:) .*$/m,
    '$1 "The caveat is concise. This second sentence is not."',
  )), /discoveryCaveat must be one complete sentence/);
});
