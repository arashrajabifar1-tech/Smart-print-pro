const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const read = path => fs.readFileSync(path, 'utf8');

test('Android USB chooser filter includes standard printers and Samsung ML-1610', () => {
  const filter = read('android-native/device_filter.xml');
  assert.match(filter, /<usb-device class="7"\s*\/>/);
  assert.match(filter, /vendor-id="1256"\s+product-id="12904"/);
});

test('Android build injects USB_DEVICE_ATTACHED into MainActivity manifest', () => {
  const prepare = read('scripts/prepare-android.sh');
  assert.match(prepare, /android\.hardware\.usb\.action\.USB_DEVICE_ATTACHED/);
  assert.match(prepare, /@xml\/device_filter/);
  assert.match(prepare, /res\/xml/);
  assert.match(prepare, /launchMode.*singleTop/);
});

test('MainActivity forwards USB attach and detach changes to the WebView', () => {
  const activity = read('android-native/MainActivity.kt');
  assert.match(activity, /UsbManager\.ACTION_USB_DEVICE_ATTACHED/);
  assert.match(activity, /UsbManager\.ACTION_USB_DEVICE_DETACHED/);
  assert.match(activity, /sppnative-usb-change/);
});

test('Android app performs a quiet USB inventory scan when its UI starts', () => {
  const html = read('www/index.html');
  assert.match(html, /async function usbRequest\(options=\{\}\)/);
  assert.match(html, /setTimeout\(\(\)=>usbRequest\(\{quiet:true\}\),300\)/);
});

test('head markup contains no visible escaped newline artifact', () => {
  const html = read('www/index.html');
  assert.doesNotMatch(html.slice(0, 700), /SMART PRINT PRO">\\n<meta/);
});

test('assistant page does not repeat its heading inside the assistant card', () => {
  const html = read('www/index.html');
  assert.equal((html.match(/<h1>از خواسته‌ات تا تنظیمات چاپ\.<\/h1>/g) || []).length, 1);
  assert.doesNotMatch(html, /<h2>دستیار هوشمند چاپ<\/h2>/);
  assert.doesNotMatch(html, /class="assistant-heading-icon"/);
});
