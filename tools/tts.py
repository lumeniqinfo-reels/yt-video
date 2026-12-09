import asyncio, json, sys, os
import edge_tts

VOICE = "en-US-AndrewNeural"
RATE = "-4%"
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
scenes = json.load(open(os.path.join(root, "script.json"), encoding="utf-8"))
os.makedirs(os.path.join(root, "public", "audio"), exist_ok=True)

async def one(s):
    out = os.path.join(root, "public", "audio", s["id"] + ".mp3")
    comm = edge_tts.Communicate(s["text"], VOICE, rate=RATE, boundary="WordBoundary")
    words = []
    with open(out, "wb") as f:
        async for ch in comm.stream():
            if ch["type"] == "audio":
                f.write(ch["data"])
            elif ch["type"] == "WordBoundary":
                words.append({"t": ch["text"], "s": ch["offset"] / 1e7, "d": ch["duration"] / 1e7})
    json.dump(words, open(os.path.join(root, "public", "audio", s["id"] + ".json"), "w"))
    print(s["id"], len(words), "words")

FORCE=set(sys.argv[1:])
async def main():
    for s in scenes:
        if os.path.exists(os.path.join(root,'public','audio',s['id']+'.json')) and s['id'] not in FORCE:
            continue
        for attempt in range(3):
            try:
                await one(s)
                break
            except Exception as e:
                print("retry", s["id"], e)
                await asyncio.sleep(2)

asyncio.run(main())
