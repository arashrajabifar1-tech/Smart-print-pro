(function(root){
  'use strict';

  function encodeImageData(imageData, options) {
    const opts = options || {};
    const srcWidth = Number(imageData && imageData.width);
    const srcHeight = Number(imageData && imageData.height);
    const src = imageData && imageData.data;
    const width = Number(opts.width || 384);
    const threshold = Math.max(0, Math.min(255, Number(opts.threshold ?? 168)));
    const maxHeight = Math.max(1, Math.min(8192, Number(opts.maxHeight || 8192)));
    const rotate180 = opts.rotate180 !== false;
    const dither = opts.dither !== false;

    if (!Number.isInteger(srcWidth) || !Number.isInteger(srcHeight) || srcWidth < 1 || srcHeight < 1 || !src || src.length !== srcWidth * srcHeight * 4) {
      throw new Error('invalid-image-data');
    }
    if (!Number.isInteger(width) || width < 8 || width > 576 || width % 8 !== 0) {
      throw new Error('invalid-thermal-width');
    }
    if (srcWidth * srcHeight > 16000000) throw new Error('image-too-large');

    let height = Math.max(1, Math.round(srcHeight * width / srcWidth));
    if (height > maxHeight) height = maxHeight;
    if (width * height > 4500000) throw new Error('image-too-large');

    const gray = new Float32Array(width * height);
    for (let y = 0; y < height; y++) {
      const outY = rotate180 ? height - 1 - y : y;
      const sy = Math.min(srcHeight - 1, Math.round(outY * (srcHeight - 1) / Math.max(1, height - 1)));
      for (let x = 0; x < width; x++) {
        const outX = rotate180 ? width - 1 - x : x;
        const sx = Math.min(srcWidth - 1, Math.round(outX * (srcWidth - 1) / Math.max(1, width - 1)));
        const i = (sy * srcWidth + sx) * 4;
        const alpha = src[i + 3] / 255;
        const red = src[i] * alpha + 255 * (1 - alpha);
        const green = src[i + 1] * alpha + 255 * (1 - alpha);
        const blue = src[i + 2] * alpha + 255 * (1 - alpha);
        gray[y * width + x] = 0.299 * red + 0.587 * green + 0.114 * blue;
      }
    }

    const rowBytes = width / 8;
    const raster = new Uint8Array(rowBytes * height);
    const rowHasInk = new Uint8Array(height);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const i = y * width + x;
        const oldValue = gray[i];
        const black = oldValue < threshold;
        const quantized = black ? 0 : 255;
        if (black) { rowHasInk[y] = 1; raster[y * rowBytes + (x >> 3)] |= 0x80 >> (x & 7); } // YHK SPP reference payload encodes black dots as set bits.
        if (dither) {
          const error = oldValue - quantized;
          if (x + 1 < width) gray[i + 1] += error * 7 / 16;
          if (y + 1 < height) {
            if (x > 0) gray[i + width - 1] += error * 3 / 16;
            gray[i + width] += error * 5 / 16;
            if (x + 1 < width) gray[i + width + 1] += error / 16;
          }
        }
      }
    }

    let first = 0;
    while (first < height && !rowHasInk[first]) first++;
    if (first === height) throw new Error('empty-image');
    let last = height - 1;
    while (last > first && !rowHasInk[last]) last--;
    const croppedHeight = last - first + 1;
    const payload = raster.subarray(first * rowBytes, (last + 1) * rowBytes);
    const widthBytes = rowBytes;
    const header = new Uint8Array([
      0x1b, 0x40,                         // ESC @: initialise printer
      0x1d, 0x49, 0xf0, 0x19,             // YHK SPP start-print sequence
      0x1d, 0x76, 0x30, 0x00,             // GS v 0: raster bit image
      widthBytes & 0xff, (widthBytes >> 8) & 0xff,
      croppedHeight & 0xff, (croppedHeight >> 8) & 0xff
    ]);
    const footer = new Uint8Array([0x0a, 0x0a, 0x0a, 0x0a]);
    const result = new Uint8Array(header.length + payload.length + footer.length);
    result.set(header, 0);
    result.set(payload, header.length);
    result.set(footer, header.length + payload.length);
    if (result.length > 1024 * 1024) throw new Error('thermal-job-too-large');
    return result;
  }

  function createTestPattern() {
    const width = 384, height = 128;
    const data = new Uint8ClampedArray(width * height * 4);
    for (let i = 0; i < width * height; i++) data.set([255, 255, 255, 255], i * 4);
    const ink = (x, y) => data.set([0, 0, 0, 255], (y * width + x) * 4);
    for (let x = 8; x < width - 8; x++) {
      for (let t = 0; t < 3; t++) { ink(x, 8 + t); ink(x, 116 + t); }
    }
    for (let y = 8; y < 119; y++) { ink(8, y); ink(9, y); ink(width - 9, y); ink(width - 10, y); }
    for (let x = 24; x < 360; x += 24) for (let y = 28; y < 90; y++) if ((x / 24) % 2 === 0) ink(x, y);
    for (let y = 96; y < 108; y++) for (let x = 32; x < 352; x++) if ((x + y) % 3 === 0) ink(x, y);
    return { width, height, data };
  }

  root.SPPYhkRaster = Object.freeze({ encodeImageData, createTestPattern });
})(typeof globalThis !== 'undefined' ? globalThis : this);
