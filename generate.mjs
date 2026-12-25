import {mkdir,writeFile,access,rename} from 'node:fs/promises'
import {prompts as fx} from './cues.mjs'
const dialogue={vcall:'灵兽，随我出战！',vmorph:'兽灵，觉醒！',vult:'天穹断响！',vwin:'裂隙已封。我们走。'}
const prompts=process.argv[2]==='voices'?dialogue:fx
const key=process.env.ARK_API_KEY?.trim()
const dir=new URL('./public/audio/',import.meta.url)
async function run(){
 if(!key)throw Error('请配置火山方舟 ARK_API_KEY')
 await mkdir(dir,{recursive:true})
 const target=prompts===dialogue?null:process.argv[2]
 if(target&&!Object.hasOwn(prompts,target))throw Error('音效名称无效')
 for(const [name,desc] of Object.entries(prompts)){
  if(target&&name!==target)continue
  const file=new URL(name+'.mp3',dir)
  if(await access(new URL(name+'.wav',dir)).then(()=>true,()=>false))continue
  if(await access(file).then(()=>true,()=>false))continue
  const response=await fetch('https://ark.cn-beijing.volces.com/api/v3/contents/generations',{
   method:'POST',redirect:'error',signal:AbortSignal.timeout(300000),
   headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},
   body:JSON.stringify({model:'doubao-seed-audio-1-5-261128',content:[{type:'text',text:prompts===dialogue?'游戏角色澪，二十二岁年轻女剑士，清亮微低的女中音，普通话清晰，冷静坚毅。纯人声干声，没有音乐音效。开头立即'+(name==='vwin'?'放松地轻声':'有力量地短促喊')+'说：“'+desc+'” 只说这一句。':'单个奇幻动作游戏音效，第一瞬间起音，无对白、无音乐、无环境噪声，干净自然收尾。'+desc}],output_format:'mp3',audio_config:{sample_rate:44100}})
  })
  const data=await response.json().catch(()=>null)
  if(data?.error?.code==="ModelNotOpen")throw Error("404 ModelNotOpen 请在火山方舟开通管理中启用 Seed Audio 1.5")
  if(!response.ok)throw Error(name+' HTTP '+response.status+' '+String(data?.error?.code||'').replace(/[^A-Za-z_.0-9]/g,'').slice(0,54))
  const url=data?.content?.audios?.[0]?.url
  if(!url||new URL(url).protocol!=='https:')throw Error(name+' 缺少音频下载地址')
  const download=await fetch(url,{signal:AbortSignal.timeout(90000)})
  if(!download.ok)throw Error(name+' 下载失败 HTTP '+download.status)
  const buf=Buffer.from(await download.arrayBuffer())
  if(buf.length<128||!(buf.toString('ascii',0,3)==='ID3'||buf[0]===255&&(buf[1]&224)===224))throw Error(name+' 未返回有效 MP3')
  const tmp=new URL(name+'.part',dir)
  await writeFile(tmp,buf);await rename(tmp,file);console.log(name,buf.length)
 }
}
run().catch(e=>{console.error(e.cause?.code||e.message.replaceAll(key||'***','***'));process.exitCode=1})
