import {prompts as fx} from './cues.mjs'
import {mkdir,access,writeFile,rename} from 'node:fs/promises'
const dir=new URL('./public/audio/',import.meta.url)
const app=process.env.SEED_APP_ID?.trim(),key=process.env.SEED_TOKEN?.trim()
const voices=process.argv[2]==='voices'
const prompts=voices?{vcall:'灵兽，随我出战！',vmorph:'兽灵，觉醒！',vult:'天穹断响！',vwin:'裂隙已封。我们走。'}:fx
const pick=voices?null:process.argv[2]
async function generate(name){
 const file=new URL(name+'.mp3',dir)
 if(await access(new URL(name+'.wav',dir)).then(()=>true,()=>false))return
 if(await access(file).then(()=>true,()=>false))return
 const response=await fetch('https://openspeech.bytedance.com/api/v3/tts/create',{
  method:'POST',redirect:'error',signal:AbortSignal.timeout(300000),
  headers:{'Content-Type':'application/json','X-Api-App-Id':app,Authorization:'Bearer '+key},
  body:JSON.stringify({model:'seed-audio-1.0',text_prompt:voices?'游戏角色澪，二十二岁年轻女剑士，清亮微低的女中音，普通话清晰，冷静坚毅。纯人声干声，没有音乐音效。开头立即'+(name==='vwin'?'放松地轻声':'有力量地短促喊')+'说：“'+prompts[name]+'” 只说这一句。':'专业游戏拟音，单个独立音效。'+prompts[name]+'。立即起音，只响一次，近距离录制，干净自然收尾，全程无对白无人声无背景音乐，无环境底噪。',audio_config:{format:'mp3',sample_rate:48000,pitch_rate:0,speech_rate:0,loudness_rate:0},watermark:{}})
 })
 if(!response.ok)throw Error('HTTP '+response.status)
 const data=await response.json(),buf=Buffer.from(data.audio||'','base64')
 if(buf.length<128||!(buf.toString('ascii',0,3)==='ID3'||buf[0]===255&&(buf[1]&224)===224))throw Error('Invalid MP3')
 const tmp=new URL(name+'.part',dir)
 await writeFile(tmp,buf);await rename(tmp,file);console.log(name,buf.length,data.duration)
}
if(!key||!app||pick&&!Object.hasOwn(prompts,pick))throw Error('Check SEED_APP_ID, SEED_TOKEN and sound name')
await mkdir(dir,{recursive:true})
const todo=pick?[pick]:Object.keys(prompts)
async function worker(){
 while(todo.length){
  const name=todo.shift()
  try{await generate(name)}catch(e){console.error(name,e.cause?.code||e.message.replaceAll(key,'***'));process.exitCode=1;todo.length=0}
 }
}
await Promise.all([worker(),worker()])
