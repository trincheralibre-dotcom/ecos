#!/usr/bin/env python3
"""Generate static ECOS Spanish voice lines with ElevenLabs. No calls unless --generate."""
import argparse, json, os, re, sys, tempfile, urllib.request, urllib.error
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
DIR=ROOT/'vo'/'timeline'
SCRIPTS=json.loads((DIR/'scripts.json').read_text(encoding='utf-8'))
CLIPS=SCRIPTS['clips']
def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--scope',default='sample',help='sample, all, role name, or clip identifier')
    parser.add_argument('--voice-id',default='',help='Voice ID override for sample/one clip')
    parser.add_argument('--generate',action='store_true',help='Actually request audio, consuming ElevenLabs credits')
    parser.add_argument('--max-chars',type=int,default=6000)
    args=parser.parse_args()
    scope=args.scope
    if scope=='sample': selected=['morning']
    elif scope=='all': selected=list(CLIPS)
    elif scope in CLIPS: selected=[scope]
    elif scope in SCRIPTS['roles']: selected=[k for k,v in CLIPS.items() if v['role']==scope]
    else: parser.error('Unknown scope')
    path=DIR/'manifest.json'
    if path.exists(): manifest=json.loads(path.read_text(encoding='utf-8'))
    else: manifest={'clips':{}}
    manifest.setdefault('clips',{})
    selected=[k for k in selected if not ((DIR/'es'/f'{k}.mp3').is_file() and manifest['clips'].get(k)==f'es/{k}.mp3')]
    count=sum(len(CLIPS[k].get('tts',CLIPS[k]['es'])) for k in selected)
    print(f'{len(selected)} new clips, {count} characters. Existing recordings are skipped.')
    if count>args.max_chars: parser.error('Character safety limit exceeded')
    if not args.generate:
        for k in selected: print(f"{k}: {CLIPS[k]['role']} · {CLIPS[k]['es']}")
        return
    if not selected: return
    key=os.environ.get('ELEVENLABS_API_KEY','').strip()
    if not key: parser.error('Configure the ELEVENLABS_API_KEY secret first')
    try: voices=json.loads(os.environ.get('ECOS_VOICE_MAP') or '{}')
    except json.JSONDecodeError: parser.error('ECOS_VOICE_MAP must be a JSON object')
    if not isinstance(voices,dict): parser.error('ECOS_VOICE_MAP must be a JSON object')
    if args.voice_id and len(selected)>1: parser.error('Direct voice ID is only for a single clip')
    missing=[]
    for k in selected:
        v=args.voice_id or voices.get(CLIPS[k]['role'],'')
        if not isinstance(v,str) or not re.fullmatch(r'[a-zA-Z0-9_-]{8,80}',v): missing.append(CLIPS[k]['role'])
    if missing: parser.error('Missing or invalid voice IDs for: '+', '.join(sorted(set(missing))))
    (DIR/'es').mkdir(exist_ok=True)
    for k in selected:
        clip=CLIPS[k]; voice=args.voice_id or voices[clip['role']]
        settings={'stability':0.48,'similarity_boost':0.75,'style':0.18,'use_speaker_boost':True};settings.update(clip.get('settings',{}))
        payload=json.dumps({'text':clip.get('tts',clip['es']),'model_id':clip.get('model','eleven_multilingual_v2'),'voice_settings':settings},ensure_ascii=False).encode()
        req=urllib.request.Request('https://api.elevenlabs.io/v1/text-to-speech/'+voice+'?output_format=mp3_44100_128',data=payload,headers={'xi-api-key':key,'Content-Type':'application/json','Accept':'audio/mpeg'},method='POST')
        try:
            with urllib.request.urlopen(req,timeout=90) as response:
                if not response.headers.get('Content-Type','').startswith('audio/'):
                    raise RuntimeError('Unexpected response format')
                audio=response.read(12*1024*1024+1)
        except urllib.error.HTTPError as error:
            sys.exit(f'ElevenLabs HTTP {error.code} for {k}; saved earlier files remain. No automatic retries.')
        except (urllib.error.URLError, TimeoutError, RuntimeError) as error:
            sys.exit(f'Audio generation stopped for {k}: {type(error).__name__}; no automatic retries.')
        if len(audio)<1000 or len(audio)>12*1024*1024:
            sys.exit(f'Invalid audio for {k}; stopped.')
        dest=DIR/'es'/f'{k}.mp3'
        with tempfile.NamedTemporaryFile(dir=dest.parent,delete=False) as f:
            f.write(audio); tmp=Path(f.name)
        tmp.replace(dest)
        manifest['clips'][k]=f'es/{k}.mp3'
        temp=path.with_suffix('.tmp')
        temp.write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
        temp.replace(path)
        print(f'Saved {k}.mp3 ({len(audio)} bytes)')
if __name__=='__main__': main()
