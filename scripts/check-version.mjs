import fs from 'node:fs';
import path from 'node:path';

const read = file => fs.readFileSync(path.resolve(file), 'utf8');
const fail = message => { throw new Error('[version-check] ' + message); };
const pkg = JSON.parse(read('package.json'));
const version = String(pkg.version || '');
const match = version.match(/^(\d+)\.(\d+)\.(\d+)$/);
if (!match) fail('package.json must contain a stable semantic version.');

const major = Number(match[1]), minor = Number(match[2]), patch = Number(match[3]);
const versionCode = major * 100 + minor * 10 + patch;
const fa = value => String(value).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
const html = read('www/index.html');
const manifest = read('www/manifest.webmanifest');
const native = read('android-native/SPPNativeBridge.kt');
const readme = read('README.md');
const install = read('docs/INSTALLATION.md');
const sw = read('www/sw.js');
const prepare = read('scripts/prepare-android.sh');
const workflow = read('.github/workflows/android-apk.yml');
const printerValidation = read('docs/PRINTER-VALIDATION.md');
const activeSources = [html, manifest, native, readme, install, printerValidation, sw, workflow];
const staleLabels = ['2.4.0', '1.6.0', '1.6.1', '1.6.2', '1.6.3', '0.3.1', '0.3.2'];
for (const oldVersion of staleLabels) {
  if (activeSources.some(source => source.includes(oldVersion))) {
    fail('A superseded app version (' + oldVersion + ') remains in an active app, release, or documentation file.');
  }
}

const required = [
  [html, '<meta name="app-version" content="' + version + '">', 'HTML app-version meta'],
  [html, '<title>SMART PRINT PRO v' + version, 'HTML title'],
  [html, 'نسخهٔ ' + fa(version), 'visible Persian app version'],
  [manifest, 'SMART PRINT PRO ' + version, 'PWA manifest'],
  [native, 'SMART-PRINT-PRO/' + version, 'native IPP User-Agent'],
  [readme, '# SMART PRINT PRO ' + version, 'README heading'],
  [install, 'SMART PRINT PRO ' + version, 'installation guide heading'],
  [sw, 'spp-v' + versionCode, 'service-worker cache key']
];
for (const [source, marker, label] of required) {
  if (!source.includes(marker)) fail(label + ' does not match package.json version ' + version + '.');
}
if (!prepare.includes("meta=json.loads(Path('package.json').read_text())") ||
    !prepare.includes('int(parts[0])*100+int(parts[1])*10+int(parts[2])')) {
  fail('Android versionCode must be derived from package.json.');
}
if (!workflow.includes('steps.version.outputs.version') ||
    !workflow.includes('steps.version.outputs.version_code')) {
  fail('Android build/release workflow must consume the package version outputs.');
}
if (!pkg.scripts?.check?.includes('scripts/check-version.mjs')) {
  fail('npm run check must include the version consistency guard.');
}
console.log('SMART PRINT PRO version consistency passed: ' + version + ' (Android versionCode ' + versionCode + ').');
