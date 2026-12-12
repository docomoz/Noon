#!/bin/bash
# Builds the Mac App Store version of Noon from the regular build:
# sandboxed, with its own bundle ID, compiled Assets.car, Xcode/SDK DT* metadata,
# privacy manifest and the App Store signature, packed into a .pkg.
#
# Local test (no Apple account needed): sandboxed app signed ad-hoc → build/appstore/Noon.app
#   ./build-appstore.sh
#
# Upload build (see AppStore/README.md):
#   MAS_APP_IDENTITY="Apple Distribution: Maksim Berezkin (TEAMID)" \
#   MAS_INSTALLER_IDENTITY="3rd Party Mac Developer Installer: Maksim Berezkin (TEAMID)" \
#   MAS_PROFILE=~/Downloads/Noon_Mac_App_Store.provisionprofile \
#   ./build-appstore.sh
#   → build/appstore/Noon.pkg, ready for Transporter.
set -euo pipefail
cd "$(dirname "$0")"

BUNDLE_ID="${MAS_BUNDLE_ID:-com.docomoz.noon}"
APP_IDENTITY="${MAS_APP_IDENTITY:-}"
INSTALLER_IDENTITY="${MAS_INSTALLER_IDENTITY:-}"
PROFILE="${MAS_PROFILE:-}"

if [ -n "$APP_IDENTITY" ] && { [ -z "$INSTALLER_IDENTITY" ] || [ -z "$PROFILE" ]; }; then
  echo "✗ An upload build needs all three: MAS_APP_IDENTITY, MAS_INSTALLER_IDENTITY and MAS_PROFILE" >&2
  exit 1
fi

if [ -n "$APP_IDENTITY" ] && xcode-select -p 2>/dev/null | grep -qi 'beta'; then
  echo "⚠ Selected Xcode looks like a beta ($(xcode-select -p)) — App Store Connect rejects beta toolchains." >&2
fi

echo "▸ Regular build without Sparkle ($BUNDLE_ID)…"
# The App Store updates the app itself: self-update (Sparkle) is compiled out and not embedded.
# Pass NOON_BUNDLE_ID so App Intents metadata and SSU phrase models are generated directly for the MAS ID.
# Note: this replaces build/Noon.app with that variant and leaves no DMG — run ./build.sh again for the DMG.
NOON_APPSTORE=1 NOON_BUNDLE_ID="$BUNDLE_ID" DEVELOPER_ID= NOTARY_PROFILE= ./build.sh >/dev/null

OUT="build/appstore"
APP="$OUT/Noon.app"
rm -rf "$OUT" && mkdir -p "$OUT"
cp -R build/Noon.app "$APP"
rm -f "$APP/Contents/_CodeSignature/CodeResources"
if [ -e "$APP/Contents/Frameworks/Sparkle.framework" ] || otool -L "$APP/Contents/MacOS/Noon" | grep -q Sparkle \
   || /usr/libexec/PlistBuddy -c "Print :SUFeedURL" "$APP/Contents/Info.plist" >/dev/null 2>&1; then
  echo "✗ Sparkle got into the App Store build" >&2
  exit 1
fi

plist_set() {
  local plist="$1" key="$2" type="$3" value="$4"
  /usr/libexec/PlistBuddy -c "Delete :$key" "$plist" >/dev/null 2>&1 || true
  /usr/libexec/PlistBuddy -c "Add :$key $type $value" "$plist"
}

echo "▸ Asset catalog (Assets.car)…"
ASSET_CAT="$OUT/Assets.xcassets"
ICONSET="$ASSET_CAT/AppIcon.appiconset"
mkdir -p "$ICONSET"
for s in 16 32 128 256 512; do
  sips -z $s $s Resources/icon-1024.png --out "$ICONSET/icon_${s}x${s}.png" >/dev/null
  sips -z $((s * 2)) $((s * 2)) Resources/icon-1024.png --out "$ICONSET/icon_${s}x${s}@2x.png" >/dev/null
done
cat > "$ASSET_CAT/Contents.json" <<'JSON'
{"info":{"author":"xcode","version":1}}
JSON
cat > "$ICONSET/Contents.json" <<'JSON'
{
  "images": [
    {"filename": "icon_16x16.png", "idiom": "mac", "scale": "1x", "size": "16x16"},
    {"filename": "icon_16x16@2x.png", "idiom": "mac", "scale": "2x", "size": "16x16"},
    {"filename": "icon_32x32.png", "idiom": "mac", "scale": "1x", "size": "32x32"},
    {"filename": "icon_32x32@2x.png", "idiom": "mac", "scale": "2x", "size": "32x32"},
    {"filename": "icon_128x128.png", "idiom": "mac", "scale": "1x", "size": "128x128"},
    {"filename": "icon_128x128@2x.png", "idiom": "mac", "scale": "2x", "size": "128x128"},
    {"filename": "icon_256x256.png", "idiom": "mac", "scale": "1x", "size": "256x256"},
    {"filename": "icon_256x256@2x.png", "idiom": "mac", "scale": "2x", "size": "256x256"},
    {"filename": "icon_512x512.png", "idiom": "mac", "scale": "1x", "size": "512x512"},
    {"filename": "icon_512x512@2x.png", "idiom": "mac", "scale": "2x", "size": "512x512"}
  ],
  "info": {"author": "xcode", "version": 1}
}
JSON
xcrun actool --compile "$APP/Contents/Resources" \
  --platform macosx \
  --minimum-deployment-target 14.0 \
  --app-icon AppIcon \
  --output-partial-info-plist "$OUT/icon-info.plist" \
  "$ASSET_CAT" >/dev/null
rm -rf "$ASSET_CAT" "$OUT/icon-info.plist"

echo "▸ App Store bundle metadata ($BUNDLE_ID)…"
PLIST="$APP/Contents/Info.plist"
XCODE_VER=$(xcodebuild -version | awk '/^Xcode / { print $2 }')
XCODE_BUILD=$(xcodebuild -version | awk '/^Build version / { print $3 }')
DT_XCODE=$(awk -v v="$XCODE_VER" 'BEGIN { split(v, a, "."); printf "%02d%d%d", a[1]+0, a[2]+0, a[3]+0 }')
SDK_VER=$(xcrun --sdk macosx --show-sdk-version)
SDK_BUILD=$(xcrun --sdk macosx --show-sdk-build-version)
OS_BUILD=$(sw_vers -buildVersion)

plist_set "$PLIST" CFBundleIdentifier string "$BUNDLE_ID"
plist_set "$PLIST" CFBundleIconFile string "AppIcon"
plist_set "$PLIST" CFBundleIconName string "AppIcon"
plist_set "$PLIST" ITSAppUsesNonExemptEncryption bool false
plist_set "$PLIST" BuildMachineOSBuild string "$OS_BUILD"
plist_set "$PLIST" DTCompiler string "com.apple.compilers.llvm.clang.1_0"
plist_set "$PLIST" DTPlatformBuild string "$SDK_BUILD"
plist_set "$PLIST" DTPlatformName string "macosx"
plist_set "$PLIST" DTPlatformVersion string "$SDK_VER"
plist_set "$PLIST" DTSDKBuild string "$SDK_BUILD"
plist_set "$PLIST" DTSDKName string "macosx$SDK_VER"
plist_set "$PLIST" DTXcode string "$DT_XCODE"
plist_set "$PLIST" DTXcodeBuild string "$XCODE_BUILD"
cp AppStore/PrivacyInfo.xcprivacy "$APP/Contents/Resources/PrivacyInfo.xcprivacy"

ENTITLEMENTS="$OUT/Noon.entitlements"
cp AppStore/Noon.entitlements "$ENTITLEMENTS"

if [ -z "$APP_IDENTITY" ]; then
  echo "▸ Signing ad-hoc with the sandbox (local test only)…"
  xattr -cr "$APP" 2>/dev/null || true
  codesign --force --sign - --entitlements "$ENTITLEMENTS" "$APP"
  codesign -d --entitlements - "$APP" 2>/dev/null | grep -q app-sandbox
  echo "✓ Sandboxed test build: $(pwd)/$APP"
  echo "  It can't be uploaded to the App Store — that needs certificates (see AppStore/README.md)."
  exit 0
fi

echo "▸ Provisioning profile…"
PROFILE_PLIST="$OUT/profile.plist"
security cms -D -i "$PROFILE" > "$PROFILE_PLIST"
APP_ID=$(/usr/libexec/PlistBuddy -c "Print :Entitlements:com.apple.application-identifier" "$PROFILE_PLIST")
TEAM_ID=$(/usr/libexec/PlistBuddy -c "Print :Entitlements:com.apple.developer.team-identifier" "$PROFILE_PLIST")
if [ "$APP_ID" != "$TEAM_ID.$BUNDLE_ID" ]; then
  echo "✗ The profile is issued for $APP_ID, but the app is $TEAM_ID.$BUNDLE_ID" >&2
  exit 1
fi
cp "$PROFILE" "$APP/Contents/embedded.provisionprofile"
plist_set "$ENTITLEMENTS" com.apple.application-identifier string "$APP_ID"
plist_set "$ENTITLEMENTS" com.apple.developer.team-identifier string "$TEAM_ID"

# Strip extended attributes (especially com.apple.quarantine from copied assets/profiles,
# which App Store validation rejects with ITMS-91109).
xattr -cr "$APP" 2>/dev/null || true
if xattr -lr "$APP" 2>/dev/null | grep -q 'com\.apple\.quarantine'; then
  echo "✗ com.apple.quarantine is still present inside $APP" >&2
  exit 1
fi

echo "▸ Signing for the App Store…"
codesign --force --options runtime --timestamp --sign "$APP_IDENTITY" --entitlements "$ENTITLEMENTS" "$APP"
codesign --verify --strict --verbose=2 "$APP"

echo "▸ Packing installer…"
productbuild --component "$APP" /Applications --sign "$INSTALLER_IDENTITY" "$OUT/Noon.pkg"
pkgutil --check-signature "$OUT/Noon.pkg" | head -3

VERSION=$(/usr/libexec/PlistBuddy -c "Print :CFBundleShortVersionString" "$PLIST")
BUILD=$(/usr/libexec/PlistBuddy -c "Print :CFBundleVersion" "$PLIST")
echo "✓ Ready to upload: $(pwd)/$OUT/Noon.pkg (version $VERSION, build $BUILD)"
echo "  Open Transporter and drag Noon.pkg into it."
