import urllib.request as u,urllib.error as err,json,pathlib,os
for name,line in dict(vcall='灵兽，随我出战！',vmorph='兽灵，觉醒！',vult='天穹断响！',vwin='裂隙已封。我们走。').items():
 target=pathlib.Path('public/audio/'+name+'.wav')
 if target.exists() or target.with_suffix('.mp3').exists():continue
 text='游戏角色澪，二十二岁年轻女剑士，清亮微低的女中音，普通话清晰，冷静坚毅。纯人声干声，没有音乐音效。开头立即'+('放松地轻声' if name=='vwin' else '有力量地短促喊')+'说：“'+line+'” 只说这一句。'
 req=u.Request('https://ark.cn-beijing.volces.com/api/v3/contents/generations',json.dumps(dict(model='doubao-seed-audio-1-5-261128',content=[dict(type='text',text=text)],output_format='wav',audio_config=dict(sample_rate=44100,speech_rate=0,loudness_rate=0,pitch_rate=0),watermark=False)).encode(),{'Authorization':'Bearer '+os.environ['ARK_API_KEY'],'Content-Type':'application/json'})
 try:
  a=json.load(u.urlopen(req,timeout=300))
  url=a['content']['audios'][0]['url']
  assert url.startswith('https://')
  data=u.urlopen(url,timeout=120).read()
  assert data[:4]==b'RIFF'
  target.write_bytes(data)
  print(name,len(data),flush=True)
 except err.HTTPError as e:print(e.code,json.load(e).get('error',{}).get('code'));break
 except Exception as e:print(type(e).__name__);break
