import test from 'node:test';
import assert from 'node:assert/strict';
import { calculatePageLayout, STANDARD_PAGE_SIZES, MARGIN_VALUES } from './pdfDimensions';

test('calculatePageLayout with original size preserves exact image dimensions with zero margins', () => {
  const result = calculatePageLayout({
    imgWidth: 1920,
    imgHeight: 1080,
    pageSize: 'original',
    orientation: 'auto',
    fitMode: 'fit',
    margin: 'none',
  });

  assert.equal(result.pageWidth, 1920);
  assert.equal(result.pageHeight, 1080);
  assert.equal(result.imageX, 0);
  assert.equal(result.imageY, 0);
  assert.equal(result.imageWidth, 1920);
  assert.equal(result.imageHeight, 1080);
});

test('calculatePageLayout with 90 degree rotation swaps effective width and height in original mode', () => {
  const result = calculatePageLayout({
    imgWidth: 1920,
    imgHeight: 1080,
    rotation: 90,
    pageSize: 'original',
    orientation: 'auto',
    fitMode: 'fit',
    margin: 'none',
  });

  assert.equal(result.pageWidth, 1080);
  assert.equal(result.pageHeight, 1920);
  assert.equal(result.imageWidth, 1080);
  assert.equal(result.imageHeight, 1920);
});

test('calculatePageLayout with A4 portrait applies correct dimensions and fits image', () => {
  const a4 = STANDARD_PAGE_SIZES.a4;
  const result = calculatePageLayout({
    imgWidth: 1000,
    imgHeight: 500, // Landscape image on portrait A4
    pageSize: 'a4',
    orientation: 'portrait',
    fitMode: 'fit',
    margin: 'none',
  });

  assert.equal(result.pageWidth, a4.width);
  assert.equal(result.pageHeight, a4.height);
  // Width should take entire page width, height proportional
  assert.equal(result.imageWidth, a4.width);
  assert.equal(Math.round(result.imageHeight), Math.round(a4.width / 2));
  assert.equal(result.imageX, 0);
  assert.ok(result.imageY > 0, 'Image should be vertically centered');
});

test('calculatePageLayout applies margins properly', () => {
  const marginPt = MARGIN_VALUES.medium;
  const result = calculatePageLayout({
    imgWidth: 600,
    imgHeight: 600,
    pageSize: 'letter',
    orientation: 'portrait',
    fitMode: 'fit',
    margin: 'medium',
  });

  assert.ok(result.imageX >= marginPt, 'imageX must respect margin');
  assert.ok(result.imageY >= marginPt, 'imageY must respect margin');
  assert.ok(result.imageWidth <= result.pageWidth - marginPt * 2, 'imageWidth must respect margin');
});
