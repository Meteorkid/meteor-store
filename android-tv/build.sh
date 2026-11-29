#!/usr/bin/env bash
# Meteor TV WebView APK，无 Gradle：aapt2 + javac + d8 + apksigner。
set -euo pipefail
cd "$(dirname "$0")"
SDK="${ANDROID_HOME:-$HOME/Library/Android/sdk}"
BT="$(ls -d "$SDK"/build-tools/* 2>/dev/null | sort -V | tail -1)"
PLATFORM="$SDK/platforms/android-35/android.jar"
[ -x "$BT/aapt2" ] || { echo "no build-tools in $SDK"; exit 1; }
[ -f "$PLATFORM" ] || { echo "no android-35 platform in $SDK"; exit 1; }
OUT=build
rm -rf "$OUT"; mkdir -p "$OUT/gen" "$OUT/classes" "$OUT/dex" dist
"$BT/aapt2" compile --dir app/res -o "$OUT/res.zip"
"$BT/aapt2" link -o "$OUT/base.apk" -I "$PLATFORM" --manifest app/AndroidManifest.xml \
  -R "$OUT/res.zip" --java "$OUT/gen" --auto-add-overlay \
  --min-sdk-version 23 --target-sdk-version 35 --version-code 2 --version-name 1.1.0
find app/src "$OUT/gen" -name '*.java' > "$OUT/sources.txt"
javac -source 8 -target 8 -bootclasspath "$PLATFORM" -d "$OUT/classes" @"$OUT/sources.txt" 2>&1 | grep -v 'bootstrap class path' || true
[ -f "$OUT/classes/top/imagentx/meteortv/MainActivity.class" ] || { echo "compile failed"; exit 1; }
jar cf "$OUT/classes.jar" -C "$OUT/classes" .
"$BT/d8" --lib "$PLATFORM" --min-api 23 --release --output "$OUT/dex" "$OUT/classes.jar"
cp "$OUT/base.apk" "$OUT/app.apk"
(cd "$OUT" && zip -q -j app.apk dex/classes.dex)
"$BT/zipalign" -f 4 "$OUT/app.apk" "$OUT/aligned.apk"
KS="$HOME/Doubao/chats/2026-11-29/new-chat-1/meteortv/keystore/meteor.jks"
"$BT/apksigner" sign --ks "$KS" --ks-pass pass:meteor-meteor --key-pass pass:meteor-meteor \
  --min-sdk-version 23 --out "dist/MeteorTV-WebView-1.1.0.apk" "$OUT/aligned.apk"
"$BT/apksigner" verify --min-sdk-version 23 "dist/MeteorTV-WebView-1.1.0.apk"
"$BT/aapt2" dump badging "dist/MeteorTV-WebView-1.1.0.apk" | grep -E 'package:|application-label|launchable-activity|uses-permission: name=' | head -10
ls -lh "dist/MeteorTV-WebView-1.1.0.apk"
