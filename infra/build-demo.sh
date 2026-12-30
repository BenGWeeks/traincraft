#!/usr/bin/env bash
# Include a separately signed Android demo in this static export only.
set -euo pipefail
apk=${1:?Pass a signed TrainCraft demo APK}
apk=$(realpath "$apk")
apksigner verify --print-certs "$apk"
package=$(aapt dump badging "$apk" | sed -n "s/^package: name='\([^']*\)'.*/\1/p")
test "$package" = com.thetraincraft.demo
cd "$(dirname "$0")/.."
TRAINCRAFT_ANDROID_DEMO=1 bun run build:demo
install -m 644 "$apk" web/out-demo/traincraft-demo.apk
(cd web/out-demo && sha256sum traincraft-demo.apk > traincraft-demo.apk.sha256)
