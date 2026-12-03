#!/usr/bin/env sh
# General Sans is under the ITF Free Font License: we may self-host it on our own site, but not
# redistribute it (a public repo counts), so it isn't committed. This fetches it from Fontshare
# before dev/build. The files are used unmodified, as the license requires.
set -eu
dir="public/fonts"
[ -f "$dir/GeneralSans-Variable.woff2" ] && [ -f "$dir/GeneralSans-VariableItalic.woff2" ] && exit 0
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
echo "Fetching General Sans from Fontshare..."
curl -fsSL -o "$tmp/general-sans.zip" "https://api.fontshare.com/v2/fonts/download/general-sans"
mkdir -p "$dir"
unzip -j -o -q "$tmp/general-sans.zip" "*/WEB/fonts/GeneralSans-Variable.woff2" "*/WEB/fonts/GeneralSans-VariableItalic.woff2" -d "$dir"
