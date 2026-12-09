#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

# Generate the Capacitor Android project only when it does not exist.
if [ ! -d android ]; then
  npx cap add android
fi

# Capacitor's generated template may already contain an Activity. Remove every
# generated/custom MainActivity source first so Kotlin never compiles two classes
# with the same fully-qualified name (or both Java and Kotlin variants).
ANDROID_MAIN="android/app/src/main"
if [ ! -d "$ANDROID_MAIN" ]; then
  echo "Android project was not generated at $ANDROID_MAIN" >&2
  exit 1
fi

find "$ANDROID_MAIN" -type f \\( -name 'MainActivity.kt' -o -name 'MainActivity.java' \\) -delete

PKG="$ANDROID_MAIN/java/ir/smartprintpro/app"
mkdir -p "$PKG"
cp android-native/MainActivity.kt "$PKG/MainActivity.kt"
cp android-native/PrintBridgePlugin.kt "$PKG/PrintBridgePlugin.kt"

# Fail early if the source tree still contains duplicate Activity declarations.
ACTIVITY_COUNT="$(grep -R --include='MainActivity.kt' --include='MainActivity.java' -l 'class MainActivity' "$ANDROID_MAIN" | wc -l | tr -d ' ')"
if [ "$ACTIVITY_COUNT" != "1" ]; then
  echo "Expected exactly one MainActivity source, found $ACTIVITY_COUNT" >&2
  find "$ANDROID_MAIN" -type f \\( -name 'MainActivity.kt' -o -name 'MainActivity.java' \\) -print
  exit 1
fi

npx cap sync android
