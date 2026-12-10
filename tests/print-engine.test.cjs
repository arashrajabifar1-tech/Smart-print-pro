const test = require('node:test');
const assert = require('node:assert/strict');
require('../www/print-engine.js');
const engine = globalThis.SPPPrintEngine;

const available = id => ({ id, label: id, isAvailable: () => true });
const unavailable = id => ({ id, label: id, isAvailable: () => false });

test('file description normalizes paths, extensions and sizes', () => {
  assert.deepEqual(engine.describeFile({ name: '/cache/photo.JPEG', size: 1024 }), {
    ext: 'jpeg', size: 1024, mime: 'image/jpeg', kind: 'image', directIppSupported: true
  });
  assert.equal(engine.describeFile({ name: 'archive.unknown', size: -1 }).size, null);
  assert.equal(engine.describeFile({ name: 'no-extension' }).mime, null);
});

test('IPP is selected before operating-system fallback for supported PDF', () => {
  const printer = { id: 'net-1', protocol: 'ipp', ipp: { formats: ['application/pdf'], accepting: true, stateNum: 3 } };
  const plan = engine.createPlan({ file: { name: 'doc.pdf', size: 1000 }, printer, drivers: [available('system'), available('ipp')] });
  assert.deepEqual(plan.routes.map(x => x.id), ['ipp', 'system']);
  assert.equal(plan.preferredRouteId, 'ipp');
  assert.equal(plan.fallbackRouteId, 'system');
});

test('IPP route is skipped when printer explicitly rejects the file format', () => {
  const printer = { protocol: 'ipp', ipp: { formats: ['image/jpeg'], accepting: true } };
  const plan = engine.createPlan({ file: { name: 'document.pdf', size: 50 }, printer, drivers: [available('ipp'), available('system')] });
  assert.deepEqual(plan.routes.map(x => x.id), ['system']);
  assert.equal(plan.skipped[0].reasonCode, 'ipp-format-rejected');
});

test('IPP route is skipped for a stopped or non-accepting printer', () => {
  for (const ipp of [{ stateNum: 5, accepting: true }, { stateNum: 3, accepting: false }]) {
    const plan = engine.createPlan({ file: { ext: 'pdf', size: 10 }, printer: { protocol: 'ipps', ipp }, drivers: [available('ipp'), available('system')] });
    assert.equal(plan.routes[0].id, 'system');
    assert.equal(plan.skipped[0].reasonCode, 'ipp-not-accepting');
  }
});

test('IPP route enforces the same 40 MiB document ceiling as the transport', () => {
  const plan = engine.createPlan({
    file: { ext: 'pdf', size: engine.LIMITS.ippBytes + 1 },
    printer: { protocol: 'ipp' },
    drivers: [available('ipp'), available('system')]
  });
  assert.equal(plan.routes[0].id, 'system');
  assert.equal(plan.skipped[0].reasonCode, 'ipp-size-limit');
});

test('unknown formats are never sent directly through IPP', () => {
  const plan = engine.createPlan({ file: { ext: 'webp', size: 100 }, printer: { protocol: 'ipp' }, drivers: [available('ipp'), available('system')] });
  assert.equal(plan.routes[0].id, 'system');
  assert.equal(plan.skipped[0].reasonCode, 'ipp-format-unknown');
});

test('YHK SPP is limited to identified YHK image jobs', () => {
  const printer = { protocol: 'bluetooth', driverFamily: 'yhk-spp-candidate', address: '00:11:22:33:44:55' };
  const photo = engine.createPlan({ file: { ext: 'png', size: 4000 }, printer, drivers: [available('yhk-spp'), available('system')] });
  assert.deepEqual(photo.routes.map(x => x.id), ['yhk-spp', 'system']);
  const pdf = engine.createPlan({ file: { ext: 'pdf', size: 4000 }, printer, drivers: [available('yhk-spp'), available('system')] });
  assert.equal(pdf.routes[0].id, 'system');
  assert.equal(pdf.skipped[0].reasonCode, 'yhk-image-only');
});

test('unknown USB and Bluetooth devices fall back to system rather than guessed raw protocols', () => {
  for (const printer of [{ protocol: 'usb' }, { protocol: 'bluetooth', driverFamily: 'bluetooth-profile-unknown' }]) {
    const plan = engine.createPlan({ file: { ext: 'pdf', size: 10 }, printer, drivers: [available('ipp'), available('yhk-spp'), available('system')] });
    assert.deepEqual(plan.routes.map(x => x.id), ['system']);
  }
});

test('unavailable drivers are excluded without breaking fallback', () => {
  const plan = engine.createPlan({ file: { ext: 'pdf', size: 10 }, drivers: [unavailable('native'), available('system')] });
  assert.equal(plan.ready, true);
  assert.deepEqual(plan.unavailable, ['native']);
  assert.deepEqual(plan.routes.map(x => x.id), ['system']);
});

test('custom drivers need an explicit capability contract and can be added without changing the engine', () => {
  const printer = { protocol: 'usb', model: 'Example' };
  const supported = { ...available('vendor-usb'), priority: 5, canHandle: ({ file }) => file.ext === 'pdf' };
  const rejected = { ...available('unsafe-usb'), priority: 1 };
  const plan = engine.createPlan({ file: { ext: 'pdf', size: 30 }, printer, drivers: [available('system'), supported, rejected] });
  assert.deepEqual(plan.routes.map(x => x.id), ['vendor-usb', 'system']);
  assert.equal(plan.skipped.find(x => x.id === 'unsafe-usb').reasonCode, 'custom-driver-contract');
});

test('driver exceptions fail closed and system fallback remains last', () => {
  const broken = { id: 'ipp', isAvailable: () => { throw new Error('unexpected'); } };
  const plan = engine.createPlan({ file: { ext: 'pdf', size: 1 }, printer: { protocol: 'ipp' }, drivers: [broken, available('system')] });
  assert.deepEqual(plan.routes.map(x => x.id), ['system']);
  assert.deepEqual(plan.unavailable, ['ipp']);
});
