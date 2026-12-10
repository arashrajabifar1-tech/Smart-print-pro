import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync(new URL('../www/index.html',import.meta.url),'utf8');
if(!html.includes('app-version" content="1.6.2"')) throw new Error('Expected app version 1.6.2');
const scripts=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(x=>x[1]).filter(x=>x.trim());
if(scripts.length<2) throw new Error('Expected inline bootstrap and application scripts');
for(let i=0;i<scripts.length;i++) new vm.Script(scripts[i],{filename:'inline-'+(i+1)+'.js'});
for(const id of ['view-home','view-studio','view-assistant','view-queue','view-printers','view-settings','fileInput','previewStage']) if(!html.includes('id="'+id+'"')) throw new Error('Missing required UI element: '+id);
const compatBluetooth=fs.readFileSync(new URL('../www/printer-compat.js',import.meta.url),'utf8');
const native=fs.readFileSync(new URL('../android-native/SPPNativeBridge.kt',import.meta.url),'utf8');
const activity=fs.readFileSync(new URL('../android-native/MainActivity.kt',import.meta.url),'utf8');
const nativePlugin=fs.readFileSync(new URL('../android-native/PrintBridgePlugin.kt',import.meta.url),'utf8');
if(!native.includes('fun ipp(endpoint: String, requestBase64: String)')) throw new Error('Missing native IPP transport');
if(!native.includes('isSiteLocalAddress') || !native.includes('instanceFollowRedirects = false')) throw new Error('IPP transport must stay LAN-scoped and reject redirects');
if(!activity.includes('addJavascriptInterface(SPPNativeBridge(), "SPPNative")')) throw new Error('Native IPP bridge is not attached to WebView');
if(!html.includes('cap?.discoverNetworkPrinters')) throw new Error('Android IPP discovery fallback is missing');
for(const method of ['getUsbDevices','requestUsbPermission','sendUsbRaw','getBluetoothDevices','discoverNetworkPrinters','sendBluetoothRaw']) if(!nativePlugin.includes(method)) throw new Error('Missing Capacitor native method: '+method);
if(!nativePlugin.includes('createInsecureRfcommSocketToServiceRecord') || !nativePlugin.includes('MAX_BLUETOOTH_PAYLOAD')) throw new Error('Bluetooth SPP transport safety contract is missing');
if(!nativePlugin.includes('isYhkRaster') || !nativePlugin.includes('Thread.sleep(500)')) throw new Error('YHK SPP pacing contract is missing');
if(!html.includes('bluetoothTestPage') || !html.includes('sendBluetoothRaw')) throw new Error('Bluetooth SPP test action is not wired to the UI');
if(!nativePlugin.includes('bulkTransfer') || !nativePlugin.includes('MAX_USB_PAYLOAD')) throw new Error('USB bulk transport safety contract is missing');
if(!html.includes('usbTestPage') || !html.includes('sendUsbRaw')) throw new Error('USB ESC/POS test action is not wired to the UI');
const usbCompat=fs.readFileSync(new URL('../www/printer-compat.js',import.meta.url),'utf8');
if(!html.includes('<script src="./printer-compat.js"></script>')) throw new Error('USB compatibility classifier is not loaded');
if(!usbCompat.includes('0x04e8') || !usbCompat.includes('0x3268') || !usbCompat.includes("'samsung-spl2'")) throw new Error('Samsung ML-1610 SPL2 classification is missing');
if(!html.includes("window.SPPPrinterCompat.classifyUsb(d)")) throw new Error('USB compatibility classification is not applied');
if(!html.includes("d.compatibility!=='driver-required'")) throw new Error('Unsafe ESC/POS test is not disabled for driver-required USB printers');
const thermal=fs.readFileSync(new URL('../www/thermal-raster.js',import.meta.url),'utf8');
if(!html.includes('<script src="./thermal-raster.js"></script>')) throw new Error('YHK thermal raster module is not loaded');
if(!thermal.includes('0x1d, 0x76, 0x30, 0x00') || !thermal.includes('SPPYhkRaster')) throw new Error('YHK raster encoding contract is missing');
if(!html.includes("d.driverFamily==='yhk-spp-candidate'")) throw new Error('YHK SPP driver is not integrated');
if(!html.includes('YHKDriver')) throw new Error('YHK SPP dispatch driver is missing');
if(!html.includes('SPPYhkRaster.createTestPattern()')) throw new Error('YHK thermal test page is not wired');
if(!html.includes("d.protocol==='bluetooth'&&d.address&&d.source==='android-bonded'&&d.driverFamily==='yhk-spp-candidate'")) throw new Error('Raw Bluetooth test is not restricted to verified YHK candidates');
if(!html.includes('چاپگر حرارتی YHK انتخاب شده')) throw new Error('YHK printer connection status is mislabeled');
if(!html.includes('window.SPPPrinterCompat.classifyBluetooth({name})')) throw new Error('Bluetooth printer compatibility classification is not applied');
if(!compatBluetooth.includes('^YHK[-_\\\\s][A-Z0-9]{3,6}
const intelligence=fs.readFileSync(new URL('../www/print-intelligence.js',import.meta.url),'utf8');
if(!html.includes('<script src="./print-intelligence.js"></script>')) throw new Error('Local print intelligence engine is not loaded');
if(!html.includes('SPPPrintIntelligence.analyzeRequest(prompt,base,context)')) throw new Error('AI assistant is not wired to the intelligence engine');
if(!html.includes('ai-score') || !html.includes('ai-insight warning')) throw new Error('AI preflight visual report is missing');
if(!html.includes('بانک شناسایی و سازگاری')) throw new Error('Printer identification bank UI is missing');
if(!intelligence.includes('printerAdvice') || !intelligence.includes('confidence')) throw new Error('Printer-aware preflight analysis is incomplete');
const serviceWorker=fs.readFileSync(new URL('../www/sw.js',import.meta.url),'utf8');
for(const asset of ['./printer-compat.js','./thermal-raster.js','./print-intelligence.js']) if(!serviceWorker.includes(asset)) throw new Error('Offline cache is missing '+asset);
if(!serviceWorker.includes('spp-v032')) throw new Error('Service worker cache version was not bumped');



console.log('HTML v1.6.2: inline JavaScript syntax, core UI, and Capacitor discovery contract checks passed.');
)) throw new Error('YHK exact device name matcher is missing');
if(!compatBluetooth.includes('\\\\bhp\\\\b')) throw new Error('Printer vendor matching boundaries are missing');
for(const service of ['_ipp._tcp.','_ipps._tcp.','_printer._tcp.','_pdl-datastream._tcp.']) if(!nativePlugin.includes(service)) throw new Error('Network discovery is missing '+service);

const intelligence=fs.readFileSync(new URL('../www/print-intelligence.js',import.meta.url),'utf8');
if(!html.includes('<script src="./print-intelligence.js"></script>')) throw new Error('Local print intelligence engine is not loaded');
if(!html.includes('SPPPrintIntelligence.analyzeRequest(prompt,base,context)')) throw new Error('AI assistant is not wired to the intelligence engine');
if(!html.includes('ai-score') || !html.includes('ai-insight warning')) throw new Error('AI preflight visual report is missing');
if(!html.includes('بانک شناسایی و سازگاری')) throw new Error('Printer identification bank UI is missing');
if(!intelligence.includes('printerAdvice') || !intelligence.includes('confidence')) throw new Error('Printer-aware preflight analysis is incomplete');
const serviceWorker=fs.readFileSync(new URL('../www/sw.js',import.meta.url),'utf8');
for(const asset of ['./printer-compat.js','./thermal-raster.js','./print-intelligence.js']) if(!serviceWorker.includes(asset)) throw new Error('Offline cache is missing '+asset);
if(!serviceWorker.includes('spp-v032')) throw new Error('Service worker cache version was not bumped');



console.log('HTML v1.6.2: inline JavaScript syntax, core UI, and Capacitor discovery contract checks passed.');
