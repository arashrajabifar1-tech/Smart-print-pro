import fs from 'node:fs';
import vm from 'node:vm';

const read = path => fs.readFileSync(new URL(path, import.meta.url), 'utf8');
const html = read('../www/index.html');
if (!html.includes('app-version" content="1.6.2"')) throw new Error('Expected app version 1.6.2');

const scripts = [...html.matchAll(/<script\\b[^>]*>([\\s\\S]*?)<\\/script>/gi)]
  .map(match => match[1]).filter(source => source.trim());
if (scripts.length < 2) throw new Error('Expected bootstrap and application scripts');
scripts.forEach((source, index) => new vm.Script(source, { filename: 'inline-' + (index + 1) + '.js' }));

for (const id of ['view-home','view-studio','view-assistant','view-queue','view-printers','view-settings','fileInput','previewStage','aiResult','deviceList']) {
  if (!html.includes('id="' + id + '"')) throw new Error('Missing required UI element: ' + id);
}

const compat = read('../www/printer-compat.js');
const native = read('../android-native/SPPNativeBridge.kt');
const activity = read('../android-native/MainActivity.kt');
const plugin = read('../android-native/PrintBridgePlugin.kt');
const intelligence = read('../www/print-intelligence.js');
const thermal = read('../www/thermal-raster.js');
const serviceWorker = read('../www/sw.js');

if (!native.includes('fun ipp(endpoint: String, requestBase64: String)')) throw new Error('Missing native IPP transport');
if (!native.includes('isSiteLocalAddress') || !native.includes('instanceFollowRedirects = false')) throw new Error('IPP transport must stay LAN-scoped and reject redirects');
if (!activity.includes('addJavascriptInterface(SPPNativeBridge(), "SPPNative")')) throw new Error('Native IPP bridge is not attached to WebView');
if (!html.includes('cap?.discoverNetworkPrinters')) throw new Error('Android IPP discovery fallback is missing');

for (const method of ['getUsbDevices','requestUsbPermission','sendUsbRaw','getBluetoothDevices','discoverNetworkPrinters','sendBluetoothRaw']) {
  if (!plugin.includes(method)) throw new Error('Missing Capacitor native method: ' + method);
}
if (!plugin.includes('createInsecureRfcommSocketToServiceRecord') || !plugin.includes('MAX_BLUETOOTH_PAYLOAD')) throw new Error('Bluetooth SPP transport safety contract is missing');
if (!plugin.includes('isYhkRaster') || !plugin.includes('Thread.sleep(500)')) throw new Error('YHK SPP pacing contract is missing');
if (!plugin.includes('bulkTransfer') || !plugin.includes('MAX_USB_PAYLOAD')) throw new Error('USB bulk transport safety contract is missing');
if (!html.includes('bluetoothTestPage') || !html.includes('sendBluetoothRaw')) throw new Error('Bluetooth SPP UI action is missing');
if (!html.includes('usbTestPage') || !html.includes('sendUsbRaw')) throw new Error('USB test UI action is missing');

if (!html.includes('<script src="./printer-compat.js"></script>')) throw new Error('Printer compatibility module is not loaded');
if (!compat.includes('0x04e8') || !compat.includes('0x3268') || !compat.includes("'samsung-spl2'")) throw new Error('Samsung ML-1610 SPL2 classification is missing');
if (!html.includes('window.SPPPrinterCompat.classifyUsb(d)')) throw new Error('USB compatibility classification is not applied');
if (!html.includes("d.compatibility!=='driver-required'")) throw new Error('Unsafe ESC/POS test is not disabled for SPL2 devices');
if (!compat.includes('^YHK[-_\\\\s][A-Z0-9]{3,6}')) throw new Error('YHK exact device-name matcher is missing');
if (!compat.includes('\\\\bhp\\\\b')) throw new Error('Printer vendor matching boundaries are missing');
for (const service of ['_ipp._tcp.','_ipps._tcp.','_printer._tcp.','_pdl-datastream._tcp.']) {
  if (!plugin.includes(service)) throw new Error('Network discovery is missing ' + service);
}

if (!html.includes('<script src="./thermal-raster.js"></script>')) throw new Error('Thermal raster module is not loaded');
if (!thermal.includes('SPPYhkRaster') || !thermal.includes('0x1d, 0x76, 0x30, 0x00')) throw new Error('YHK raster encoding contract is missing');
if (!html.includes("d.driverFamily==='yhk-spp-candidate'") || !html.includes('YHKDriver')) throw new Error('YHK SPP driver is not integrated');
if (!html.includes('SPPYhkRaster.createTestPattern()')) throw new Error('YHK thermal test page is not wired');
if (!html.includes("d.protocol==='bluetooth'&&d.address&&d.source==='android-bonded'&&d.driverFamily==='yhk-spp-candidate'")) throw new Error('Raw Bluetooth test is not restricted to YHK candidates');

if (!html.includes('<script src="./print-intelligence.js"></script>')) throw new Error('Local print intelligence engine is not loaded');
if (!html.includes('SPPPrintIntelligence.analyzeRequest(prompt,base,context)')) throw new Error('AI assistant is not wired to the intelligence engine');
if (!html.includes('ai-score') || !html.includes('ai-insight warning')) throw new Error('AI preflight visual report is missing');
if (!html.includes('بانک شناسایی و سازگاری')) throw new Error('Printer identification bank UI is missing');
for (const method of ['printerAdvice','estimatePdfPagesFromText','detectIntentConflicts']) {
  if (!intelligence.includes(method)) throw new Error('Print intelligence is missing ' + method);
}
for (const asset of ['./printer-compat.js','./thermal-raster.js','./print-intelligence.js','./polish.css']) {
  if (!serviceWorker.includes(asset)) throw new Error('Offline cache is missing ' + asset);
}
if (!serviceWorker.includes('spp-v033')) throw new Error('Service worker cache version was not bumped');
if (!html.includes('<link rel="stylesheet" href="./polish.css">')) throw new Error('Product polish stylesheet is not linked');

console.log('HTML v1.6.2: inline JavaScript syntax, UI landmarks, native bridges, printer profiles, AI preflight, and offline cache contracts passed.');
