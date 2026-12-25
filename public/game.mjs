import {play,speak,muteAudio,combatAudio} from './sound.mjs'
import {draw,readyArt} from './view.mjs'
import {stops,groups,encounter,keys,moves,skillName,alive,select,dist,bearing,wrap,mob,tips,levels,bosses,forms,pets,puzzles,answer,skills,cost,can,battle,tick} from './rules.mjs'
const $=q=>document.querySelector(q),main=$('main'),bg=$('#scene'),dlg=$('dialog'),art=i=>i===46&&s?.run?.l===5?'art/grave.png':'art/'+i+'.jpg'
const places=[1,46,17,48,18,46],bossArt=[19,20,21,5,22,20],formArt=[37,8,9,10]
let s,ac,mute=false,timeout,busy=false,playing=false,paused=false,b,log,aim=128,held={},once=0,mode=0,frame
function tone(f=550){play(f===133?'warning':f===640||f===520||f===500?'win':'ui',f>=300&&f<500?f/400:1)}
function notify(x){$('#toast').textContent=x;clearTimeout(timeout);timeout=setTimeout(()=>$('#toast').textContent='',2300)}
async function send(op,i=0,a){
 if(busy)return false
 busy=true
 try{
 let res=await fetch('/api',op?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op,i,a,rev:s.rev})}:{})
 let data=await res.json()
 if(!res.ok)throw Error(data.error)
 s=data;return true
 }catch(e){notify(e.message);return false}finally{busy=false}
}
function btn(name,action,cls='',disabled=false){return '<button class="'+cls+'" data-do="'+action+'" '+(disabled?'disabled':'')+'>'+name+'</button>'}
function show(img,html,shade=''){
 main.style.cursor="";playing=false;cancelAnimationFrame(frame);main.className='';bg.style.cssText='background-image:url('+art(img)+')';$('#shade').style.background=shade;main.innerHTML=html;main.scrollTop=0
}
function popup(html){dlg.innerHTML=html;if(!dlg.open)dlg.showModal()}
function guide(){popup('<h3>横版侧视 · 共鸣者手册</h3><p>A / D 左右移动，Shift 疾跑，鼠标瞄准，L 召唤或收回灵兽。Tab 锁敌，Y 切换，M 地图，J 互动，P 暂停整备。</p><p>左键连斩，按住右键蓄力后松开，Q 格挡弹反，W 或 ↑ 跳跃，空格翻滚，E 变身，B 兽技，F 灵兽，R 处决，V 满能量大招。其余招式在方舟学习。</p><p>靠近青色符碑解谜可削弱首领。红色裂隙门通向首领，金色宝匣恢复状态。六枚符文开启共生契约。</p>'+btn('知道了','close','primary'))}
$('#sound').onclick=e=>{mute=!mute;muteAudio(mute);e.target.textContent=mute?'×':'♫';tone()}
$('#help').onclick=guide
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
$('#dust').innerHTML=Array.from({length:55},()=>'<i style="left:'+Math.random()*100+'%;top:'+Math.random()*130+'%;animation-delay:-'+Math.random()*9+'s"></i>').join('')
const row=x=>'<div class=row>'+x+'</div>',title=(en,cn)=>'<small>'+en+'</small><h2>'+cn+'</h2>'
function home(){
 show(0,'<div class=brand><strong>◈</strong>　艾瑞德　/　AERID</div><section class=home><h1>兽灵回响<b>裂隙余生</b></h1><div class=eng>BEAST ECHO</div>'+btn('◆　'+(s.run||s.clear.length?'继续旅程':'开始旅程')+'<span>›</span>','go','primary')+btn('◇　群岛航图','map')+btn('◇　方舟残骸','hub')+'</section><div class=foot><span>第三人称　·　圣历 1024　·　浮空群岛</span><span>◆　自动存档　 /　 '+s.clear.length+' OF 6</span></div>')
}
function map(){
 show(2,'<section>'+title('AERID　 /　 '+s.runes.length+' 枚符文','群岛航图')+'<div class=route>'+levels.map((n,i)=>btn('<small>'+(s.runes.includes(i)?'◆ 符文':s.clear.includes(i)?'已通过':bosses[i])+'</small>'+['序章','一章','二章','三章','终章','隐藏'][i]+'　'+n,'start '+i,i===s.clear.filter(k=>k<5).length?'active':'',i&&!s.clear.includes(i===5?1:i-1))).join('')+'</div>'+row(btn('主界面','home')+btn('方舟残骸','hub')+(s.clear.includes(4)?btn('选择结局','endings','primary'):''))+'</section>')
}
const lines=['灰鸦|澪，别往下看。把手给我！这座桥认得你的眼睛。试着转动那些残缺的纹路，听听石头里有什么。','墨麒|左边的脚步比右边慢了半拍。有人在学我们走路。借那只镜蝶的光，照一照雾里的钟。','灰鸦|名单上的人，都是我亲手送进封印的。你可以恨我。可矿井底下还有活人，先把他们带出去。','澪|我在湖里看见了你的过去，灰鸦。今天我们一起渡湖。这一次，不会再有人被留在岸边。','无面者 · 折|你以为裂隙是伤口？它是牢门。你是钥匙，而你心里的墨麒，就是囚徒遗失的那一缕魂。','幽|钟楼下有六道刻痕。让我的光追上隼的雷，最后一名守钟人就会听见你。']
let vals,kind,goal
function puzzle(){
 let {l,n}=s.run;kind=puzzles[l][n];goal=answer(l,kind);vals=[[1,2,3,1],[],[0,1,0],[1,2,1],[]][kind];drawPuzzle()
}
function drawPuzzle(){
 let p=kind,l=s.run.l,notes=['旋转四块符文，让四支箭头指向中心。','按碑文顺序调用出战灵兽。缺少伙伴可回方舟调整。', ([1,3].includes(l)?'棱临时助阵。':'需棱出战。')+'旋转镜面，让光线从左依次折向上、左、下。','铠或墨麒可压住石板。点击切换重量，使每台秤与刻度相同。','按钟谱依次敲响三口钟，错音会重置。']
 let names=p===1?pets:['宫','商','羽'],seq=p===1||p===4,buttons=seq?(p===1?s.team:[0,1,2]):vals.map((_,i)=>i)
 if(kind===1)notes[1]+='　需要 '+[...new Set(goal)].map(k=>pets[k]).join('、')+'。'
 let body=buttons.map(i=>btn(seq?names[i]:p===3?vals[i]+' / '+goal[i]:p===2?(vals[i]?'╱':'╲'):'<span style="transform:rotate('+90*vals[i]+'deg)">'+['↘','↙','↗','↖'][i]+'</span>','tile '+i,seq?'':p===3?'':'rune'+(vals[i]===goal[i]?' active':''))).join('')
 show(places[l],'<section class="panel mid">'+title('ECHO VISION　 /　 '+levels[l],['符文桥拼合','元素点亮','镜像反射','体重压板','时序钟'][p])+'<p>'+notes[p]+'</p>'+(seq?'<h3>'+goal.map((k,i)=>'<span style="color:'+(i<vals.length?'#80fadd':'#f6cf87')+'">'+names[k]+'</span>').join(' · ')+'</h3>':'')+'<div class="'+(p===0?'tile':'row')+'">'+body+'</div>'+row(btn('返回','explore')+btn('重置','puzzle')+(s.skills.includes(19)?btn('解谜之眼','hint'):'')+btn('提交符文','submit','primary',JSON.stringify(vals)!==JSON.stringify(goal)))+'</section>','#00111a88')
}
const effects=['三连爆炸','连击加速','重击强化','格挡后强击','周期风暴','强化处决','周期追刃','觉醒无敌','裂魂回智','降低理耗','延迟敌袭','低智增伤','高兽化增伤','兽化增幅','协战加速','集结增伤','同元素增伤','攻击点燃','抵挡致命伤','揭示谜底','幻影齐射','攻击灼烧','受击点燃','灼烧回复','周期冻结','格挡反伤','霜形减伤','兽形吸血','延长闪避','持续侵蚀']
function hub(tab=0){
 let body=''
 if(tab<2)body=(tab?forms:pets).map((name,i)=>{
 let v=(tab?s.lv:s.star)[i],active=tab?s.form===i:s.team.includes(i)
 return '<div class=card><img src="'+art(tab?formArt[i]:11+i)+'"><h3>'+name+'　<small>'+(v?'Lv. '+v:'未解锁')+'</small></h3><p>'+(tab?['均衡 · 冷却缩短','控场 · 延缓敌袭','爆发 · 点燃','终形 · 高伤高耗']:['炎 · 持续灼烧','霜 · 冻结','蚀 · 致盲','岩 · 守护','风 · 引雷','镜 · 破甲'])[i]+'</p>'+row(btn(active?'已选':tab?'主形':'出战',(tab?'form ':'team ')+i,active?'active':'',!v||active)+btn(v>=5?'满级':'升级 '+(tab?v+' 晶':v*10+' 片'),(tab?'lv ':'star ')+i,'',!v||v>=5))+'</div>'
 }).join('')
 else body=['共鸣之刃','兽化之心','灵契之环','元素专精'].map((n,j)=>'<div class=card><h3>'+n+'</h3>'+skills.map((x,i)=>Math.min(3,Math.floor(i/7))!==j?'':'<p>'+btn((s.skills.includes(i)?'◆ ':cost(i)+' 点 ')+x,'learn '+i,s.skills.includes(i)?'active':'',!can(s,i))+'<br>'+(moves[i]?keys[i]+' · '+moves[i][2]+' 秒 · '+moves[i][1]+({st:'耐力',san:'理智',fury:'兽化度'})[moves[i][0]]+'<br>'+moves[i][3]:effects[i])+'</p>').join('')+'</div>').join('')
 show(49,'<section class="wide panel">'+title('碎片 '+s.gold+'　 /　 结晶 '+s.gem+'　 /　 天赋点 '+s.sp,'方舟残骸')+row(['灵兽编队','兽形进化','回响天赋'].map((n,i)=>btn(n,'hub '+i,i===tab?'active':'')).join('')+btn('返回','back','primary'))+'<p>'+(tab===0?'新伙伴替换最先出战的一位。当前阵容　'+s.team.map(i=>pets[i]).join(' · '):tab===1?'选定主兽形后在战斗中按 E 觉醒。':'每隔一项为同一路线，终极需两条路线。元素每三项一组，限选一组。 '+btn('洗点 · '+20*2**s.reset+' 碎片','reset','compact'))+'</p><div class=grid>'+body+'</div></section>')
}

let field,ui,canvas,cast=-1,chargeTap=false
function explore(){
 let {l,n,stage=0}=s.run
 if(!field||field.l!==l){
 field=battle(s,true);field.z=stage?stops[stage-1]+4:0
 field.called=!!s.run.called
 field.chests=[35,95,132].map(z=>({x:0,z,kind:'loot',name:'回响宝匣'}))
 field.msg=stage?'已返回存档点':'D 向前 · L 召唤灵兽 · E 变身';field.until=175
 }
 field.stage=stage
 field.nodes=[{x:0,z:144,kind:'boss',name:bosses[l]},...field.chests]
 if(n<puzzles[l].length)field.nodes.push({x:0,z:[7,58,122][n],kind:'altar',name:'回响之瞳 '+(n+1)})
 enter(field)
}
function beginWave(){
 let w=encounter(s)
 w.msg=groups[w.stage]+'  ·  击败全部敌人';w.until=96
 log=[];enter(w)
}
async function clearWave(){
 let wave=b
 if(!await send('wave',wave.stage,log)){
 show(places[wave.l],'<section>'+title('SAVE','遭遇战未保存')+btn('重新提交','saveWave')+'</section>');return
 }
 field.jumpAt=-100;field.height=0;field.act='idle';field.start=-100;field.fx=[];field.slide=null;field.dodge=0;field.swing=null;field.guard=0;field.cinema=0;field.charge=0
 field.called=wave.called;field.mode=wave.mode;field.z=stops[wave.stage]+4
 field.hp=wave.hp;field.energy=wave.energy;field.san=wave.san
 field.beast=wave.beast&&!wave.rage;field.fury=wave.fury
 field.msg=groups[wave.stage]+' 已清除 · 碎片 +'+(wave.stage===3?8:3);field.until=field.t+115
 tone(640,.45,1120);explore()
}
function intro(){
 let l=s.run.l,[name,line]=lines[l].split('|')
 show(places[l],'<section>'+title('BEAST ECHO　 /　 0'+l,levels[l])+'<div class=panel>'+row('<img class=actor src="'+art([4,37,4,3,5,13][l])+'"><h3>'+name+'</h3>')+'<p>'+line+'</p><p>A / D 移动，L 召唤或收回灵兽，鼠标瞄准，Tab 锁敌。靠近青色符碑按 J 解谜，沿途消灭噬群和精英，向右走到尽头挑战首领。</p>'+row(btn('进入探索','explore','primary')+btn('航图','map'))+'</div></section>')
}
function fight(){
 log=[];enter(battle(s))
}
function enter(world){
 let walking=held.d||held.arrowright
 b=world;held={};once=0;cast=-1;mode=b.mode;paused=false
 if(b.wave||!b.field){once=(field?.called?1:0)|(field?.beast?16:0);mode=field?.mode||0}
 else if(walking)held.d=true
 ui={yaw:b.aim,pitch:0,big:false,lock:null,near:null}
 show(places[b.l],'<canvas id=world></canvas>','linear-gradient(#00152855,transparent 35%,#04131c)')
 main.className='fight';playing=true;canvas=$('#world');resize()
 main.style.cursor='crosshair'
 const target=canvas
 readyArt().then(()=>{if(target===canvas&&playing&&!paused)resume()}).catch(err=>notify(err.message))
}
function resize(){
 if(!playing||!canvas)return
 let scale=Math.min(1.4,devicePixelRatio,1680/innerWidth)
 canvas.width=Math.round(innerWidth*scale);canvas.height=Math.round(innerHeight*scale)
}
window.onresize=resize
function release(){if(document.pointerLockElement)document.exitPointerLock();held={};once=0;cast=-1}
function pause(wheel=false){
 if(!playing||paused)return
 paused=true;release();cancelAnimationFrame(frame)
 if(wheel===true){
 popup('<h3>灵兽指令　·　'+s.team.map(i=>pets[i]).join(' / ')+'</h3>'+row(['进攻','守护','解谜','跟随'].map((x,i)=>btn((i+1)+' '+x,'order '+i,mode===i?'active':'')).join(''))+'<p>进攻施展元素技，守护恢复生命，解谜标记路线并削甲，跟随停止攻击。</p>'+btn('返回','resume'))
 return
 }
 popup(title('BEAST ECHO',b.field?levels[b.l]:bosses[b.l])+'<p>A / D 移动，L 召唤或收回灵兽，Shift 疾跑，鼠标瞄准，Tab 锁定或解锁，Y 切换目标。J 互动，M 地图，F 指令。</p><p>左键三连，右键蓄力后松开，W 或 ↑ 跳跃，空格翻滚，Q 格挡，命中前 0.15 秒可弹反。E 兽化，B 兽技，R 处决，V 满能量七连斩。</p><p>'+Object.keys(keys).map(Number).filter(i=>s.skills.includes(i)).map(i=>keys[i]+' '+skills[i]).join('　')+'</p>'+row(btn('继续','resume','primary')+(b.field&&!b.wave?btn('方舟整备','camp')+btn('航图','atlas'):btn('退出战斗','leave'))))
}
// Render the aftermath on a separate clock. Never send extra combat inputs.
function aftermath(wonWave){
 playing=false;release()
 const end=b.t,scene={...b,speed:0,cinema:0,until:0}
 if(!b.field&&b.enemy<=0){
  scene.mobs=b.mobs.map(o=>o.hp>0?{...o,hp:0,deadAt:end,wind:null}:o)
 }
 const start=performance.now()
 function render(now){
  const delta=Math.min(55,Math.floor((now-start)*.06))
  scene.t=end+delta
  scene.fx=b.fx.filter(e=>scene.t-e.t<e.life)
  if(b.hp<=0){scene.fell=end;scene.petDown=end+90}
  draw(canvas,s,scene,ui)
  if(delta<55){frame=requestAnimationFrame(render);return}
  if(wonWave)clearWave()
  else if(b.field){field=null;show(places[b.l],'<section>'+title('ECHO LOST','重返遗迹')+btn('从存档点继续','explore','primary')+'</section>')}
  else finish()
 }
 render(start)
}
function resume(){
 paused=false;let prev=performance.now(),acc=0,freeze=0
 function loop(now){
 if(!playing||paused)return
 acc+=Math.min(100,Math.max(0,now-prev));prev=now
 if(now<freeze)acc=0
 while(acc>=1000/60){
 if(ui.lock?.hp<=0)ui.lock=null
 if(ui.lock)ui.yaw=bearing(b,ui.lock)
 else if(!held.light&&!held.heavy&&!once){
 if(held.d||held.arrowright)ui.yaw=0
 if(held.a||held.arrowleft)ui.yaw=Math.PI
 }
  let mask=once|((Math.round(ui.yaw*128/Math.PI)&255)<<8)|(mode<<16)|((cast+1)<<18)|(held.d||held.arrowright?4:0)|(held.a||held.arrowleft?8:0)|(held.light?32:0)|(held.heavy?64:0)|(held.shift?67108864:0)
 once=0;cast=-1;if(!b.field||b.wave)log.push(mask);const old=b.beast;tick(s,b,mask);combatAudio(b,old);acc-=1000/60
 if(b.hit===b.t+7){freeze=now+(b.dodge>b.t?0:b.act==="重斩"?48:22);acc=0}
 
 
 if(b.san<30&&b.t%90===0&&!s.skills.includes(11))tone(133,.9,54)
 if(b.field&&!b.wave){
 ui.near=b.nodes.find(q=>dist(q,b)<2.6)
 if(!b.height&&b.stage<4&&b.z>=stops[b.stage]){beginWave();return}
 if(!b.height&&b.stage===4&&b.z>=143){fight();return}
 }
 if(b.wave&&b.hp>0&&!alive(b).length)return aftermath(true)
 if(b.hp<=0||b.enemy<=0)return aftermath(false)
 }
 bg.style.transform='none'
 draw(canvas,s,b,ui);frame=requestAnimationFrame(loop)
 }
 loop(prev)
}
function interact(){
 if(!b.field||b.wave)return
 let q=ui.near
 if(!q){notify('靠近符碑、宝匣或裂隙门后按 J');return}
 if(q.kind==='boss'&&b.stage!==4)return
 if(q.kind==='loot'){
 b.hp=100;b.san=100;b.energy=100;b.chests=b.chests.filter(x=>x!==q);b.nodes=b.nodes.filter(x=>x!==q);ui.near=null
 tone(500,.4,900);notify('已恢复生命、理智与大招能量');return
 }
 release()
 if(q.kind==='altar')puzzle()
 else{
 let l=b.l
 show(bossArt[l],'<section class=panel>'+title('BOSS　/　'+(s.run.n===puzzles[l].length?'已削弱':'护甲完整'),bosses[l])+'<p>'+tips[l]+'</p>'+row(btn('开始战斗','fight','primary')+btn('继续探索','explore'))+'</section>')
 }
}
main.oncontextmenu=e=>e.preventDefault()
function aimAt(e){
 if(!playing||paused||ui.lock)return
 let x=e.clientX*canvas.width/innerWidth,y=e.clientY*canvas.height/innerHeight
 let q=alive(b).filter(o=>o.px!=null).sort((a,b)=>Math.hypot(a.px-x,a.py-y)-Math.hypot(b.px-x,b.py-y))[0]
 ui.yaw=q&&Math.hypot(q.px-x,q.py-y)<canvas.height*.23?bearing(b,q):x<b.px?Math.PI:0
}
main.onpointermove=aimAt
main.onpointerdown=e=>{
 if(!playing||paused||e.target!==canvas)return
 aimAt(e)
 if(e.button===2){held.heavy=true;once|=64}else{held.light=true;once|=32}
}
window.onpointerup=e=>{held[e.button===2?'heavy':'light']=false}
window.onblur=()=>pause()
window.onkeydown=e=>{
 let k=e.key.toLowerCase()
 if(!playing)return
 if(paused){if(dlg.querySelector('[data-do="order 0"]')&&/^[1-4]$/.test(k))act('order',+k-1);return}
 if(['tab',' ','escape','arrowup'].includes(k))e.preventDefault()
 if(e.repeat)return
 if(k==='escape'||k==='p'){pause();return}
 held[k]=true
 if(k==='j')return interact()
 if(k==='m')ui.big=!ui.big
 if(k==='l'){once|=1;return}
 if(k==='f'){if(!b.called){once|=1;return}return pause(true)}
 if(k==='tab'){
 ui.lock=ui.lock?null:select(b,32,Math.PI)
 notify(ui.lock?'已锁定 · 再按 Tab 解除':'自由视角')
 }
 if(k==='y'&&ui.lock){let list=alive(b);ui.lock=list[(list.indexOf(ui.lock)+1)%list.length]}
 once|=({w:2,arrowup:2,q:128,e:16,r:33554432,' ':16777216})[k]||0
 let id=Object.keys(keys).find(i=>keys[i]===k.toUpperCase()&&(s.skills.includes(+i)||+i>=30))
 if(id)cast=+id
}
window.onkeyup=e=>held[e.key.toLowerCase()]=false
dlg.oncancel=e=>{if(paused){e.preventDefault();dlg.close();resume()}}

async function finish(){
 let l=b.l,first=!s.clear.includes(l)
 if(b.hp<=0){show(places[l],'<section>'+title('ECHO LOST','回响中断')+'<p>灵兽守护可以回血。红色预警出现后，等倒计时接近零再格挡。</p>'+row(btn('再次挑战','fight','primary')+btn('返回','explore'))+'</section>');return}
 if(!await send('win',l,log)){show(places[l],'<section>'+title('SAVE','未能结算')+btn('重新提交','retry')+'</section>');return}
 tone(520,.6,1040);speak('vwin')
 show(places[l],'<section class=panel>'+title('VICTORY　 /　 '+(log.length/60).toFixed(1)+' s','兽灵吸收')+'<h3>'+bosses[l]+'　'+(b.solved?'◆ 符文共鸣':'◇ 未收集符文')+'</h3><p>回响碎片 +'+(first?35:12)+'　兽灵结晶 +'+(first?2:1)+(first?'　天赋点 +6<br>'+['风灵隼加入队伍','获得霜灵形与雪见','炎魇形觉醒','获得蚀王形与棱','裂隙等待你的决定','寂钟重新响起'][l]:'')+'</p>'+row(btn(l===4?'作出抉择':l===5?'返回航图':'下一关 · '+levels[l+1],l===4?'endings':l===5?'map':'start '+(l+1),'primary')+(l<5?btn('航图','map'):'')+btn('方舟残骸','hub'))+'</section>')
}
let ends=['重铸封印','共生契约','以身饲兽']
function endings(){show(18,'<section>'+title('THE LAST ECHO','钥匙与牢笼')+'<p>墨麒把爪子搭在你掌心。门后，那双眼睛也在等你的回答。</p><div class=route>'+ends.map((x,i)=>btn((s.ends.includes(i)?'◆ ':'◇ ')+x+(i===1?'　'+s.runes.length+'/6 符文':''),'end '+i,'',i===1&&s.runes.length<6)).join('')+'</div>'+btn('返回航图','map')+'</section>')}
async function act(key,i=0){
 switch(key){
 case 'saveWave':return clearWave()
 case 'go':return s.run?explore():s.clear.length?map():act('start',0)
 case 'back':return s.run?explore():home()
 case 'tile':
 if(kind===1||kind===4){tone(300+i*95);if(goal[vals.length]===i)vals.push(i);else{vals=[];notify('顺序有误，请重试')}}
 else vals[i]=kind===3?vals[i]%3+1:(vals[i]+1)%(kind===2?2:4)
 return drawPuzzle()
 case 'hint':if(field.vision>field.t)notify('目标顺序　'+goal.map(k=>kind===1?pets[k]:kind===4?['宫','商','羽'][k]:kind===2?(k?'╱':'╲'):kind===0?'向心':k).join(' · '));else notify('探索时先按 H 激活解谜之眼');return
 case 'submit':
 if(kind===2&&![1,3].includes(s.run.l)&&!s.team.includes(5))return notify('请先将棱编入队伍')
 if(kind===1&&!goal.every(k=>s.team.includes(k)))return notify('请调整出战灵兽')
 if(kind===3&&s.form!==0&&!s.team.includes(3))return notify('需要铠或墨麒')
 if(await send('solve',0,vals))explore();return
 case 'start':if(await send(key,i)){field=null;intro()}return
 case 'camp':dlg.close();paused=false;return hub()
 case 'atlas':dlg.close();paused=false;return map()
 case 'order':mode=i;dlg.close();return resume()
 case 'close':return dlg.close()
 case 'leave':dlg.close();paused=false;if(b.wave)field=null;return explore()
 case 'resume':dlg.close();return resume()
 case 'key':once|=i;return
 case 'end':if(await send(key,i))show([1,0,10][i],'<section>'+title('END　0'+(i+1),ends[i])+'<p>'+['第七座岛停止坠落。灰鸦在碑上刻下澪的名字。风穿过空荡的石桥，再没有兽爪的回声。','「这一次，换你来听我的心跳。」两种脉搏在同一副胸膛里响起。群岛迎来了第一位共鸣之王。','澪吞下最后一缕蚀素，黑日升起。新王俯望群岛，已经记不起自己为何要救它。'][i]+'</p>'+btn('重返群岛','map','primary')+'</section>');return
 }
 let fn={map,home,explore,puzzle,hub,fight,pause,retry:finish,endings}[key]
 if(fn)return fn(i)
 let y=main.scrollTop
 if(await send(key,i)){hub(['learn','reset'].includes(key)?2:['lv','form'].includes(key)?1:0);main.scrollTop=y}
}
document.addEventListener('click',e=>{
 let el=e.target.closest('[data-do]');if(!el||busy)return
 el.blur();tone();let [key,num]=el.dataset.do.split(' ');act(key,Number(num||0))
})
if(await send())home();else main.innerHTML='<h3>无法连接存档服务，请启动 start.cmd 后刷新。</h3>'



