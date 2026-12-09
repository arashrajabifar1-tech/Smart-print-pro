const test = require('node:test');
const assert = require('node:assert/strict');
require('../www/printer-compat.js');
const { classifyUsb } = globalThis.SPPPrinterCompat;

test('Samsung ML-1610 is identified as SPL2, never ESC/POS', () => {
  const result = classifyUsb({ vendorId: 0x04e8, productId: 0x3268, printerInterface: true });
  assert.equal(result.model, 'Samsung ML-1610');
  assert.equal(result.driverFamily, 'samsung-spl2');
  assert.equal(result.protocolHint, 'SPL2');
  assert.equal(result.compatibility, 'driver-required');
  assert.equal(result.escPosCompatible, false);
  assert.equal(result.directUsbSupported, false);
});

test('unknown USB printer is not falsely classified as ESC/POS', () => {
  const result = classifyUsb({ vendorId: 0x1234, productId: 0x5678, printerInterface: true });
  assert.equal(result.driverFamily, 'usb-printer-unverified');
  assert.equal(result.compatibility, 'protocol-unverified');
  assert.equal(result.escPosCompatible, null);
  assert.equal(result.directUsbSupported, false);
});

test('non-printer USB device is not presented as a printer', () => {
  const result = classifyUsb({ vendorId: 0x1234, productId: 0x5678, printerInterface: false });
  assert.equal(result.compatibility, 'not-a-confirmed-printer');
});
