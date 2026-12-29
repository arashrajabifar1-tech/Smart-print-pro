import fs from 'node:fs';
import vm from 'node:vm';

const read = path => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const packageMeta = JSON.parse(read('package.json'));
const appVersion = packageMeta.version;
const parts = appVersion.split('.').map(Number);
const appVersionCode = parts[0] * 100 + parts[1] * 10 + parts[2];
const faVersion = appVersion.replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
const html = read('www/index.html');
if (!html.includes('app-version\" content=\"' + appVersion + '\"')) throw new Error('HTML app version does not match package.json');
if (!html.includes('نسخهٔ ' + faVersion)) throw new Error('Visible app version does not match package.json');
if (!html.includes("v:APP_VERSION") || !html.includes("version:APP_VERSION")) throw new Error('Saved/exported settings must use the canonical app version');

const inlineScripts = [];
let cursor = 0;
while (true) {
  const startTag = html.indexOf('<script>', cursor);
  if (startTag < 0) break;
  const bodyStart = startTag + 8;
  const endTag = html.indexOf('</script>', bodyStart);
  if (endTag < 0) throw new Error('Unclosed inline script tag');
  inlineScripts.push(html.slice(bodyStart, endTag));
  cursor = endTag + 9;
}
if (inlineScripts.length < 2) throw new Error('Expected inline bootstrap and application scripts');
inlineScripts.forEach((source, index) => new vm.Script(source, { filename: 'inline-' + (index + 1) + '.js' }));

for (const id of ['view-home','view-studio','view-assistant','view-queue','view-printers','view-settings','fileInput','previewStage','aiResult','deviceList','photoSheetLayout','photoSheetButton']) {
  if (!html.includes('id="' + id + '"')) throw new Error('Missing required UI element: ' + id);
}

const homeView = html.slice(html.indexOf('<section class="view active" id="view-home">'), html.indexOf('<section class="view" id="view-studio">'));
if (!homeView.includes('مرکز مدیریت چاپ') || !homeView.includes('مدیریت چاپگرها') || !homeView.includes('انتخاب سند')) throw new Error('Print-management home screen refresh is incomplete');
if (homeView.includes('دستیار AI') || homeView.includes('با هوش مصنوعی')) throw new Error('AI-first home shortcuts must not dominate the print utility');
if (!html.includes('بهینه‌سازی تنظیمات چاپ') || !i18n.includes('بهینه‌سازی چاپ|Print optimization')) throw new Error('Print optimization terminology or translations are missing');

const activity = read('android-native/MainActivity.kt');
const native = read('android-native/SPPNativeBridge.kt');
const plugin = read('android-native/PrintBridgePlugin.kt');
const compat = read('www/printer-compat.js');
const thermal = read('www/thermal-raster.js');
const intelligence = read('www/print-intelligence.js');
const photoSheet = read('www/photo-sheet.js');
const engine = read('www/print-engine.js');
const sw = read('www/sw.js');
const polish = read('www/polish.css');
const i18n = read('www/i18n.js');
const i18nCss = read('www/i18n.css');
if (!polish.includes('--spp-ink') || !polish.includes('Print utility visual system') || !polish.includes('backdrop-filter:none')) throw new Error('Restrained print-utility visual system is missing');

const workflow = read('.github/workflows/android-apk.yml');

if (!native.includes('fun ipp(endpoint: String, requestBase64: String)')) throw new Error('Missing native IPP transport');
if (!native.includes('isSiteLocalAddress') || !native.includes('instanceFollowRedirects = false')) throw new Error('IPP transport must stay LAN-scoped and reject redirects');
if (!native.includes('SMART-PRINT-PRO/' + appVersion)) throw new Error('Native IPP User-Agent is stale or out of sync with package.json');
if (!activity.includes('addJavascriptInterface(SPPNativeBridge(), "SPPNative")')) throw new Error('Native IPP bridge is not attached to WebView');

for (const method of ['getUsbDevices','requestUsbPermission','sendUsbRaw','getBluetoothDevices','discoverNetworkPrinters','sendBluetoothRaw']) {
  if (!plugin.includes(method)) throw new Error('Missing Capacitor native method: ' + method);
}
if (!plugin.includes('createInsecureRfcommSocketToServiceRecord') || !plugin.includes('MAX_BLUETOOTH_PAYLOAD')) throw new Error('Bluetooth SPP transport safety contract is missing');
if (!plugin.includes('isYhkRaster') || !plugin.includes('Thread.sleep(500)')) throw new Error('YHK SPP pacing contract is missing');
if (!plugin.includes('bulkTransfer') || !plugin.includes('MAX_USB_PAYLOAD')) throw new Error('USB bulk transport safety contract is missing');
for (const service of ['_ipp._tcp.','_ipps._tcp.','_printer._tcp.','_pdl-datastream._tcp.']) {
  if (!plugin.includes(service)) throw new Error('Network discovery is missing ' + service);
}

for (const asset of ['./i18n.js','./printer-compat.js','./thermal-raster.js','./print-intelligence.js','./photo-sheet.js','./print-engine.js']) {
  if (!html.includes('<script src="' + asset + '"></script>')) throw new Error('HTML does not load ' + asset);
  if (!sw.includes(asset)) throw new Error('Offline cache is missing ' + asset);
}
if (!html.includes('<link rel="stylesheet" href="./polish.css">')) throw new Error('Product polish stylesheet is not linked');
if (!html.includes('<link rel="stylesheet" href="./i18n.css">') || !sw.includes("'./i18n.css'")) throw new Error('Multilingual stylesheet is not linked and cached');
for (const id of ['languageSelect','languageSelectSettings']) if (!html.includes('id="' + id + '"')) throw new Error('Missing language selector: ' + id);
const topbar = html.slice(html.indexOf('<header class="topbar">'), html.indexOf('</header>'));
if (topbar.includes('data-action="pick"')) throw new Error('Duplicate add-file action remains in the header');
for (const locale of ["fa:{locale:'fa-IR',dir:'rtl'}","en:{locale:'en-US',dir:'ltr'}","ar:{locale:'ar',dir:'rtl'}","tr:{locale:'tr-TR',dir:'ltr'}"]) if (!i18n.includes(locale)) throw new Error('A supported language or text direction is missing: ' + locale);
if (!i18n.includes('MutationObserver') || !i18n.includes('spp_language')) throw new Error('Live and persistent language switching is missing');

const translationBlocks = [...i18n.matchAll(/String\.raw`([\s\S]*?)`;/g)].map(match => match[1]);
const translationKeys = new Set(translationBlocks.flatMap(block => block.split('\n').map(line => line.split('|')[0]).filter(Boolean)));
const visibleMarkup = html.replace(/<script\b[\s\S]*?<\/script>/gi, '').replace(/<style\b[\s\S]*?<\/style>/gi, '').replace(/<svg\b[\s\S]*?<\/svg>/gi, '');
const untranslated = [...visibleMarkup.matchAll(/>([^<>]+)</g)].map(match => match[1].trim()).filter(value => /[\u0600-\u06FF]/.test(value) && !translationKeys.has(value) && !['فارسی','العربية','۰'].includes(value));
if (untranslated.length) throw new Error('Untranslated Persian UI strings: ' + untranslated.slice(0, 12).join(' | '));

if (!i18nCss.includes('font-weight:950') || !i18nCss.includes('html[dir="ltr"]')) throw new Error('Typography and bidirectional layout styling is incomplete');
if (!sw.includes("'./polish.css'")) throw new Error('Offline cache is missing polish.css');
if (!sw.includes('spp-v' + appVersionCode)) throw new Error('Service worker cache key does not match Android versionCode');
if (!workflow.includes("github.ref == 'refs/heads/main'") || !workflow.includes('tag_name: v${{ steps.version.outputs.version }}') || !workflow.includes('steps.version.outputs.version') || !workflow.includes('steps.version.outputs.version_code')) throw new Error('GitHub release workflow must publish the canonical package version from the verified main build');
if (!html.includes('<title>SMART PRINT PRO v' + appVersion)) throw new Error('Visible app title does not match package.json version');
if (!polish.includes('.ai-recommendation') || !polish.includes('.paper-optimization') || !polish.includes('.photo-sheet-controls')) throw new Error('AI or photo sheet styles are missing');

if (!compat.includes('0x04e8') || !compat.includes('0x3268') || !compat.includes("'samsung-spl2'")) throw new Error('Samsung ML-1610 SPL2 classification is missing');
if (!compat.includes('YHK[-_') || !compat.includes('hewlett')) throw new Error('Printer brand/name matching rules are missing');
if (!html.includes('window.SPPPrinterCompat.classifyUsb(d)')) throw new Error('USB compatibility classification is not applied');
if (!html.includes('window.SPPPrinterCompat.classifyBluetooth({name})')) throw new Error('Bluetooth printer compatibility classification is not applied');
if (!html.includes('SPPPrinterCompat.classifyNetwork(c.model,c.formats)')) throw new Error('IPP model/capability classification is not applied');
if (!html.includes("d.compatibility!=='driver-required'")) throw new Error('Unsafe ESC/POS test is not disabled for driver-required USB printers');
if (!html.includes('bluetoothTestPage') || !html.includes("d.driverFamily==='yhk-spp-candidate'")) throw new Error('YHK Bluetooth test is not restricted to YHK candidates');
if (!html.includes('YHKDriver') || !html.includes('SPPYhkRaster.createTestPattern()')) throw new Error('YHK thermal print path is not wired');
if (!thermal.includes('0x1d, 0x76, 0x30, 0x00') || !thermal.includes('SPPYhkRaster')) throw new Error('YHK thermal raster encoding contract is missing');

if (!html.includes('SPPPrintEngine.createPlan({file:f,printer:state.printer,drivers:DRIVERS})') || !engine.includes('function createPlan(input)') || !engine.includes('ipp-format-rejected') || !engine.includes('custom-driver-contract')) throw new Error('Capability-aware print engine is not integrated or its safety rules are missing');
if (!html.includes('SPPPrintIntelligence.analyzeRequest(prompt,base,context)')) throw new Error('AI assistant is not wired to the intelligence engine');
if (!html.includes('ai-score') || !html.includes('ai-insight warning')) throw new Error('AI preflight visual report is missing');
if (!html.includes('بانک شناسایی و سازگاری')) throw new Error('Printer identification bank UI is missing');
if (!intelligence.includes('printerAdvice') || !intelligence.includes('confidence') || !intelligence.includes('detectIntentConflicts') || !intelligence.includes('estimatePdfPagesFromText')) throw new Error('Printer-aware preflight analysis is incomplete');
if (!html.includes('estimatePdfPagesFromText(raw)') || !html.includes('پوشش قواعد تشخیص')) throw new Error('PDF estimate or transparent rules coverage is not displayed');
if (!html.includes('analysis.recommendations') || !html.includes('paperUse.confirmedSavedSheets')) throw new Error('Actionable recommendations or paper-use insights are not rendered');
if (!html.includes('SPPPhotoSheet.paginate(photos,layout)') || !html.includes('SPPPhotoSheet.buildPdfFromJpegs')) throw new Error('Multi-photo PDF composer is not integrated');
if (!photoSheet.includes('buildPdfFromJpegs') || !photoSheet.includes('MAX_IMAGES') || !photoSheet.includes('MAX_PDF_BYTES')) throw new Error('Multi-photo PDF engine safety limits are missing');
if (!html.includes("case'photoSheet':createPhotoSheet();break")) throw new Error('Photo sheet action is not wired to the UI');

console.log('SMART PRINT PRO ' + appVersion + ': UI, native printer transports, capability-aware routing engine, protocol recognition, AI preflight, multi-photo PDF engine and offline cache checks passed.');
