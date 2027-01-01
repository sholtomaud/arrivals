import { test, expect } from '@playwright/test';
import { createHash } from 'node:crypto';
import fs from 'node:fs';

// The reviewed reference images for visual.spec.js, by SHA-256. This file is
// sealed by the proof lock, so a changed image (or a new or missing one)
// needs the maintainer's allow-test-change label, like any test change.
// Rewritten by scripts/visual-hashes.ts (the update-screenshots workflow).
const BASELINES = {
  // BEGIN BASELINES
  'board-dark-chromium-linux.png':
    'e7457154df65ae5b0988fe68e98ec7f8496507ccc5b22426ad0dbbd697e48bae',
  'board-light-chromium-linux.png':
    '3906dc421ffb017d83f75a6a2fcc7de9d7f492467182ee5e7472a1ddd7c66185',
  'on-the-train-chromium-linux.png':
    '79196d4bf863eadcf7768d3074101895238a948ce466701566113d81f1a8ebe8',
  'queensland-chromium-linux.png':
    '40166f8c11082cd9a0e2461965e987c26085f9254a2bab3ad1bdebc803d16ec4',
  'settings-dark-chromium-linux.png':
    '95b443ad00589a1be2d3e63c36627cbeb7e60114636bd113dabb963022c185f6',
  'settings-light-chromium-linux.png':
    '2dc4534df9a52c11509021583fd14d884614d917ed0083cb7d32f502ac5e7daf',
  'timetable-chromium-linux.png':
    '28a84258920962ef2073bf06c1cc846f52d8c7103cfbd57d1e1578fc016177f7',
  // END BASELINES
};

const DIR = new URL('./visual.spec.js-snapshots/', import.meta.url);

test('the screenshot reference images are the reviewed ones', () => {
  const files = fs.existsSync(DIR)
    ? fs.readdirSync(DIR).filter((f) => f.endsWith('.png'))
    : [];
  expect(files.sort()).toEqual(Object.keys(BASELINES).sort());
  for (const file of files) {
    const sha = createHash('sha256')
      .update(fs.readFileSync(new URL(file, DIR)))
      .digest('hex');
    expect(sha, file).toBe(BASELINES[file]);
  }
  // visual.spec.js has seven screens.
  expect(files.length).toBe(7);
});
