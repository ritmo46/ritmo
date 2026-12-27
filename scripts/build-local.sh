#!/usr/bin/env bash
# Compila en tu ordenador (necesita JDK 17+ y Android SDK). Uso: scripts/build-local.sh aab | apk
set -e
cd "$(dirname "$0")/.."
npm install
npx expo prebuild --platform android --clean
cd android
if [ "$1" = "apk" ]; then ./gradlew assembleRelease; echo "APK: android/app/build/outputs/apk/release/app-release.apk"
else ./gradlew bundleRelease; echo "AAB: android/app/build/outputs/bundle/release/app-release.aab"; fi
