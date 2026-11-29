import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const repository = fileURLToPath(new URL('../', import.meta.url));

test('Shuffle Lab build includes the accessible narrated walkthrough media', t => {
  const output = mkdtempSync(join(tmpdir(), 'seniormode-shuffle-pages-'));
  t.after(() => rmSync(output, { recursive: true, force: true }));
  execFileSync(process.execPath, [join(repository, 'scripts', 'build-shuffle-lab.js'), output], { cwd: repository });

  const page = readFileSync(join(output, 'shuffle', 'index.html'), 'utf8');
  const player = page.slice(page.indexOf('id="walkthrough-video"'), page.indexOf('id="walkthrough-transcript"'));
  assert.match(player, /<video controls playsinline preload="none"/);
  assert.match(player, /<track kind="captions"[^>]+label="English">/);
  assert.match(page, /Read the narration transcript/);
  assert(statSync(join(output, 'shuffle', 'media', 'shuffle-walkthrough.mp4')).size > 0);
  assert(statSync(join(output, 'shuffle', 'media', 'shuffle-walkthrough-poster.png')).size > 0);
  assert.match(readFileSync(join(output, 'shuffle', 'media', 'shuffle-walkthrough.en.vtt'), 'utf8'), /^WEBVTT/);
});
