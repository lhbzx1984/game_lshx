import {burst} from './effects.mjs'
let ac,out,noise,muted=false
const bank={},last={},local={}
const samples='jump land roll slash rising heavy hit cut guard hurt slam ultimate morph pet'.split(' ')
const raw=samples.map(k=>fetch('/samples/'+k+'.wav').then(r=>r.arrayBuffer()).catch(()=>null))
// Analyse short windows once at decode time. Keep voices intact.
const caps={slash:.44,cut:.42,rising:.45,heavy:.54,guard:.6,hit:.5,jump:.38,land:.4,ui:.18,roll:.4,pet:.48,hurt:.4,slam:.84,warning:.72,summon:1.22,win:1.85}
function prepare(name,buffer){
 const data=buffer.getChannelData(0),hop=Math.floor(buffer.sampleRate*.005),levels=[]
 for(let j=0;j<data.length;j+=hop){
  let sum=0
  for(let n=j;n<Math.min(j+hop,data.length);n++)sum+=data[n]*data[n]
  levels.push(Math.sqrt(sum/hop))
 }
 const peak=Math.max(...levels)
 if(!(peak>.0005))return
 const voice=name.startsWith('v')
 let begin=levels.findIndex(v=>v>peak*(voice?.025:.09))
 if(name==='hit'&&buffer.duration>1)begin=Math.max(begin,levels.indexOf(peak)-8)
 const offset=Math.max(0,begin*hop-(voice?.055:.012)*buffer.sampleRate)|0
 const length=Math.min(buffer.length-offset,Math.floor((caps[name]||buffer.duration)*buffer.sampleRate))
 const clip=ac.createBuffer(buffer.numberOfChannels,length,buffer.sampleRate)
 const gain=Math.min(4, (voice?.22:name==='ui'?.055:.185)/peak)
 for(let ch=0;ch<clip.numberOfChannels;ch++){
  const src=buffer.getChannelData(ch),dest=clip.getChannelData(ch)
  for(let i=0;i<length;i++)dest[i]=src[i+offset]*gain*Math.min(1,i/48,(length-i)/(buffer.sampleRate*.046))
 }
 bank[name]=clip
}
function init(){
 ac=new AudioContext()
 out=ac.createGain();out.gain.value=muted?0:.64
 out.connect(ac.createDynamicsCompressor()).connect(ac.destination)
 noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate)
 const white=noise.getChannelData(0)
 for(let i=0;i<white.length;i++)white[i]=Math.random()*2-1
 raw.forEach(async(data,i)=>{try{local[samples[i]]=await ac.decodeAudioData(await data)}catch{}})
 fetch('/sounds').then(r=>r.json()).then(names=>Promise.allSettled(names.map(async name=>{
  const r=await fetch('/audio/'+name)
  prepare(name.split('.')[0],await ac.decodeAudioData(await r.arrayBuffer()))
 }))).catch(()=>{})
}
export function muteAudio(m){muted=m;if(out)out.gain.value=m?0:.64}
export function play(key,pitch=1){
 if(!ac)init()
 if(ac.state==='suspended')ac.resume()
 let t=ac.currentTime
 if(muted||t-(last[key]??-1)<.065)return
 last[key]=t
 const buffer=bank[key]||bank[({cut:"hit",rising:"slash",slam:"hit"})[key]]||local[key]
 if(buffer){
  const src=ac.createBufferSource();src.buffer=buffer;src.playbackRate.value=pitch
  src.connect(out);src.start();return
 }
 function layer(freq,end,d,v,delay=0,air=false){
  let a=t+delay,g=ac.createGain(),src=air?ac.createBufferSource():ac.createOscillator(),node=src
  if(air){src.buffer=noise;node=ac.createBiquadFilter();node.type='bandpass';src.connect(node)}
  node.frequency.setValueAtTime(freq*pitch,a);node.frequency.exponentialRampToValueAtTime(end*pitch,a+d)
  g.gain.setValueAtTime(0,a);g.gain.linearRampToValueAtTime(v,a+(air?d*.16:.004));g.gain.exponentialRampToValueAtTime(.0001,a+d)
  node.connect(g).connect(out);src.start(a);src.stop(a+d)
 }
 const wind=(...args)=>layer(...args,true)
 if(['slash','roll','pet'].includes(key)){
  wind(key==='roll'?900:4800,210,.34,.58,0);wind(310,1700,.18,.28,.015)
  if(key==='pet')layer(950,190,.26,.13)
 }else if(['hit','guard','hurt','warning'].includes(key)){
  layer(145,38,.24,.45)
  if(key==='warning'){layer(105,44,.3,.35,.23);return}
  wind(3100,250,.21,.68,0)
  if(key!=='hurt')for(const f of [1160,1817,2781])layer(f,f*.94,key==='guard'?.65:.19,.075)
 }else if(['morph','ultimate'].includes(key)){
  wind(1400,80,1.35,.83,0);layer(182,29,1,.48)
  for(let i=0;i<(key==='ultimate'?7:2);i++)wind(4400,300,.28,.55,.08+i*.17)
 }else [660,990,1320,1980].slice(0,key==='ui'?2:4).forEach((f,i)=>layer(f,f,key==='ui'?.13:.74,.105,i*(key==='ui'?.018:.09)))
}
let voice
export function speak(name){
 if(!bank[name]||muted||!ac)return
 if(voice){
  if(name==='vcall'||name==='vmorph'&&voice.name==='vult')return
  voice.src.stop()
 }
 const src=ac.createBufferSource(),gain=ac.createGain()
 src.buffer=bank[name];gain.gain.value=1.16
 src.connect(gain).connect(out)
 voice={src,name}
 src.onended=()=>{if(voice?.src===src)voice=null}
 src.start()
}
export function combatAudio(b,old){
 const t=b.t
 function act(key){play(key);burst(b,key)}
 if(t===b.jumpAt+3)play('jump')
 if(t===b.jumpAt+42)play('land')
 if(b.called&&b.callAt===t){act('summon');if(t>1||b.field&&!b.wave)speak('vcall')}
 if(!!b.beast!==!!old){act('morph');if(b.beast&&(t>1||b.field&&!b.wave))speak('vmorph')}
 if(b.start===t){
  if(b.cinema===t+90){act('ultimate');speak('vult')}
  else if(b.act==='翻滚')play('roll')
  else if(b.act==='架势')act('guard')
  else if(!['斜斩','回身斩','破空斩','重斩'].includes(b.act)){burst(b,'slash');play('slash')}
 }
 if(b.swing&&t===b.swing.from-(b.swing.kind>=3?10:6)&&b.act!=='翻滚'){
  burst(b,'slash')
  play(['','slash','rising','heavy','heavy'][b.swing.kind],b.swing.kind===4?.85:.97+Math.random()*.06)
 }
 for(const o of b.mobs)if(o.strike===t){
  if(o.elite||o.wave>t||o.type===0||o.type===2){burst(b,'slam',o);play('slam',.93)}
  else play('slash',.68)
 }
 if(b.hurt===t+15)play('hurt')
 if(b.hit===t+7)play(b.kind===2?'cut':'hit',.92+Math.random()*.14)
 for(const e of b.fx)if(e.t===t){
  if(e.type==='number')burst(b,'hit',e)
  if(e.type==='pet')play('pet')
 }
}

