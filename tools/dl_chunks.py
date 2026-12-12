import json, os, sys, urllib.request, zipfile, io
repo, token = sys.argv[1], os.environ["GH_TOKEN"]
runs = sys.argv[2:]
os.makedirs("chunks", exist_ok=True)
def req(url):
    r = urllib.request.Request(url, headers={"Authorization": "Bearer " + token, "Accept": "application/vnd.github+json"})
    return urllib.request.urlopen(r, timeout=300)
n = 0
for run in runs:
    try:
        d = json.load(req(f"https://api.github.com/repos/{repo}/actions/runs/{run}/artifacts?per_page=100"))
    except Exception as e:
        print("::error::list failed", run, e); continue
    for a in d["artifacts"]:
        if not a["name"].startswith("chunk3d") or a["expired"]:
            continue
        try:
            data = req(f"https://api.github.com/repos/{repo}/actions/artifacts/{a['id']}/zip").read()
            zipfile.ZipFile(io.BytesIO(data)).extractall("chunks")
            n += 1
        except Exception as e:
            print("::error::artifact failed", a["name"], e)
print("downloaded", n, "files in chunks:", len(os.listdir("chunks")))
sys.exit(0 if len(os.listdir("chunks")) >= 109 else 1)
