#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE}")/.." && pwd)"
cd "$ROOT"

if [ ! -d android ]; then
  npx cap add android
fi

ANDROID_MAIN="android/app/src/main"
if [ ! -d "$ANDROID_MAIN" ]; then
  echo "Android project was not generated at $ANDROID_MAIN" >&2
  exit 1
fi

# Remove template Activity sources so the custom Capacitor Activity is unique.
find "$ANDROID_MAIN" -type f \( -name 'MainActivity.kt' -o -name 'MainActivity.java' \) -delete

PKG="$ANDROID_MAIN/java/ir/smartprintpro/app"
mkdir -p "$PKG"
cp android-native/MainActivity.kt "$PKG/MainActivity.kt"
cp android-native/PrintBridgePlugin.kt "$PKG/PrintBridgePlugin.kt"

ACTIVITY_COUNT="$(grep -R --include='MainActivity.kt' --include='MainActivity.java' -l 'class MainActivity' "$ANDROID_MAIN" | wc -l | tr -d ' ')"
if [ "$ACTIVITY_COUNT" != "1" ]; then
  echo "Expected exactly one MainActivity source, found $ACTIVITY_COUNT" >&2
  grep -R --include='MainActivity.kt' --include='MainActivity.java' -l 'class MainActivity' "$ANDROID_MAIN" || true
  exit 1
fi

npx cap sync android
