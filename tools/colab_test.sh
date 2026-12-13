#!/usr/bin/env bash
# Colab T4 test: render one town frame on the GPU and report the time.
set -e
cd /content
V=4.2.3
[ -d blender-$V-linux-x64 ] || { wget -q https://download.blender.org/release/Blender4.2/blender-$V-linux-x64.tar.xz; tar xf blender-$V-linux-x64.tar.xz; }
apt-get -qq install -y libxi6 libxxf86vm1 libxfixes3 libxrender1 libgl1 libsm6 libxkbcommon0 >/dev/null 2>&1 || true
cd /content/yt-video
rm -f /content/o/w_010600.png
S=$(date +%s)
GPU=1 /content/blender-$V-linux-x64/blender -b -P tools/blender_world.py -- /content/o 10600 10600 2 1920 40 CYCLES > /content/blender.log 2>&1 || true
echo "SECONDS_FOR_ONE_FRAME=$(($(date +%s)-S))"
grep -m2 "USING GPU\|Error" /content/blender.log || true
ls -la /content/o
