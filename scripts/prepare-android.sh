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
features={x.get(a+'name') for x in root.findall('uses-feature')}
if 'android.hardware.usb.host' not in features:
 node=ET.Element('uses-feature',{a+'name':'android.hardware.usb.host',a+'required':'false'})
 root.insert(0,node)
for name,max_sdk in wanted:
 if name not in existing:
  node=ET.Element('uses-permission',{a+'name':name})
  if max_sdk: node.set(a+'maxSdkVersion',max_sdk)
  root.insert(0,node)
ET.indent(tree, space='    ')
tree.write(p,encoding='utf-8',xml_declaration=True)
PY

ACTIVITY_COUNT="$(grep -R --include='MainActivity.kt' --include='MainActivity.java' -l 'class MainActivity' "$ANDROID_MAIN" | wc -l | tr -d ' ')"
if [ "$ACTIVITY_COUNT" != "1" ]; then
  echo "Expected exactly one MainActivity source, found $ACTIVITY_COUNT" >&2
  exit 1
fi
npx cap sync android
