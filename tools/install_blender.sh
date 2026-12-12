#!/usr/bin/env bash
# Robust Blender 4.2.3 install: stagger start, try several mirrors, verify, fall back to apt.
set -u
sleep $((RANDOM % 120))
V=4.2.3
FILE=blender-$V-linux-x64.tar.xz
MIRRORS=(
  "https://download.blender.org/release/Blender4.2/$FILE"
  "https://mirrors.dotsrc.org/blender/release/Blender4.2/$FILE"
  "https://ftp.nluug.nl/pub/graphics/blender/release/Blender4.2/$FILE"
  "https://mirror.clarkson.edu/blender/release/Blender4.2/$FILE"
  "https://ftp.halifax.rwth-aachen.de/blender/release/Blender4.2/$FILE"
)
for round in 1 2 3; do
  for u in "${MIRRORS[@]}"; do
    echo "try $u"
    rm -f b.tar.xz
    if curl -fsSL --connect-timeout 20 --max-time 900 --retry 2 -o b.tar.xz "$u" && xz -t b.tar.xz 2>/dev/null; then
      tar xf b.tar.xz && echo "$PWD/blender-$V-linux-x64" >> "$GITHUB_PATH" && echo "blender ok from $u" && exit 0
    fi
    sleep 5
  done
  sleep 30
done
echo "mirrors failed, apt fallback"
sudo apt-get install -y -qq blender && exit 0
exit 1
