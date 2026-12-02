#!/usr/bin/env bash
# was? setup for Linux and Raspberry Pi (Debian/Ubuntu family).
# Installs Python tools, sets up the app, and starts it as a service.
# Review before running:  less was-linux-setup.sh
# Run:                    bash was-linux-setup.sh
set -euo pipefail

DIR="${WAS_DIR:-$HOME/was}"

echo "== Installing Python tools (asks for your password once)"
sudo apt install -y python3 python3-venv git

if [ ! -d "$DIR/.git" ]; then
  echo "== Getting the code into $DIR"
  git clone https://github.com/idiotsamboi/was "$DIR"
fi
cd "$DIR"

echo "== Installing was? into a private Python environment"
scripts/install.sh

echo "== Starting was? as a service and enabling nightly backups"
sudo cp deploy/was.service deploy/was-backup.service deploy/was-backup.timer /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now was was-backup.timer

echo
echo "Done. Open the address shown in the service log and create the owner account."
echo "Your one-time setup code:"
journalctl -u was --no-pager | grep "setup code" | tail -n 1 || echo "(not found yet: run  journalctl -u was | grep \"setup code\")"
