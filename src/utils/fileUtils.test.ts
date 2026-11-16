import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatBytes,
  isImageFile,
  sanitizeFilename,
  calculateBatchStats,
  isJpegFormat,
  isPngFormat,
} from './fileUtils';

test('formatBytes formats numbers properly', () => {
  assert.equal(formatBytes(0), '0 B');
  assert.equal(formatBytes(1024), '1 KB');
  assert.equal(formatBytes(1024 * 1024 * 4.5), '4.5 MB');
  assert.equal(formatBytes(1024 * 1024 * 1024 * 1.2), '1.2 GB');
});

test('isImageFile identifies image file extensions and mime types', () => {
  assert.equal(isImageFile({ type: 'image/jpeg', name: 'photo.jpg' }), true);
  assert.equal(isImageFile({ type: 'image/png', name: 'diagram.png' }), true);
  assert.equal(isImageFile({ type: '', name: 'picture.webp' }), true);
  assert.equal(isImageFile({ type: '', name: 'scan.bmp' }), true);
  assert.equal(isImageFile({ type: 'application/pdf', name: 'doc.pdf' }), false);
  assert.equal(isImageFile({ type: 'text/plain', name: 'notes.txt' }), false);
});

test('sanitizeFilename handles empty and invalid characters and ensures .pdf extension', () => {
  assert.equal(sanitizeFilename(''), 'Images_to_PDF.pdf');
  assert.equal(sanitizeFilename('my_report'), 'my_report.pdf');
  assert.equal(sanitizeFilename('already.pdf'), 'already.pdf');
  assert.equal(sanitizeFilename('bad/name:here?'), 'bad-name-here-.pdf');
});

test('calculateBatchStats computes total count and size', () => {
  const items = [{ size: 1000 }, { size: 2000 }, { size: 3000 }];
  const stats = calculateBatchStats(items);
  assert.equal(stats.count, 3);
  assert.equal(stats.totalSize, 6000);
});

test('isJpegFormat and isPngFormat detect exact formats', () => {
  assert.equal(isJpegFormat('image/jpeg', 'file.jpg'), true);
  assert.equal(isJpegFormat('', 'photo.JPEG'), true);
  assert.equal(isJpegFormat('image/png', 'file.png'), false);

  assert.equal(isPngFormat('image/png', 'file.png'), true);
  assert.equal(isPngFormat('', 'graphic.PNG'), true);
  assert.equal(isPngFormat('image/jpeg', 'file.jpg'), false);
});
