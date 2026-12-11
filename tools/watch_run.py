import json, sys, time, urllib.request, collections
RUN = sys.argv[1]
def get(u):
    return json.load(urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'w'})))
while True:
    try:
        jobs, page = [], 1
        while True:
            d = get(f'https://api.github.com/repos/lumeniqinfo-reels/yt-video/actions/runs/{RUN}/jobs?per_page=100&page={page}')
            jobs += d['jobs']
            if len(d['jobs']) < 100: break
            page += 1
        c = collections.Counter((j['status'], j['conclusion']) for j in jobs)
        run = get(f'https://api.github.com/repos/lumeniqinfo-reels/yt-video/actions/runs/{RUN}')
        print(time.strftime('%H:%M'), dict(c), run['status'], run['conclusion'], flush=True)
        fails = [j['name'] for j in jobs if j['conclusion'] == 'failure']
        if fails: print('FAILED', fails, flush=True)
        if run['status'] == 'completed':
            print('RUN DONE', run['conclusion'], flush=True); break
    except Exception as e:
        print('err', e, flush=True)
    time.sleep(600)
