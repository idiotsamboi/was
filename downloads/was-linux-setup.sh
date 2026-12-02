#!/usr/bin/env bash
# was? for Linux: x86_64 and ARM64 (Raspberry Pi, Orange Pi).
# Downloads the matching package from the latest release, checks its checksum, installs it to
# ~/.local/share/was-app and adds a `was` command in ~/.local/bin. No root needed.
# Review before running:  less was-linux-setup.sh
# Run:                    bash was-linux-setup.sh
set -euo pipefail

case "$(uname -m)" in
  x86_64)          ARCH=x86_64 ;;
  aarch64|arm64)   ARCH=arm64 ;;
  *) echo "Unsupported machine: $(uname -m). Use Windows or build from source." >&2; exit 1 ;;
esac

BASE="https://github.com/idiotsamboi/was/releases/latest/download"
PKG="was-linux-$ARCH.tar.gz"
APP="$HOME/.local/share/was-app"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

echo "== Downloading $PKG"
curl -fL --progress-bar -o "$TMP/$PKG" "$BASE/$PKG"
curl -fsSL -o "$TMP/$PKG.sha256" "$BASE/$PKG.sha256"
echo "== Checking checksum"
(cd "$TMP" && sha256sum -c "$PKG.sha256")

echo "== Installing to $APP"
rm -rf "$APP" && mkdir -p "$APP"
tar -xzf "$TMP/$PKG" -C "$APP"

mkdir -p "$HOME/.local/bin"
ln -sf "$APP/was/was" "$HOME/.local/bin/was"

echo
echo "Installed. Start it with:  was"
echo "Then open http://127.0.0.1:8765 in your browser (it may open for you)."
echo "If 'was' is not found, add ~/.local/bin to your PATH."
