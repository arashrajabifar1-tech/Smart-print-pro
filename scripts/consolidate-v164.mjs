import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const ownerRepo = process.env.GITHUB_REPOSITORY;
const token = process.env.GITHUB_TOKEN;
if (!ownerRepo || !token) throw new Error('GITHUB_REPOSITORY and GITHUB_TOKEN are required.');

const version = JSON.parse(fs.readFileSync('package.json', 'utf8')).version;
if (version !== '1.6.4') throw new Error('This one-time consolidation is guarded for v1.6.4 only.');

const releaseCommit = 'a681b34c075b9fab1c683df8f54e4f4aa98a9d2b';
const archivedExperimentCommit = '05fa41ef975e4b46aa39a67fc992f98b6f836a7c';
const currentTag = 'v1.6.4';
const oldTags = ['v1.6.0', 'v1.6.0-final', 'v1.6.1', 'v1.6.3'];
const oldBranches = [
  'release/smart-print-pro-v1.6.0',
  'release/smart-print-pro-v1.6.1',
  'release/smart-print-pro-v1.6.3',
  'release/smart-print-pro-v1.6.4',
  'upgrade/smart-print-pro-1.6.2',
  'upgrade/smart-print-pro-1.6.3',
  'upgrade/smart-print-pro-1.6.4-print-engine',
  'feature/ml1610-usb-host'
];

const apiBase = 'https://api.github.com/repos/' + ownerRepo;
async function api(path, method = 'GET', body = undefined) {
  const response = await fetch(apiBase + path, {
    method,
    headers: {
      Authorization: 'Bearer ' + token,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(body ? { 'Content-Type': 'application/json' } : {})
    },
    ...(body ? { body: JSON.stringify(body) } : {})
  });
  if (response.status === 404) return null;
  if (response.status === 204) return {};
  const raw = await response.text();
  if (!response.ok) throw new Error(method + ' ' + path + ' failed (' + response.status + '): ' + raw.slice(0, 600));
  return raw ? JSON.parse(raw) : {};
}

function verify(condition, message) {
  if (!condition) throw new Error('[consolidation guard] ' + message);
}

execFileSync('git', ['merge-base', '--is-ancestor', releaseCommit, 'HEAD'], { stdio: 'ignore' });

const run = await api('/actions/runs/48444141806');
verify(run && run.conclusion === 'success' && run.head_sha === releaseCommit,
  'the v1.6.4 Android build must be successful at the expected release commit.');

const tagRef = await api('/git/ref/tags/' + currentTag);
verify(tagRef && tagRef.object && tagRef.object.sha === releaseCommit,
  'the current v1.6.4 tag does not point to the verified build commit.');

const currentRelease = await api('/releases/tags/' + currentTag);
verify(currentRelease && currentRelease.draft === false,
  'the public v1.6.4 release is missing or still a draft.');
const assetNames = new Set((currentRelease.assets || []).map(asset => asset.name));
verify(assetNames.has('SMART-PRINT-PRO-v1.6.4.apk') &&
       assetNames.has('SMART-PRINT-PRO-v1.6.4-SHA256SUMS.txt'),
  'the v1.6.4 APK and checksum assets must both exist.');

const archiveRef = await api('/git/ref/heads/archive/ml1610-usb-research');
verify(archiveRef && archiveRef.object && archiveRef.object.sha,
  'the legacy USB research branch must be archived before deleting its active branch.');
const archiveHeadCommit = await api('/commits/' + archiveRef.object.sha);
const archiveParents = (archiveHeadCommit && archiveHeadCommit.parents || []).map(parent => parent.sha);
verify(archiveRef.object.sha === archivedExperimentCommit || archiveParents.includes(archivedExperimentCommit),
  'the archive branch must retain the full ML-1610 experimental commit.');

const releaseBody = [
  '## SMART PRINT PRO v1.6.4',
  '',
  '**Current official application version** for the Android app and web/PWA source in the main branch.',
  '',
  '### Build verification',
  '- Canonical version metadata is sourced from package.json.',
  '- JavaScript syntax, HTML/UI contracts, native bridge contracts and unit tests passed.',
  '- Android Gradle APK build completed successfully.',
  '- APK package ID, version name/code and signature structure were verified.',
  '- SHA-256 checksum is attached beside the APK.',
  '',
  '### Printing compatibility boundaries',
  '- Direct network printing requires a compatible IPP/IPPS printer and a format it advertises.',
  '- USB bulk and Bluetooth Classic SPP are bounded transports, not universal printer drivers.',
  '- Samsung ML-1610 uses proprietary SPL2; its dedicated driver is not included, so direct USB printing is not supported.',
  '- YHK Bluetooth output remains experimental. A successful byte transfer does not prove physical paper output.',
  '- Physical end-to-end testing has not been completed for every printer model; support must be confirmed model by model.',
  '',
  '### Installation safety',
  '- This APK is debug-signed. Do not assume it can update an existing installation until the signing certificates have been compared.',
  '- Back up app data before any migration, and do not uninstall an existing installation solely to resolve a signature mismatch.'
].join('\n');

await api('/releases/' + currentRelease.id, 'PATCH', {
  name: 'SMART PRINT PRO v1.6.4',
  draft: false,
  prerelease: false,
  make_latest: 'true',
  body: releaseBody
});
console.log('Promoted v1.6.4 as the current official GitHub release.');

for (const tag of oldTags) {
  const oldRelease = await api('/releases/tags/' + tag);
  if (oldRelease) {
    await api('/releases/' + oldRelease.id, 'DELETE');
    console.log('Deleted superseded GitHub release ' + tag);
  }
  const oldRef = await api('/git/ref/tags/' + tag);
  if (oldRef) {
    await api('/git/refs/tags/' + tag, 'DELETE');
    console.log('Deleted superseded Git tag ' + tag);
  }
}

for (const branch of oldBranches) {
  const refPath = '/git/ref/heads/' + branch;
  const oldRef = await api(refPath);
  if (oldRef) {
    await api('/git/refs/heads/' + branch, 'DELETE');
    console.log('Deleted superseded branch ' + branch);
  }
}

console.log('Consolidation complete. main is canonical; historical commits remain in Git; ML-1610 USB research remains in archive/ml1610-usb-research.');
