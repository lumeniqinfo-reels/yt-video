# Project state: "Why does everything feel so expensive?" (finance explainer, 8:40, 1080p60)

Folder: this `video/` directory. Remotion 4.0.290 + Blender 5.3.1 (installed at `C:\Program Files\Blender Foundation\Blender 5.3\blender.exe`).

## DONE
- Research: Gallup (Apr 28 2026) + Pew (Oct 14 2026) numbers only. Script: `script.json` (26 scenes, ~1240 words).
- Voiceover: edge-tts `en-US-AndrewNeural` -> `public/audio/sNN.mp3` + word timings `sNN.json` (`python tools/tts.py [forceIds]`).
- Timeline: `python tools/timeline.py` -> `src/timeline.json` (31,228 frames @60fps = 520.5 s).
- Audio mix: `python tools/mix.py` -> `out/audio.m4a` (-14.1 LUFS, 520.5 s). Voice + synthesized ambient bed, ducked.
- Scenes: `src/scenes.tsx` (s01-s13) + `src/scenes2.tsx` (s14-s26); one continuous camera in `src/Video.tsx`; 31 animated Lottie stickers in `public/stickers`.
- 3D: `tools/blender_props.py` renders coin/dollar/arrow loops (72 frames, 512px, transparent) into `public/props/<name>/f_0001..0072.png`. `Prop3D` component in `src/ui.tsx`.
- All 137 cue phrases verified against narration; `npx tsc --noEmit -p .` clean.

## BENCHMARKS (this PC: 2-core Celeron N4500, 7.7 GB, Intel UHD, no GPU)
- Blender Eevee 512px prop: first frame ~76 s (shader compile), then ~5-6 s/frame. Full-1080p 3D for all 31k frames is NOT feasible (days), so Blender = hero props; Remotion = layout/charts/captions/camera.
- Always pass an ABSOLUTE output path to Blender (relative paths silently write nowhere).

## NEXT
1. Confirm props rendered: `ls public/props/*/ | wc -l` should be 72 each (coin, dollar, arrow). Log: `out/blender-<name>.log`. Re-run just a missing one: `"<blender.exe>" -b -P tools/blender_props.py -- coin "$(pwd -W)/public/props/coin" 72 512 32`.
2. Render stills to check layouts: `node tools/stills.mjs` (one per scene -> `out/stills/`; log `out/stills.log`) or pass frame list: `node tools/stills.mjs 120,3000`. Inspect for overlap / empty space; fix.
3. Benchmark Remotion speed: render ~300 frames (`npx remotion render src/index.ts Main out/bench.mp4 --frames=0-299 --concurrency=2`), extrapolate (31,228 frames).
4. Full render in ~3000-frame chunks (`--frames=a-b`, h264, `--crf=16`, `--pixel-format=yuv420p`), then ffmpeg concat + mux `out/audio.m4a` -> `out/final.mp4`.
5. Verify with ffprobe (60 fps, 520.5 s), extract a frame every ~10 s and look at them, check caption sync late in the video.
6. Deliver: video + thumbnail (`remotion still`) + title/description with sources (Gallup, Pew) and chapters; credit Google Noto animated emoji.

## Notes
- Do not `rm` globs (blocked by safety check); overwrite files instead.
- Reinstall deps if `node_modules` missing: `npm install`.

## UPDATE (latest)
- 3D props DONE (coin/dollar/arrow). Converted to WebP -> `public/p3d/<name>/f_0001..0072.webp` (2.9 MB). Original PNGs moved to `out/props_png` (not in repo).
- Fonts: switched to Montserrat via @remotion/google-fonts (portable to Linux/GitHub runners).
- Remotion headless Chrome had a corrupt partial download; fixed with `npx remotion browser ensure` after clearing `node_modules/.remotion/chrome-headless-shell`.
- User asked: "connect to this repo and render the video there" -> GitHub Actions render prepared: `.github/workflows/render.yml` (plan -> 18 parallel chunk jobs -> assemble with `assets/audio.m4a`). Local git repo initialised in this folder, NO commit/push yet.
- BLOCKER: need the GitHub repo URL (and the user's OK to push; repo should be PUBLIC for free unlimited Actions minutes, private has a monthly minute cap). No `gh` CLI installed; push needs the user's git login. Then: add remote, commit (needs git user.name/email), push, run workflow (`workflow_dispatch`), download `final-video` artifact.
- Layout check: `node tools/stills.mjs $(cat out/pick.txt)` -> `out/stills/*.png` (12 sample scenes). Review before the final render.
- Local fallback render (slow, ~hours): `node tools/render_chunks.mjs 1800 2 > out/render.out 2>&1`.

## UPDATE 2 (render launched)
- Layout review done on 12 sample scenes; fixed hook title/sticker overlap, outro title size, captions (single-line, char-limited), S05 chart labels, added `Ghost` placeholders so no area is empty before items pop in.
- LOCAL FULL RENDER STARTED: `node tools/render_chunks.mjs 1800 2 > out/render.out 2>&1` (background task b5zbxqrjs). Progress: `out/render.log` (one line per finished chunk, 18 chunks). Resumable: re-run the same command; finished chunks have `out/chunks/cNNN.mp4.done`.
- When all chunks are done the script itself concatenates and muxes -> `out/final.mp4` and writes `out/FINAL_REPORT.txt`.
- GitHub render still BLOCKED on the repo URL from the user (workflow ready in `.github/workflows/render.yml`).
- Remaining after final.mp4: ffprobe check, frame every ~10 s review, thumbnail via `npx remotion still src/index.ts Main out/thumb.png --frame=796`, deliver title/description.

## UPDATE 3 (usage limit reached)
- De-cluttered per user feedback: fewer stickers/props per scene, calmer background (no ticker, fewer symbols/rings), gentler camera, softer placeholders. Verified on stills.
- Local render STOPPED (was old design). Cloud render re-triggered by pushing trigger/render.txt (workflow cancels the older queued run). Watch: https://github.com/lumeniqinfo-reels/yt-video/actions ; download artifact `final-video`.
- TODO: confirm run #2 starts; if failed, read job error and fix; then verify final.mp4 (60 fps, ~520 s), check frames, thumbnail, title/description (Gallup Apr 28 2026, Pew Oct 14 2026, credit Google Noto animated emoji). Cron job 58b32347 is session-only.

## UPDATE 4
- Cloud run #2 state unknown to me (private repo, no gh CLI). Local fallback render of the de-cluttered design restarted (resumable; `out/render.log`). Stop it once the cloud `final-video` artifact is confirmed good.

## UPDATE 5
- Cloud runs 1-2: all render jobs OK; only assemble failed in 0s (ffmpeg missing on runner). Fixed by apt-installing ffmpeg; re-triggered as run 3.

## UPDATE 6
- Local render crashed (browser closed, chunk 2) and was ~0.16 fps (~50 h total) -> abandoned. Cloud render (run 3, ffmpeg fix) is the only path. Waiting for user to download `final-video` artifact.

## UPDATE 7 (Blender rebuild)
- User wants full Blender 3D + music + SFX (too basic/boring). Repo made public. New: tools/blender_world.py (continuous 3D camera through 26 stations, step 2 = 30fps 3D), tools/sound.py (+mix.py) music/SFX -> assets/audio.m4a, Video.tsx uses public/w frames when props bg=true, workflow render3d.yml (600-frame chunks, trigger/render3d.txt), blender_preview.yml (7 sample frames).
- NEXT: view blender-preview artifact for look/timing, tune, then trigger render3d.

## UPDATE 8 (NEW TOPIC: "If Governments Can Print Money...")
- Replaced script.json (old in script_v1.json): 43 scenes, 13.5 min (48,706 frames @60fps). Voice done (edge-tts), timeline rebuilt.
- 21 real photos (Wikimedia Commons, licences in film/credits.md) -> public/photos/*.jpg. Skill installed: .agents/skills/cinematic-film (used only for fetch_commons).
- New Remotion composition src/Cinema.tsx + src/shots.ts (photo / 3d / both modes, Ken Burns, grain, letterbox). Old scenes*.tsx/Video.tsx unused.
- TODO: Blender world must follow new 43 scenes (it reads timeline.json; add 'town' miniature station + photoreal bill texture), re-run sound.py/mix.py for new timeline (assets/audio.m4a must be rebuilt), trigger render3d via trigger/render3d.txt. Blender preview run (blender_preview.yml) result not yet seen.

## UPDATE 9
- Blender world: 43 stations, miniature town station for town*, textured dollar bills; audio rebuilt for 811.8 s (assets/audio.m4a). Launched render3d (trigger/render3d.txt, 900-frame chunks, Cycles 24 spp, gap-fill safety). Artifacts: final3d-video (1080p60) + small3d-video (720p). Public repo so Actions minutes free.

## UPDATE 10
- Render3D run #1 sat "Queued" >2 h and preview showed ~25 CPU-h per 1000 frames at 720p/24spp. Cut cost: Blender only for non-photo scenes (+45 frame margin), step 3 (20 fps 3D) with Remotion crossfade between frames, 1280x720, 16 spp. Re-triggered (r2); concurrency group cancels the queued run.

## UPDATE 11
- User: NO quality compromise. Reverted to 1080p, 30fps 3D (step 2), 40 spp Cycles+denoise, 450-frame chunks (~109 jobs, 20 concurrent). Kept only the lossless saving: no Blender frames for photo-only scenes. Expect ~15-20 h wall time.
- Preview frames reviewed: look OK; fixed white reflection blobs (card strength 9->3), darker sky; re-triggered (r4).
- Run #4 queued 10h without starting; re-triggered r5 with new concurrency group render3d-b (no cancel). User should cancel #4.
- Run 48730838338 (render3d #5): 105 chunks OK, 5 failed at Install Blender (29,37,39,56,101) -> user to click Re-run failed jobs; then assemble makes final3d-video/small3d-video.
- Finish3D workflow: renders chunks 29,37,39,56,101 + assembles with old run 48730838338 artifacts (final3d-video-v2/small3d-video-v2). Old artifacts expire ~3 days after Dec 11.
- Re-run-all by user wiped many chunk artifacts (only 48 left). finish3d now renders ALL missing chunks (see matrix) and assembles with surviving old artifacts.
- Finish run 48900449411 ended; chunks 7,21,49,56,62 still missing -> finish3d f3 renders them (robust installer) then assembles.
- Chunk 49 (photo-only, no Blender frames) failed at Remotion: fixed with black fallback PNG + remotion retry in finish3d.yml (pushed, no trigger). After run 48960867462 ends: set matrix to failed/missing chunks, bump trigger/finish3d.txt.
- g1: finish3d now renders only [49,62] (group finish3d-c, no cancel). assemble3d.yml (trigger/assemble3d.txt) pulls chunks from runs 48730838338, 48900449411, 48960867462 + NEED to add the g1 run id + run 48960867462's finished chunks (7,21,56). Trigger assemble after all done.
- g1 run id 48968450383 (chunks 49,62). Assemble must also download from 48968450383.
- ROOT CAUSE of chunk 49/62 failures: my robust-installer edit deleted the 'npm ci' step in finish3d.yml (npx remotion: could not determine executable). Fixed in g8; run 48960867462 (chunks 7,21,56) is doomed - ignore. g8 renders [7,21,49,56,62]. Then trigger assemble3d with run ids 48730838338,48900449411 + the g8 run.
- g8 run 48974824549 all 5 chunks OK. assemble3d triggered (h1) using runs 48730838338,48900449411,48974824549 -> artifacts final3d-video-v2 / small3d-video-v2.
- assemble3d download: chunk3d-76 from run 48730838338 returns HTTP 500 persistently (corrupt) -> re-rendering chunk 76 via finish3d i1; then add that run id to assemble3d.yml (dl_chunks list; later artifact overwrites earlier) and trigger assemble3d.
- ASSEMBLE DONE (run 49012725578): artifacts final3d-video-v2 (950MB) + small3d-video-v2 (88MB). Needs user download (auth) + review.
- Thumbnail out/thumb2.png (1280x720) and out/description.md ready. Waiting for user to download small3d-video-v2 from run 49012725578.
- REVIEW (small3d-video-v2): 1280x720, 60fps, 48706 frames, 811.77s, AAC audio OK. 15 frames checked: 3D coins/bars/orb, photo scenes, captions all fine. Flaw: town scenes (~3:00-3:40 range) supermarket is a blown-out white glow blob. Optional fix = re-render town chunks. Thumbnail out/thumb2.png, text out/description.md.
- v3 plan: town scenes (chunks 20-33) re-rendered with dark-blue supermarket (SMKT) + softer sign; assemble3d -> final3d-video-v3/small3d-video-v3 via tools/auto_assemble.py.
- town chunks run 49027150033 OK; assemble3d triggered manually (-> v3 artifacts).
- Colab T4 (lumeniq) test 2026-12-14: town frame 10600 ~52s render (+~4min first-time startup). Too slow for full renders vs GitHub parallel. Supermarket now blue but SIGN glow still too strong (also in v3). Optional: lower SIGN emit 1.1 -> 0.2 and re-render chunks 20-33 on GitHub.
- t2: town chunks 20-33 re-rendering with matte red sign (verified on T4). assemble via tools/auto_assemble.py <sha> -> v4 artifacts.
- v4 assembled (run 49231925784), downloading to Downloads; will unzip to final-video/ and verify (out/v4/sheet.jpg).
- 2026-12-14 16:54: v4 done on GitHub (run 49231925784). Chrome downloads keep stalling (slow connection). Waiting on user: stable network, or OK for temporary public release + curl resume.
- 2026-12-15 00:14: v4 download stalled at 488 MB since 20:52. Removed the obsolete 20-minute auto-check (cron 58b32347). Next: user switches network / resumes, or OKs temporary release.
