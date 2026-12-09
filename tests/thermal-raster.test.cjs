const test = require('node:test');
const assert = require('node:assert/strict');
require('../www/thermal-raster.js');
const { encodeImageData, createTestPattern } = globalThis.SPPYhkRaster;

function image(width, height, colorAt) {
  const data = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) data.set([...colorAt(x, y), 255], (y * width + x) * 4);
  return { width, height, data };
}

test('YHK payload contains reset, start sequence, GS v 0 header and feed footer', () => {
  const src = image(8, 2, () => [0, 0, 0]);
  const out = encodeImageData(src, { width: 8, rotate180: false, dither: false });
  assert.deepEqual([...out.slice(0, 10)], [0x1b, 0x40, 0x1d, 0x49, 0xf0, 0x19, 0x1d, 0x76, 0x30, 0x00]);
  assert.deepEqual([...out.slice(10, 14)], [1, 0, 2, 0]);
  assert.deepEqual([...out.slice(-4)], [10, 10, 10, 10]);
});

test('YHK raster uses reference polarity: black is set and white is clear', () => {
  const src = image(8, 1, x => x < 4 ? [0, 0, 0] : [255, 255, 255]);
  const out = encodeImageData(src, { width: 8, rotate180: false, dither: false });
  assert.equal(out[14], 0xf0);
});

test('blank rows are cropped without dropping printed rows', () => {
  const src = image(8, 4, (x, y) => y === 1 || y === 2 ? [0, 0, 0] : [255, 255, 255]);
  const out = encodeImageData(src, { width: 8, rotate180: false, dither: false });
  assert.deepEqual([...out.slice(12, 14)], [2, 0]);
});

test('fully blank image is rejected rather than printing a blank feed', () => {
  const src = image(8, 3, () => [255, 255, 255]);
  assert.throws(() => encodeImageData(src, { width: 8, dither: false }), /empty-image/);
});

test('test pattern stays within 384-dot thermal head width', () => {
  const src = createTestPattern();
  assert.equal(src.width, 384);
  assert.equal(src.data.length, 384 * src.height * 4);
  const out = encodeImageData(src);
  assert.ok(out.length > 14);
  assert.ok(out.length < 1024 * 1024);
});
