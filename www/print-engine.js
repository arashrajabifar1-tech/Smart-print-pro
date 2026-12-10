(function (root) {
  'use strict';

  const VERSION = '1.0.0';
  const LIMITS = Object.freeze({ ippBytes: 40 * 1024 * 1024, yhkInputBytes: 20 * 1024 * 1024 });
  const MIME_BY_EXT = Object.freeze({
    pdf: 'application/pdf',
    png: 'image/png',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    gif: 'image/gif',
    txt: 'text/plain',
    md: 'text/plain',
    csv: 'text/plain',
    json: 'text/plain',
    log: 'text/plain',
    html: 'text/plain',
    htm: 'text/plain'
  });
  const IMAGE_EXTENSIONS = new Set(['png', 'jpg', 'jpeg', 'webp', 'gif', 'bmp', 'svg']);
  const DEFAULT_PRIORITY = Object.freeze({ ipp: 10, 'yhk-spp': 20, native: 80, system: 1000 });

  const REASONS = Object.freeze({
    'ipp-printer-required': 'برای چاپ مستقیم، چاپگر باید از نوع IPP یا IPPS باشد.',
    'ipp-format-unknown': 'قالب این فایل در مسیر مستقیم IPP پیاده‌سازی نشده است.',
    'ipp-size-limit': 'حجم فایل از سقف ۴۰ مگابایت مسیر مستقیم IPP بیشتر است.',
    'ipp-not-accepting': 'چاپگر IPP متوقف است یا پذیرش کار جدید را تأیید نکرده است.',
    'ipp-format-rejected': 'چاپگر این قالب فایل را در قابلیت‌های خود اعلام نکرده است.',
    'yhk-printer-required': 'مسیر YHK فقط برای دستگاه شناسایی‌شدهٔ YHK با Bluetooth Classic SPP است.',
    'yhk-image-only': 'درایور آزمایشی YHK فقط فایل تصویری می‌پذیرد.',
    'yhk-size-limit': 'حجم تصویر از سقف ۲۰ مگابایت مسیر آزمایشی YHK بیشتر است.',
    'custom-driver-rejected': 'درایور اختصاصی، سازگاری این فایل و چاپگر را تأیید نکرد.',
    'custom-driver-contract': 'درایور جدید باید قرارداد canHandle یا فهرست پروتکل‌های پشتیبانی‌شده را اعلام کند.'
  });

  function normalizeExt(value) {
    let ext = String(value == null ? '' : value).trim().toLowerCase();
    const slash = Math.max(ext.lastIndexOf('/'), ext.lastIndexOf('\\'));
    if (slash >= 0) ext = ext.slice(slash + 1);
    if (ext.startsWith('.')) ext = ext.slice(1);
    const dot = ext.lastIndexOf('.');
    if (dot >= 0) ext = ext.slice(dot + 1);
    return /^[a-z0-9]{1,12}$/.test(ext) ? ext : '';
  }

  function describeFile(file) {
    const source = file && typeof file === 'object' ? file : {};
    const ext = normalizeExt(source.ext || source.name || source.fileName);
    const rawSize = Number(source.size);
    const size = Number.isFinite(rawSize) && rawSize >= 0 ? rawSize : null;
    const mime = MIME_BY_EXT[ext] || null;
    const kind = ext === 'pdf' ? 'pdf' : IMAGE_EXTENSIONS.has(ext) ? 'image' : mime === 'text/plain' ? 'text' : 'unknown';
    return Object.freeze({ ext, size, mime, kind, directIppSupported: mime !== null });
  }

  function normalizeMime(value) {
    return String(value == null ? '' : value).split(';', 1)[0].trim().toLowerCase();
  }

  function isAvailable(driver, printer) {
    try {
      if (!driver || typeof driver !== 'object') return false;
      if (typeof driver.isAvailable === 'function') return driver.isAvailable(printer) === true;
      return driver.available === true;
    } catch (_) {
      return false;
    }
  }

  function evaluateBuiltIn(driver, file, printer) {
    const id = String(driver && driver.id || '').trim();
    if (id === 'ipp') {
      if (!printer || !['ipp', 'ipps'].includes(String(printer.protocol || '').toLowerCase())) return 'ipp-printer-required';
      if (!file.mime) return 'ipp-format-unknown';
      if (file.size !== null && file.size > LIMITS.ippBytes) return 'ipp-size-limit';
      const caps = printer.ipp && typeof printer.ipp === 'object' ? printer.ipp : null;
      if (caps && (caps.stateNum === 5 || caps.accepting === false)) return 'ipp-not-accepting';
      const formats = caps && Array.isArray(caps.formats) ? caps.formats.map(normalizeMime).filter(Boolean) : [];
      if (formats.length && !formats.includes(file.mime)) return 'ipp-format-rejected';
      return null;
    }
    if (id === 'yhk-spp') {
      if (!printer || printer.protocol !== 'bluetooth' || printer.driverFamily !== 'yhk-spp-candidate' || !printer.address) return 'yhk-printer-required';
      if (!IMAGE_EXTENSIONS.has(file.ext)) return 'yhk-image-only';
      if (file.size !== null && file.size > LIMITS.yhkInputBytes) return 'yhk-size-limit';
      return null;
    }
    if (id === 'native' || id === 'system') return null;

    if (typeof driver.canHandle === 'function') {
      try {
        const answer = driver.canHandle({ file, printer, mime: file.mime });
        if (answer === true) return null;
        if (typeof answer === 'string' && answer.trim()) return answer.trim();
        return 'custom-driver-rejected';
      } catch (_) {
        return 'custom-driver-rejected';
      }
    }
    if (Array.isArray(driver.protocols) && printer && driver.protocols.includes(printer.protocol)) {
      const formats = Array.isArray(driver.formats) ? driver.formats.map(normalizeMime) : null;
      return formats && formats.length && !formats.includes(file.mime) ? 'custom-driver-rejected' : null;
    }
    return 'custom-driver-contract';
  }

  function createPlan(input) {
    const args = input && typeof input === 'object' ? input : {};
    const file = describeFile(args.file);
    const printer = args.printer && typeof args.printer === 'object' ? args.printer : null;
    const drivers = Array.isArray(args.drivers) ? args.drivers : [];
    const routes = [];
    const skipped = [];
    const unavailable = [];
    const seen = new Set();

    drivers.forEach((driver, index) => {
      if (!driver || typeof driver !== 'object') return;
      const id = String(driver.id || '').trim();
      if (!id || seen.has(id)) return;
      seen.add(id);
      if (!isAvailable(driver, printer)) {
        unavailable.push(id);
        return;
      }
      const reasonCode = evaluateBuiltIn(driver, file, printer);
      if (reasonCode) {
        skipped.push({ id, label: String(driver.label || id), reasonCode, reason: REASONS[reasonCode] || reasonCode });
        return;
      }
      const priority = id === 'system'
        ? DEFAULT_PRIORITY.system
        : Number.isFinite(Number(driver.priority)) ? Number(driver.priority) : (DEFAULT_PRIORITY[id] ?? 50);
      routes.push({
        id,
        label: String(driver.label || id),
        priority,
        kind: id === 'system' ? 'system-fallback' : 'direct',
        order: index,
        driver
      });
    });

    routes.sort((a, b) => a.priority - b.priority || a.order - b.order);
    return Object.freeze({
      version: VERSION,
      file,
      printerId: printer && (printer.id || printer.name || printer.ip) || null,
      routes: Object.freeze(routes.map(({ order, ...route }) => Object.freeze(route))),
      skipped: Object.freeze(skipped.map(Object.freeze)),
      unavailable: Object.freeze(unavailable),
      preferredRouteId: routes.length ? routes[0].id : null,
      fallbackRouteId: routes.length ? routes[routes.length - 1].id : null,
      directAvailable: routes.some(route => route.kind === 'direct'),
      ready: routes.length > 0
    });
  }

  root.SPPPrintEngine = Object.freeze({ VERSION, LIMITS, MIME_BY_EXT, describeFile, createPlan });
})(typeof globalThis !== 'undefined' ? globalThis : this);
