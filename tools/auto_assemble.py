import re, sys, json, subprocess, time, urllib.request
SHA = sys.argv[1]
def get(u): return json.load(urllib.request.urlopen(u))
B = "https://api.github.com/repos/lumeniqinfo-reels/yt-video/actions/"
rid = None
while True:
    try:
        if rid is None:
            runs = get(B + "runs?per_page=8")["workflow_runs"]
            c = [r["id"] for r in runs if r["name"] == "Finish 3D video" and r["head_sha"].startswith(SHA)]
            if c: rid = c[0]; print("watching", rid, flush=True)
        else:
            r = get(B + f"runs/{rid}")
            print(time.strftime("%H:%M"), r["status"], r["conclusion"], flush=True)
            if r["status"] == "completed":
                if r["conclusion"] != "success": print("FAILED", flush=True); break
                p = ".github/workflows/assemble3d.yml"
                s = open(p, encoding="utf-8").read()
                s = re.sub(r"(dl_chunks\.py .*)", lambda m: m.group(1) + " " + str(rid), s)
                open(p, "w", encoding="utf-8", newline="\n").write(s)
                open("trigger/assemble3d.txt", "w").write("a" + str(rid) + "\n")
                import os; os.environ["GIT_TERMINAL_PROMPT"] = "0"
                subprocess.run(["git", "add", "-A"])
                subprocess.run(["git", "commit", "-q", "-m", "assemble3d: add re-rendered town run\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>"])
                subprocess.run(["git", "push"])
                print("ASSEMBLE TRIGGERED", flush=True); break
    except Exception as e: print("err", e, flush=True)
    time.sleep(300)
