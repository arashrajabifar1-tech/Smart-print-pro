#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

if [ ! -d android ]; then
  npx cap add android
fi

ANDROID_MAIN="android/app/src/main"
if [ ! -d "$ANDROID_MAIN" ]; then
  echo "Android project was not generated at $ANDROID_MAIN" >&2
  exit 1
fi

find "$ANDROID_MAIN" -type f \( -name 'MainActivity.kt' -o -name 'MainActivity.java' \) -delete
PKG="$ANDROID_MAIN/java/ir/smartprintpro/app"
mkdir -p "$PKG"
cp android-native/MainActivity.kt "$PKG/MainActivity.kt"
cp android-native/PrintBridgePlugin.kt "$PKG/PrintBridgePlugin.kt"
cp android-native/SPPNativeBridge.kt "$PKG/SPPNativeBridge.kt"
# Install the supplied green printer icon as a density-independent Android vector launcher asset.
mkdir -p "$ANDROID_MAIN/res/mipmap-anydpi"
cp android-native/ic_launcher.xml "$ANDROID_MAIN/res/mipmap-anydpi/ic_launcher.xml"
cp android-native/ic_launcher.xml "$ANDROID_MAIN/res/mipmap-anydpi/ic_launcher_round.xml"

MANIFEST="$ANDROID_MAIN/AndroidManifest.xml"
python3 - "$MANIFEST" <<'PY'
import sys
from pathlib import Path
import xml.etree.ElementTree as ET
ET.register_namespace('android', 'http://schemas.android.com/apk/res/android')
p=Path(sys.argv[1])
tree=ET.parse(p); root=tree.getroot()
a='{http://schemas.android.com/apk/res/android}'
wanted=[
 ('android.permission.INTERNET',None),
 ('android.permission.BLUETOOTH','31'),
 ('android.permission.BLUETOOTH_ADMIN','31'),
 ('android.permission.BLUETOOTH_CONNECT',None),
 ('android.permission.ACCESS_NETWORK_STATE',None),
 ('android.permission.CHANGE_WIFI_MULTICAST_STATE',None),
]
feature='{http://schemas.android.com/apk/res/android}name'
if not any(x.get(feature)=='android.hardware.usb.host' for x in root.findall('uses-feature')):
 root.insert(0,ET.Element('uses-feature',{feature:'android.hardware.usb.host',a+'required':'false'}))
existing={x.get(a+'name') for x in root.findall('uses-permission')}
for name,max_sdk in wanted:
 if name not in existing:
  node=ET.Element('uses-permission',{a+'name':name})
  if max_sdk: node.set(a+'maxSdkVersion',max_sdk)
  root.insert(0,node)
app=root.find('application')
if app is not None:
 app.set(a+'icon','@mipmap/ic_launcher')
 app.set(a+'roundIcon','@mipmap/ic_launcher_round')
 app.set(a+'label','Smart Print Pro')
 app.set(a+'usesCleartextTraffic','true')
ET.indent(tree, space='    ')
tree.write(p,encoding='utf-8',xml_declaration=True)
PY

ACTIVITY_COUNT="$(grep -R --include='MainActivity.kt' --include='MainActivity.java' -l 'class MainActivity' "$ANDROID_MAIN" | wc -l | tr -d ' ')"
if [ "$ACTIVITY_COUNT" != "1" ]; then
  echo "Expected exactly one MainActivity source, found $ACTIVITY_COUNT" >&2
  exit 1
fi
npx cap sync android

# Register Smart Print Pro as an Android USB-printer handler.
# The filter covers standard USB Printer-class devices and the Samsung ML-1610 VID/PID.
mkdir -p "$ANDROID_MAIN/res/xml"
cp android-native/device_filter.xml "$ANDROID_MAIN/res/xml/device_filter.xml"
python3 - "$MANIFEST" <<'PY'
import sys
from pathlib import Path
import xml.etree.ElementTree as ET

ET.register_namespace('android', 'http://schemas.android.com/apk/res/android')
p = Path(sys.argv[1])
tree = ET.parse(p)
root = tree.getroot()
a = '{http://schemas.android.com/apk/res/android}'
action_name = 'android.hardware.usb.action.USB_DEVICE_ATTACHED'
app = root.find('application')
if app is None:
    raise SystemExit('AndroidManifest.xml has no application element')

activity = next(
    (node for node in app.findall('activity')
     if (node.get(a + 'name') or '').endswith('MainActivity')),
    None
)
if activity is None:
    raise SystemExit('Could not find Capacitor MainActivity in AndroidManifest.xml')

if activity.get(a + 'exported') is None:
    activity.set(a + 'exported', 'true')
if activity.get(a + 'launchMode') is None:
    activity.set(a + 'launchMode', 'singleTop')

has_action = any(
    action.get(a + 'name') == action_name
    for intent_filter in activity.findall('intent-filter')
    for action in intent_filter.findall('action')
)
if not has_action:
    intent_filter = ET.SubElement(activity, 'intent-filter')
    ET.SubElement(intent_filter, 'action', {a + 'name': action_name})

has_metadata = any(
    node.get(a + 'name') == action_name
    for node in activity.findall('meta-data')
)
if not has_metadata:
    ET.SubElement(activity, 'meta-data', {
        a + 'name': action_name,
        a + 'resource': '@xml/device_filter'
    })

ET.indent(tree, space='    ')
tree.write(p, encoding='utf-8', xml_declaration=True)
PY

# Override every generated Capacitor launcher variant with the supplied printer artwork.
RES="$ANDROID_MAIN/res"
mkdir -p "$RES/mipmap-anydpi" "$RES/mipmap-anydpi-v26" "$RES/drawable" "$RES/drawable-v24"
cp android-native/ic_launcher.xml "$RES/mipmap-anydpi/ic_launcher.xml"
cp android-native/ic_launcher.xml "$RES/mipmap-anydpi/ic_launcher_round.xml"
cp android-native/ic_launcher_foreground.xml "$RES/drawable/ic_launcher_foreground.xml"
cp android-native/ic_launcher_background.xml "$RES/drawable/ic_launcher_background.xml"
cp android-native/ic_launcher_adaptive.xml "$RES/mipmap-anydpi-v26/ic_launcher.xml"
cp android-native/ic_launcher_adaptive.xml "$RES/mipmap-anydpi-v26/ic_launcher_round.xml"
rm -f "$RES/drawable-v24/ic_launcher_foreground.xml" "$RES/drawable-v24/\$ic_launcher_foreground__0.xml"
find "$RES" -type f \( -name 'ic_launcher.png' -o -name 'ic_launcher_round.png' \) -delete

# Keep Android versionName/versionCode aligned with package.json.
GRADLE="$ROOT/android/app/build.gradle"
if [ -f "$GRADLE" ]; then
python3 - "$GRADLE" <<'PY'
import json,re,sys
from pathlib import Path
p=Path(sys.argv[1]); s=p.read_text()
meta=json.loads(Path('package.json').read_text())
version=meta['version']; parts=version.split('.')
if len(parts)!=3 or not all(x.isdigit() for x in parts): raise SystemExit('Expected semantic package version')
code=int(parts[0])*100+int(parts[1])*10+int(parts[2])
s,n=re.subn(r"(?m)(versionCode\s+)\d+",lambda m:m.group(1)+str(code),s,count=1)
s,m=re.subn(r"""(?m)(versionName\s+)["'][^"']+["']""",lambda m:m.group(1)+'"'+version+'"',s,count=1)
if n!=1 or m!=1: raise SystemExit('Could not set Android versionCode/versionName')
p.write_text(s)
PY
fi
