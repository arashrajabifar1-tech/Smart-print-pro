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
# Install the supplied 512x512 green printer launcher icon.
if [ -f "$ROOT/assets/app-icon.png.b64" ]; then
  mkdir -p "$ANDROID_MAIN/res/mipmap-mdpi" "$ANDROID_MAIN/res/mipmap-hdpi" "$ANDROID_MAIN/res/mipmap-xhdpi" "$ANDROID_MAIN/res/mipmap-xxhdpi" "$ANDROID_MAIN/res/mipmap-xxxhdpi"
  base64 -d "$ROOT/assets/app-icon.png.b64" > "$ROOT/assets/app-icon.png"
  for density in mdpi hdpi xhdpi xxhdpi xxxhdpi; do
    cp "$ROOT/assets/app-icon.png" "$ANDROID_MAIN/res/mipmap-$density/ic_launcher.png"
    cp "$ROOT/assets/app-icon.png" "$ANDROID_MAIN/res/mipmap-$density/ic_launcher_round.png"
  done
fi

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
 ('android.permission.BLUETOOTH','31'),
 ('android.permission.BLUETOOTH_ADMIN','31'),
 ('android.permission.BLUETOOTH_CONNECT',None),
 ('android.permission.ACCESS_NETWORK_STATE',None),
 ('android.permission.CHANGE_WIFI_MULTICAST_STATE',None),
]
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
ET.indent(tree, space='    ')
tree.write(p,encoding='utf-8',xml_declaration=True)
PY

ACTIVITY_COUNT="$(grep -R --include='MainActivity.kt' --include='MainActivity.java' -l 'class MainActivity' "$ANDROID_MAIN" | wc -l | tr -d ' ')"
if [ "$ACTIVITY_COUNT" != "1" ]; then
  echo "Expected exactly one MainActivity source, found $ACTIVITY_COUNT" >&2
  exit 1
fi
npx cap sync android

# Pin the visible Android app version to v1.6.0.
GRADLE="$ROOT/android/app/build.gradle"
if [ -f "$GRADLE" ]; then
python3 - "$GRADLE" <<'PY'
import re,sys
from pathlib import Path
p=Path(sys.argv[1]); s=p.read_text()
s,n=re.subn(r'(?m)(versionCode\s+)\d+',r'\g<1>160',s,count=1)
s,m=re.subn(r'(?m)(versionName\s+)["\'][^"\']+["\']',r'\g<1>"1.6.0"',s,count=1)
if n!=1 or m!=1: raise SystemExit('Could not set Android versionCode/versionName')
p.write_text(s)
PY
fi
