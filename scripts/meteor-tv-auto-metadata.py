from pathlib import Path
from urllib.request import Request,urlopen
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from collections import Counter,defaultdict
from datetime import date,datetime
from email.utils import parsedate_to_datetime
import argparse,csv,fcntl,json,os,re,time,unicodedata

parser=argparse.ArgumentParser(description='从已有 TVmaze 元数据断点续跑公开剧目详情')
parser.add_argument('--state',required=True,type=Path)
parser.add_argument('--catalog',required=True,type=Path)
parser.add_argument('--unmatched',required=True,type=Path)
parser.add_argument('--max-new',type=int,default=24)
args=parser.parse_args()
os.umask(0o077)
out=args.state
out.mkdir(parents=True,exist_ok=True)
archives=out/'details'
archives.mkdir(exist_ok=True)
ua='MeteorTV-CatalogueMetadata/0.1 (metadata and artwork research; no programme playback)'
last_network=0.0

def write(name,obj):
 path=out/name
 tmp=path.with_suffix('.tmp')
 tmp.write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
 tmp.replace(path)

def request(url, interval):
 global last_network
 for attempt in range(4):
  wait=interval-(time.monotonic()-last_network)
  if wait>0:time.sleep(wait)
  try:
   last_network=time.monotonic()
   with urlopen(Request(url,headers={'User-Agent':ua,'Accept':'text/html, application/json'}),timeout=15) as f:
    return f.read(4_000_000)
  except HTTPError as e:
   if e.code==404:return None
   if e.code not in (429,500,502,503,504):
    raise
   if attempt==3:
    raise RuntimeError(f'HTTP {e.code}: repeated upstream response; stop with checkpoint') from e
   raw=e.headers.get('Retry-After','')
   wait=0
   if raw.isdigit():
    wait=int(raw)
   elif raw:
    try: wait=max(0,parsedate_to_datetime(raw).timestamp()-time.time())
    except ValueError: pass
   wait=max(wait,5*(2**attempt))
   if wait>120:
    raise RuntimeError(f'HTTP {e.code}: Retry-After {wait:.0f}s; stop with checkpoint') from e
   print(f'HTTP {e.code}: normal backoff {wait:.0f}s',flush=True)
   time.sleep(wait)
  except (TimeoutError, URLError) as e:
   if attempt>=2:raise RuntimeError(f'transport error after same-origin retry: {e}') from e
   pause=15*(2**attempt)
   print(f'{type(e).__name__}: normal transport backoff {pause}s',flush=True)
   time.sleep(pause)
 raise AssertionError('unreachable')

def norm(s):
 return re.sub(r'[\s·]','',unicodedata.normalize('NFKC',s)).casefold()

def exclusions():
    films=args.catalog/'src/data/tv-direct-movies.json'
    series=args.catalog/'src/data/tv-direct-series.json'
    titles=set()
    for source in (series,films):
        for item in json.loads(source.read_bytes()):
            year=item.get('year')
            if year:
                titles.update((norm(value),year) for value in item['title'].values())
    return titles,[str(args.catalog)]

def ledger(blocked):
 index=args.unmatched
 candidates=defaultdict(list)
 for row in csv.DictReader(index.open(encoding='utf-8-sig')):
  if row['source']!='cms' or row['status']!='no_cover_reference' or row['year'] not in ('2023','2024','2025','2026'):
   continue
  episode=int(row['maxEpisode'])
  if not 2<=episode<=150: continue
  key=(norm(row['title']),int(row['year']))
  if key in blocked:continue
  candidates[key].append(row)
 return index,candidates

def classify(obj,candidates,metrics):
 try:
  image=(obj.get('image') or {}).get('original')
  if not image or not image.startswith('https://static.tvmaze.com/'):
   metrics['no_poster']+=1;return
  embeds=obj.get('_embedded',{})
  seasons=embeds.get('seasons') or []
  if len(seasons)!=1 or obj.get('type')!='Scripted' or obj.get('language')!='Chinese':
   metrics['version_scope']+=1;return
  season=seasons[0]
  premiered=date.fromisoformat(obj['premiered'])
  seasonYear=date.fromisoformat(season['premiereDate']).year
  final=date.fromisoformat(season['endDate'])
  if final>date.today() or premiered>date.today() or seasonYear!=premiered.year:
   metrics['air_dates']+=1;return
  ep=season['episodeOrder']
  if not isinstance(ep,int) or not 2<=ep<=150:
   metrics['outside_episode_range']+=1;return
 except (TypeError,ValueError,KeyError):
  metrics['incomplete_metadata']+=1;return
 aliases={obj['name']}
 al=embeds.get('akas') or []
 aliases.update(r['name'] for r in al if (r.get('country') or {}).get('code') in ('CN',None))
 related={r['title']:r for t in aliases
          for r in candidates.get((norm(t),premiered.year),[])
          if int(r['maxEpisode'])==ep}
 if len(related)!=1:
  metrics['no_exact_unmatched_reference' if not related else 'multiple_local_title_records']+=1;return
 row=next(iter(related.values()))
 return dict(title=row['title'],titleEn=obj['name'],year=premiered.year,kind='series',episodeMin=1,episodeMax=ep,candidateRows=int(row['count']),
             aliases=sorted(aliases),premiereDate=str(premiered),episodeEnd=str(final),tvmazeId=obj['id'],posterUrl=image,posterPage=obj['url'],
             versionEvidence=obj['url'],genres=[[label,label] for label in obj.get('genres',[])],
             checkState='metadata exact, artwork unverified',source='TVmaze public API')

def details_phase(rows,max_new):
 blocked,catalogue=exclusions()
 index,candidates=ledger(blocked)
 accepted=[]
 metrics=Counter()
 new=0
 checked=0
 for id in rows:
  local=archives/f'{id}.json'
  if local.exists():
   obj=json.loads(local.read_text())
  else:
   if new>=max_new:break
   url='https://api.tvmaze.com/shows/'+id+'?'+urlencode([('embed[]','akas'),('embed[]','seasons')])
   try:
    body=request(url,.72)
    obj=json.loads(body) if body is not None else None
   except (HTTPError,RuntimeError,TimeoutError,ValueError) as err:
    print(f'details paused at {id}: {type(err).__name__} {str(err)[:180]}',flush=True)
    break
   tmp=local.with_suffix('.tmp')
   tmp.write_text(json.dumps(obj,ensure_ascii=False))
   tmp.replace(local)
   new+=1
  checked+=1
  if obj:
   match=classify(obj,candidates,metrics)
   if match:accepted.append(match)
  else: metrics['missing_show']+=1
  if checked%25==0 or checked==len(rows):
   summary(accepted,metrics,checked,rows,catalogue,index)
 summary(accepted,metrics,checked,rows,catalogue,index)

def summary(accepted,metrics,checked,rows,catalogue,index):
 dup=Counter((row['title'],row['year']) for row in accepted)
 distinct=[row for row in accepted if dup[row['title'],row['year']]==1]
 obj={'checked':checked,'listedShows':len(rows),'complete':checked==len(rows),'matchedWorks':len(distinct),
      'matchedInputRows':sum(row['candidateRows'] for row in distinct),'episodeBoundsTotal':sum(row['episodeMax'] for row in distinct),
      'source':'https://www.tvmaze.com/api','remainingShowDetails':len(rows)-checked,
      'metadataRejections':metrics,'multipleRemoteIdsForSingleLocalWork':sum(n>1 for n in dup.values()),
      'catalogueExclusions':catalogue,'ledger':str(index),'at':datetime.now().astimezone().isoformat()}
 write('matches.json',distinct)
 write('details-checkpoint.json',obj)
 print('details',checked,'/',len(rows),'exact poster references',len(distinct),'raw rows',obj['matchedInputRows'],flush=True)

if __name__=='__main__':
    assert 0<=args.max_new<=100
    with (out/'worker.lock').open('a') as guard:
        try:
            fcntl.flock(guard,fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError:
            raise SystemExit(0)
        cache=json.loads((out/'listing.json').read_bytes())
        assert cache['lastCompletedPage']==93
        details_phase(cache['shows'],args.max_new)
