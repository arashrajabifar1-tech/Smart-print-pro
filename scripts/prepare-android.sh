#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"
if [ ! -d android ]; then npx cap add android; fi
PKG="android/app/src/main/java/ir/smartprintpro/app"
mkdir -p "$PKG"
cp android-native/MainActivity.kt "$PKG/MainActivity.kt"
cp android-native/PrintBridgePlugin.kt "$PKG/PrintBridgePlugin.kt"
npx cap sync android
