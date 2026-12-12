import json, os, sys, time, urllib.request, zipfile, io
repo, token = sys.argv[1], os.environ["GH_TOKEN"]
runs = sys.argv[2:]
os.makedirs("chunks", exist_ok=True)
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):
        return None
def fetch_zip(url):
    op = urllib.request.build_opener(NoRedirect)
    r = urllib.request.Request(url, headers={"Authorization": "Bearer " + token, "Accept": "application/vnd.github+json"})
    try:
        return op.open(r, timeout=300).read()
    except urllib.error.HTTPError as e:
        if e.code in (301, 302, 303, 307, 308):
            return urllib.request.urlopen(e.headers["Location"], timeout=600).read()
        raise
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
        for attempt in range(5):
            try:
                data = fetch_zip(f"https://api.github.com/repos/{repo}/actions/artifacts/{a['id']}/zip")
                zipfile.ZipFile(io.BytesIO(data)).extractall("chunks")
                n += 1
                break
            except Exception as e:
                print("retry", a["name"], attempt, e)
                time.sleep(10)
        else:
            print("::error::artifact failed", a["name"])
print("downloaded", n, "files in chunks:", len(os.listdir("chunks")))
sys.exit(0 if len(os.listdir("chunks")) >= 109 else 1)
