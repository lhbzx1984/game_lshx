import {mkdir,access,writeFile,rename} from 'node:fs/promises'
import {createInterface} from 'node:readline'
import {Readable} from 'node:stream'
const key=process.env.DOUBAO_API_KEY?.trim()
const voice=process.env.DOUBAO_VOICE_ID||'multi_female_tuanzi_v3_uranus_bigtts'
const lines={vcall:'灵兽，随我出战！',vmorph:'兽灵，觉醒！',vult:'天穹断响！',vwin:'裂隙已封。我们走。'}
const dir=new URL('./public/audio/',import.meta.url)
async function generate(){
 if(!key)throw Error('请配置 DOUBAO_API_KEY')
 await mkdir(dir,{recursive:true})
 if(process.argv[2]&&!Object.hasOwn(lines,process.argv[2]))throw Error('请选择 vcall vmorph vult vwin')
 for(const [name,text] of Object.entries(lines)){
  if(process.argv[2]&&name!==process.argv[2])continue
  const file=new URL(name+'.mp3',dir)
  if(await access(new URL(name+'.wav',dir)).then(()=>true,()=>false))continue
  if(await access(file).then(()=>true,()=>false))continue
  const response=await fetch('https://voice.cn-beijing.volces.com/api/v3/text-to-speech/'+encodeURIComponent(voice)+'/streaming',{
   method:'POST',redirect:'error',signal:AbortSignal.timeout(90000),
   headers:{'X-Api-Key':key,'Content-Type':'application/json'},
   body:JSON.stringify({text,model_id:'doubao-seed-tts-3.0',language_code:'zh-CN',output_format:{format:'mp3',sample_rate:24000}})
  })
  if(!response.ok)throw Error('HTTP '+response.status+([401,403].includes(response.status)?' 请检查语音密钥及 3.0 权限':''))
  const chunks=[]
  let closed=false
  for await(const line of createInterface({input:Readable.fromWeb(response.body),crlfDelay:Infinity})){
   if(!line.trim())continue
   const event=JSON.parse(line)
   if(event.event==='audio')chunks.push(Buffer.from(event.audio,'base64'))
   if(event.event==='error')throw Error('语音流返回错误')
   if(event.event==='final'){closed=event.reason==='TTS_STREAM_FINAL_REASON_CLOSED';break}
  }
  const data=Buffer.concat(chunks)
  if(!closed||data.length<128||!(data.toString('ascii',0,3)==='ID3'||data[0]===255&&(data[1]&224)===224))throw Error('音频不完整')
  const temp=new URL(name+'.part',dir)
  await writeFile(temp,data);await rename(temp,file);console.log(name,data.length)
 }
}
generate().catch(e=>{console.error(e instanceof SyntaxError?'Invalid JSONL':e.cause?.code||e.message.replaceAll(key||'***','***'));process.exitCode=1})
