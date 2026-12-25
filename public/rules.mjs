export const levels=['坠落之岛','雾蚀回廊','熔喉矿井','镜湖','裂隙之心','寂钟墓地'], bosses=['蚀化守卫','双生噬体','熔喉巨兽','湖心倒影','归墟之眼','守钟人'], forms=['墨麒','霜灵','炎魇','蚀王'],pets=['小焰','雪见','幽','铠','隼','棱']
export const puzzles=[[0],[2,4],[3,1],[0,2],[0,4,3],[4,1]]
export function answer(l,p){
 return [[0,0,0,0],l===5?[2,4,2,4]:[0,3,0,0],[1,0,1],[3,1,2],l===5?[2,0,1,2,1,0]:[0,2,1,0,l%3]][p]
}
export const skills=['回响斩','刃之韵律','破甲突刺','见切','回响风暴','处决专精','万刃回响','兽性觉醒','裂魂爪','兽化效率','兽吼震慑','临界掌控','背水狂化','兽王降临','灵契共鸣','集结号令','元素同调','元素灌注','守护契约','解谜之眼','万兽共鸣','焚天','炎甲','余烬回生','冰封领域','霜镜','寒霜护体','虚空汲取','裂隙步','蚀骨']
export function cost(i){return i>=21?2:1+Math.floor(i%7/2)}
export function can(s,i){
 if(!skills[i]||s.skills.includes(i)||s.sp<cost(i))return false
 if(i>=21)return !s.skills.some(k=>k>=21&&Math.floor(k/3)!=Math.floor(i/3))&&(!(i%3)||s.skills.includes(i-1))
 return i%7<2||s.skills.includes(i-2)&&(i%7!==6||s.skills.includes(i-1))
}
export function fresh(){return {rev:0,clear:[],runes:[],ends:[],sp:2,gold:25,gem:0,skills:[],reset:0,team:[0,3],star:[1,0,1,1,0,0],form:0,lv:[1,0,0,0],run:null}}
export function change(s,{op,i,a}){
 function ok(x){if(!x)throw Error('条件未满足，请刷新后重试')}
 ok(Number.isInteger(i))
 let r=s.run
 if(op==='start'){
 ok(levels[i]&&(!i||s.clear.includes(i===5?1:i-1)))
 s.run={l:i,n:0,stage:0}
 }else if(op==='solve'){
 ok(r&&r.n<puzzles[r.l].length)
 let p=puzzles[r.l][r.n]
 ok(JSON.stringify(a)===JSON.stringify(answer(r.l,p)))
 if(p===1)ok(a.every(k=>s.team.includes(k)))
 if(p===3)ok(s.team.includes(3)||s.form===0)
 if(p===2)ok([1,3].includes(r.l)||s.team.includes(5))
 r.n++
 }else if(op==='wave'){
 ok(r&&i===(r.stage||0)&&i<4&&Array.isArray(a)&&a.length<=10800)
 let w=encounter(s)
 for(let m of a){ok(Number.isInteger(m)&&m>=0&&m<134217728&&w.hp>0&&alive(w).length);tick(s,w,m)}
 ok(w.hp>0&&!alive(w).length)
 r.stage=i+1;r.called=w.called;s.gold+=i===3?8:3
 }else if(op==='win'){
 ok(r?.stage===4)
 ok(r&&i===r.l&&Array.isArray(a)&&a.length<=10800)
 let b=battle(s)
 for(let mask of a){ok(Number.isInteger(mask)&&mask>=0&&mask<134217728&&b.hp>0&&b.enemy>0);tick(s,b,mask)}
 ok(b.hp>0&&b.enemy<=0)
 let first=!s.clear.includes(i)
 if(first){s.clear.push(i);s.sp+=6;s.star[[4,1,0,5,2,2][i]] ||= 1;if(i>0&&i<4)s.lv[i] ||= 1}
 if(b.solved&&!s.runes.includes(i)){s.runes.push(i);s.sp++}
 s.gold+=first?35:12;s.gem+=first?2:1;s.run=null
 }else if(op==='team'){ok(s.star[i]&&!s.team.includes(i));s.team=[s.team[1],i]}
 else if(op==='form'){ok(s.lv[i]);s.form=i}
 else if(op==='star'){ok(s.star[i]&&s.star[i]<5&&s.gold>=10*s.star[i]);s.gold-=10*s.star[i]++}
 else if(op==='lv'){ok(s.lv[i]&&s.lv[i]<5&&s.gem>=s.lv[i]);s.gem-=s.lv[i]++}
 else if(op==='learn'){ok(can(s,i));s.skills.push(i);s.sp-=cost(i)}
 else if(op==='reset'){ok(s.skills.length&&s.gold>=20*2**s.reset);s.gold-=20*2**s.reset++;for(let k of s.skills)s.sp+=cost(k);s.skills=[]}
 else if(op==='end'){ok(s.clear.includes(4)&&[0,1,2].includes(i)&&(i!==1||s.runes.length===6));if(!s.ends.includes(i))s.ends.push(i)}
 else ok(false)
 s.rev++
}

// Real-time simulation shared by the client and replay validator. Units: metres, ticks.
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
export const bearing=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z)
export const wrap=x=>Math.atan2(Math.sin(x),Math.cos(x))
export const keys={2:'1',4:'2',6:'3',8:'Z',10:'X',12:'C',13:'4',15:'G',17:'T',19:'H',20:'5',21:'6',24:'6',27:'6',28:'7',30:'V',31:'B'}
export const moves={
 2:['st',15,6,'突进破甲 ×1.5，命中返还 5 耐力'],4:['st',25,10,'五段环斩，每次命中回 3 耐力'],6:['st',30,30,'另耗 10 理智，五刃追踪，可弹回'],
 8:['fury',10,4,'兽形三爪，命中回 3 理智'],10:['fury',8,12,'震退打断，额外降低 10 兽化度'],12:['san',15,25,'3 秒伤害 ×1.5，结束再扣 10 理智'],13:['fury',40,60,'10 秒技能免耗，随后失控 2 秒'],
 15:['st',0,20,'双灵兽同时释放技能'],17:['st',0,18,'首位灵兽附魔 8 秒'],19:['st',0,5,'探索时显现机关路径和符文提示'],20:['st',0,90,'六兽幻影齐射'],
 21:['st',20,15,'前方扇形灼烧 3 秒'],24:['st',20,18,'冻结附近目标 2 秒'],27:['fury',15,15,'范围吸取生命'],28:['san',8,10,'闪现并短暂无敌'],
 30:['energy',100,8,'共鸣爆发 · 七连斩'],31:['st',12,8,'兽形专属技']
}
export const basic=['裂空爪','霜牙禁域','炎魇扑杀','蚀王噬魂']
export const tips=['侧闪冲撞，横扫清除援军','先击碎中央镜晶，再追击双生体','击碎双肩熔甲，绕出喷火扇区','追击脚下有金环的真身','躲开裂隙阵，临界时按 R 封印','打掉钟灵，闪过音波']
export const skillName=(i,f)=>i===30?'天穹断响':i===31?basic[f]:skills[i]
export const unit=(a,r)=>({x:Math.sin(a)*r,z:Math.cos(a)*r})
export const cap=(v,m=100)=>Math.min(m,Math.max(0,v))
export const stops=[16,46,78,109,144]
export const groups=['先遣噬群','伏击兽群','裂隙巡卫','精英守将','关底首领']
export function encounter(s){
 let w=battle(s,true),i=s.run.stage||0,l=w.l
 w.wave=true;w.z=stops[i];w.low=w.z-7;w.size=w.z+12
 w.energy=50;w.stage=i
 w.mobs=[[6,6],[6,6,6],[6,11],[11,6]][i].map((k,j)=>{
 let elite=k===11
 let o=mob(0,w.z+5.8+j*2.2,k,elite?(i===3?290:175)+l*26:55+l*8,75+j*30)
 o.elite=elite;o.rank=j;o.name=elite?['裂岩统领','双面巡使','熔铁獠牙','镜渊执事','归墟祭司','哑钟卫士'][l]:'噬狼'
 return o
 })
 return w
}
export function move(w,o,a,d){
 o.x=0
 o.z=Math.min(w.size-.42,Math.max(w.low??-w.size+.42,o.z+Math.cos(a)*d))
}
export const mob=(x,z,type,hp,next=130)=>({x,z,type,hp,max:hp,next,freeze:0,burn:0,poison:[],hit:0,blind:0,face:Math.PI,rad:.55})
export function battle(s,field=false){
 const {l,n}=s.run,solved=n===puzzles[l].length
 let max=[600,810,1100,1250,1800,975][l],boss=mob(0,4,l,max)
 let b={l,field,called:false,callAt:-100,low:field?0:-12,size:field?146:13,rocks:[],solved,max,enemy:max,hp:100,st:100,san:100,t:0,x:0,z:field?0:-4,aim:0,face:0,next:145,cd:0,guard:0,dodge:-14,beast:false,fury:0,rage:0,swap:0,combo:0,armor:solved?0:5,qte:0,pet:90,mode:0,phase:1,hit:0,hurt:0,msg:'',until:0,crit:0,shield:0,revive:0,energy:field?100:55,cds:{},mobs:[boss],fx:[],shots:[],events:[],step:0,cast:0,burst:0,king:0,infuse:0,chain:0,act:'idle',start:-100,speed:0,petDown:0,cycle:0}
 if(field){b.mobs=[];return b}
 if(l===1)b.mobs.push(mob(0,.5,7,solved?60:130),mob(0,7,8,999))
 if(l===2)for(let i of [-1,1])b.mobs.push(mob(0,4+i*2,9,solved?48:100))
 if(l===3)b.mobs.push(mob(0,1,8,999),mob(0,7,8,999))
 if(l===4)b.mobs.push(mob(0,0,10,60),mob(0,6,10,60))
 return b
}
export const alive=b=>b.mobs.filter(o=>o.hp>0)
export function select(b,range=30,cone=1.4){
 let list=alive(b),angle=o=>Math.abs(wrap(b.aim-bearing(b,o))),score=o=>angle(o)*6+dist(b,o)
 return list.filter(o=>dist(b,o)<=range&&angle(o)<=cone).sort((a,c)=>score(a)-score(c))[0]
}
export function tick(s,b,m){
 const t=++b.t,L=b.l,f=s.form,h=i=>s.skills.includes(i),boss=b.mobs[0],field=b.field
 const say=(x,d=55)=>{b.msg=x;b.until=t+d},fx=(type,o,color='#7fffea',life=25,r=1,text='')=>b.fx.push({type,x:o.x,z:o.z,color,t,life,r,text})
 b.fx=b.fx.filter(e=>t-e.t<e.life)
 b.mode=(m>>16)&3;b.aim=Math.cos((m>>8&255)*Math.PI/128)<0?Math.PI:0
 if(m&1&&t-b.callAt>=24){
 b.called=!b.called;b.callAt=t;b.pet=t+30
 
 say(b.called?'灵契召唤 · '+s.team.map(i=>pets[i]).join(' / '):'灵兽已召回')
 }
 let skill=(m>>18&63)-1
 if(b.king===t)b.rage=t+120
 if(b.burst===t)b.san-=10
 if(b.beast&&!b.rage)b.san-=[.115,.13,.16,.19][f]*(h(9)?.9:1)*(1.05-.05*s.lv[f])
 if(b.san<=0&&!b.rage){b.rage=t+600;b.san=0}
 if(b.rage){
 if(t>=b.rage){b.rage=0;b.beast=false;b.san=Math.max(25,b.san)}
 else{m=t*7919%103<55?32:64;skill=-1;if(t%60===0){if(b.petDown<=t)b.fell=t;b.petDown=t+180;say('失控 · 灵兽负伤');b.aim=Math.sin(t)*3}}
 }
 const gain=n=>b.energy=cap(b.energy+n)
 function animate(name,d){b.act=name;b.start=t;b.duration=d}
 function zone(r,cone=Math.PI){return alive(b).filter(o=>dist(b,o)<=r&&Math.abs(wrap(b.aim-bearing(b,o)))<=cone)}
 function interrupt(o,n){o.wind=null;o.next=Math.max(o.next,t+n)}
 function damage(o,v,source='blade',element=0){
 if(!o||o.hp<=0)return
 if(!field){
 if(o.type===8){
 o.hit=t+9;if(L===3){say('幻影 · 追踪金环');return}
 o=boss
 }
 if(L===1&&o===boss&&b.mobs[1].hp>0){say('镜晶保护 · 先破镜');return}
 if(L===2&&o===boss&&b.mobs.some(q=>q.type===9&&q.hp>0))v*=.22
 if(L===4&&o===boss&&b.mobs.some(q=>q.type===10&&q.hp>0))v*=.35
 }
 let direct=source==='blade'||source==='fin'
 if(direct){
 if(b.beast){
 v*=[1.52,1.38,1.85,2][f]*(1+.09*(s.lv[f]-1))*(b.first?1.3:1)
 b.first=false
 if(!element)element=[0,1,2,3][f]
 if(b.king<=t)b.fury=cap(b.fury+(h(9)?8.5:10))
 if(f===1)o.next+=4
 if(f===2)o.burn=t+180
 }
 if(h(29))o.poison=[...o.poison.slice(-2),t+300]
 if(h(11)&&b.san<30)v*=1.2
 if(b.burst>t)v*=1.5
 gain(6)
 }
 if(element){
 const weak=[1,2,3,2,1,1][L]
 v*=element===weak?1.35:element===[0,2,3,1][weak]?.82:1
 }
 if(!field&&L===4&&o===boss&&o.hp<=1&&source!=='fin'){b.qte=t+150;return}
 if(o===boss&&!field&&b.armor&&source!=='fin'){
 v*=.62
 if(direct){b.armor=Math.max(0,b.armor-(b.act==='突刺'?1.5:b.act==='重斩'?2:1))
 if(!b.armor){b.qte=t+120;say('破甲 · R 处决')}}
 }
 v=Math.max(1,Math.round(v));o.hp-=v
 if(!field&&L===4&&o===boss&&o.hp<=0&&source!=='fin'){o.hp=1;b.qte=t+160}
 if(o.hp<=0){
 o.deadAt=t;o.wind=null
 if(L===4&&o===boss&&source==='fin')b.sealed=true
 if(h(23)&&o.burn>t)b.hp=cap(b.hp+5)
 if([7,9,10].includes(o.type)){b.qte=t+95;interrupt(boss,95);say('部位击破')}
 fx('ring',o,'#ffb970',30,2.5)
 }
 o.hit=t+9;b.hit=t+7;fx('number',o,source==='pet'?'#90f5ff':'#ffdf96',32,1,v)
 }
 function receive(dmg,o,reflect=false){
 if(b.dodge>t||b.shield>t||b.inv>t){gain(4);return}
 if(b.guard>t&&b.guard-t>31){
 b.san+=10;b.st+=20;b.qte=t+100;b.crit=t+90;gain(22);fx('ring',b,'#ffeda9',22,3)
 say('完美弹反');interrupt(o,80);if(reflect)damage(o,55,'reflect');return
 }
 if(b.guard>t){if(h(25)){damage(o,dmg*.3,'reflect');o.next+=36}dmg*=.22}
 if(h(22)&&dist(b,o)<5)o.burn=t+180
 if(b.beast&&f===1&&h(26))dmg*=.9
 if(b.called&&t>=b.petDown)b.petHurt=t
 b.hp-=dmg;b.hurt=t+15;gain(8);fx('number',b,'#ff8392',26,1,'−'+Math.ceil(dmg))
 if(b.hp<=0&&b.called&&h(18)&&t>=b.revive){b.hp=18;b.revive=t+5400;b.inv=t+90;say('守护契约')}
 }
 function fire(o,k,power=1){
 if(!o)return
 let el=[2,1,3,0,0,0][k],boost=h(16)&&b.beast&&el===f&&el?1.25:1
 damage(o,[14,10,9,9,19,14][k]*power*(s.star[k]||1)*boost*(h(14)?1.15:1),'pet',el)
 if(k===0)o.burn=t+180
 if(k===1)o.freeze=t+38
 if(k===2)o.blind=t+105
 if(k===3){b.shield=t+65;interrupt(o,50)}
 if(k===4)fx('ring',o,'#ffed90',24,2)
 if(k===5)b.reflect=t+100
 if(b.infuse>t&&k===s.team[0]){
 if(f===1)o.freeze=t+68
 else if(f===3)o.blind=t+160
 else o.burn=t+180
 }
 fx('pet',o,['#ff9859','#bbedff','#ce99ff','#e4bd79','#abffe7','#ffd5fd'][k],26,k)
 }
 function dash(a,d,n){b.slide={a,v:d/n,end:t+n}}
 if(m&16&&t>=b.swap&&!b.rage&&b.king<=t){
 b.beast=!b.beast;b.swap=t+(f?90:72);b.first=b.beast&&h(7)
 if(b.first)b.inv=t+30
 fx('awaken',b,'#ffca6b',46,f);say(b.beast?forms[f]+' · 觉醒':'澪 · 人形')
 }
 let x=0,z=Number(!!(m&4))-Number(!!(m&8)),dir=x||z?Math.atan2(x,z):b.aim
 b.speed=x||z?(m&67108864?.145:.092):0
 if(m&2&&t>=(b.jumpAt??-100)+48&&t>=b.dodge&&!(b.cinema>t))b.jumpAt=t
 const air=(t-(b.jumpAt??-100)-3)/39
 b.height=air>0&&air<1?8.4*air*(1-air):0
 if(m&16777216&&t>=(b.jumpAt??-100)+42&&b.st>=12&&t>=b.dodge+14){b.st-=12;b.dodge=t+18;b.rollDir=Math.cos(dir)<0?-1:1;dash(dir,3.6,16);animate('翻滚',22)}
 if(m&128&&b.guard<=t&&b.st>=6){b.guard=t+40;b.st-=6;animate('架势',40)}
 if(b.slide?.end>t)move(b,b,b.slide.a,b.slide.v)
 else if(b.speed){move(b,b,dir,b.speed);b.step+=b.speed*2.4}
 b.face=b.aim
 if(field&&!b.wave&&!b.beast)b.san+=.14
 b.st+=t>b.cd?.43:.075
 let target=select(b,24,1.55),nearest=alive(b).sort((a,c)=>dist(b,a)-dist(b,c))[0]
 function queue(delay,type,o,p=0){b.events.push({when:t+delay,type,o,p})}
 if([15,17,20].includes(skill)&&!b.called){say("先按 L 召唤灵兽");skill=-1}
 if(skill===30&&b.energy<100){say('天穹断响 · 能量 '+Math.floor(b.energy)+' / 100');skill=-1}
 if(skill===30&&(!nearest||dist(b,nearest)>16)){say('靠近敌人后再释放');skill=-1}
 if(skill>=0&&moves[skill]&&(h(skill)||skill>=30)){
 let [resource,c,sec]=moves[skill],free=b.king>t&&skill!==30
 if([8,13,31].includes(skill)&&!b.beast)say('需要先按 E 兽化')
 else if(b.cds[skill]>t)say('技能冷却中')
 else if(!free&&(b[resource]<c||skill===6&&b.san<10))say('资源不足')
 else if(skill===19&&!field)say('仅探索可用')
 else{
 if(!free){b[resource]-=c;if(skill===6)b.san-=10}
 b.cds[skill]=t+sec*60
 let name=skillName(skill,f);say(name);animate(name,36)
 let o=skill===30?nearest:target||nearest,angle=o?bearing(b,o):b.aim
 fx('ring',b,skill===21?'#ff9948':'#79f6ff',27,3)
 switch(skill){
 case 2:dash(angle,o?Math.min(5,Math.max(0,dist(b,o)-1.6)):5,10);animate('突刺',24);queue(10,'stab',o);break
 case 4:for(let j=0;j<5;j++)queue(j*6,'storm');break
 case 6:for(let j=0;j<5;j++)queue(j*5,'blade',o);break
 case 8:for(let j=0;j<3;j++)queue(j*5,'claws');break
 case 10:for(let q of zone(7)){interrupt(q,105);move(b,q,bearing(b,q),1.2)}b.fury=cap(b.fury-10);break
 case 12:b.burst=t+180;break
 case 13:b.king=t+600;break
 case 15:for(let k of s.team)fire(o,k);break
 case 17:b.infuse=t+480;break
 case 19:b.vision=t+300;break
 case 20:for(let k=0;k<6;k++)queue(k*6,'phantom',o,k);break
 case 21:for(let q of zone(8,1)){q.burn=t+180;damage(q,50,'blade',2)}break
 case 24:for(let q of zone(8)){q.freeze=t+120;damage(q,24,'blade',1)}break
 case 27:for(let q of zone(7)){damage(q,38,'blade',3);b.hp=cap(b.hp+12)}break
 case 28:dash(dir,5,8);b.inv=t+19;break
 case 30:b.charge=0;b.inv=t+90;b.cinema=t+90;b.cd=t+90;animate(name,90)
 for(let j=0;j<7;j++)queue(9+j*11,'ultimate',o,j);break
 case 31:if(f===0){for(let j=0;j<3;j++)queue(j*7,'claws')}
 else if(f===1){for(let q of zone(8)){q.freeze=t+90;damage(q,58)}}
 else if(f===2){dash(angle,3,12);queue(12,'eruption')}
 else for(let q of zone(7)){damage(q,74);b.hp=cap(b.hp+10)}
 }
 }}
 if(m&33554432&&b.qte>t&&!field){
 b.qte=0;b.inv=t+46;b.cd=t+46;animate('终结',46)
 damage(boss,105*(h(5)?1.25:1)*(b.beast&&b.san<20?1.8:1),'fin');b.san+=h(5)?25:15;fx('ring',boss,'#ffed9b',38,5)
 }
 if(m&64&&!(b.cinema>t))b.charge=Math.min(60,(b.charge||0)+1)
 if((!(m&64)&&b.charge||b.charge>=60||m&32)&&t>=b.cd&&t>=b.dodge){
 let heavy=!!b.charge,c=heavy?15:8
 if(b.st>=c){
 b.st-=c
 if(t>b.chain)b.combo=0
 b.kind=heavy?4:b.combo%3+1
 b.cd=t+(heavy?58:34-(h(1)?Math.round(14*.06*Math.min(3,b.combo)):0))
 animate(['','斜斩','回身斩','破空斩','重斩'][b.kind],b.cd-t)
 b.swing={from:t+(heavy?22:12),end:t+(heavy?32:20),kind:b.kind,power:heavy?34+b.charge*.65:16+b.kind*2,hit:[]}
 }
 b.charge=0
 }
 let sw=b.swing
 if(sw&&sw.from<=t&&t<sw.end){
 for(let q of zone(b.beast?4.8:4,sw.kind===3?1.8:1.12)){
 if(sw.hit.includes(q))continue
 if(!sw.hit.length&&sw.kind!==4){b.combo++;b.chain=t+80}
 sw.hit.push(q)
 damage(q,sw.power*(sw.kind===4&&h(3)&&b.crit>t?2:1))
 if(sw.kind===3&&h(0)&&sw.hit.length===1){fx('ring',q,'#92ffed',24,3);for(let a of alive(b))if(dist(a,q)<3)damage(a,20)}
 }
 }
 if(sw&&sw.end===t&&!sw.hit.length)b.combo=0

 for(let e of b.events.filter(a=>a.when===t)){
 let o=e.o?.hp>0?e.o:nearest
 switch(e.type){
 case 'stab':if(o&&dist(o,b)<4){damage(o,48);b.st+=5}break
 case 'storm':fx('ring',b,'#92ffed',15,5);for(let q of zone(5)){damage(q,15);b.st+=3}break
 case 'blade':if(o)b.shots.push({x:b.x,z:b.z,target:o,end:t+180});break
 case 'phantom':fire(o,e.p,1.6);break
 case 'claws':for(let q of zone(5,1.4)){damage(q,17);b.san+=1;fx('slash',q,'#79f6ff',18,2)}break
 case 'eruption':for(let q of zone(6)){damage(q,66);q.burn=t+240;fx('ring',q,'#ff8b40',25,4)}break
 case 'ultimate':if(o&&dist(b,o)<16){
 let a=bearing(o,b)+Math.PI
 b.x=o.x;b.z=o.z;for(let k=0;k<10;k++)move(b,b,a,.2)
 b.aim=bearing(b,o);b.face=b.aim
 for(let q of zone(5))damage(q,e.p===6?76:24)
 fx('slash',o,'#ffe29b',21,4);if(e.p===6)fx('ring',o,'#ffe29b',40,7)
 }break
 }}
 b.events=b.events.filter(e=>e.when>t)
 for(let p of b.shots){
 if(p.target.hp<=0)p.target=nearest||p.target
 let q=p.target,a=bearing(p,q),v=unit(a,.29)
 p.x+=v.x;p.z+=v.z
 if(dist(p,q)<.48){
 if(q===b){receive(13,boss,true);p.end=0}
 else if(L===1&&q.type===7&&q.hp>0&&!p.bounced){p.bounced=true;p.target=b}
 else{damage(q,28);p.end=0}
 }}
 b.shots=b.shots.filter(q=>q.end>t)
 if(b.called&&t>=b.pet&&t>=b.petDown&&b.mode!==3&&nearest&&dist(nearest,b)<12){
 b.pet=t+(h(14)?192:240)
 if(b.mode===1){b.shield=t+95;b.hp=cap(b.hp+6)}
 else if(b.mode===2){b.vision=t+240;b.armor=Math.max(0,b.armor-1)}
 else for(let k of s.team)fire(target||nearest,k)
 }
 if(!field){
 let phase=L===4?(boss.hp<b.max*.3?3:boss.hp<b.max*.66?2:1):boss.hp<b.max*.5?2:1
 if(phase>b.phase){
 b.phase=phase;interrupt(boss,85);say('阶段 '+phase+' · '+tips[L],110)
 if(L===1)b.mobs[1].hp=65
 if(L===4&&phase===2)for(let i of [-1,1])b.mobs.push(mob(0,i*5,6,45,t+100))
 }
 if(L===3&&t%190===1){
 let q=b.mobs[1+(Math.floor(t/190)%2)]
 ;[boss.x,q.x]=[q.x,boss.x];[boss.z,q.z]=[q.z,boss.z]
 fx('ring',boss,'#ffe8a3',32,2)
 }
 if(!b.last&&boss.hp<b.max*.17){b.qte=t+160;b.last=true}
 }
 for(let o of alive(b)){
 o.poison=o.poison.filter(n=>n>t)
 if(t%30===0&&(o.burn>t||o.poison.length))damage(o,(o.burn>t?5:0)+o.poison.length*2,'dot')
 if(o.hp<=0||o.type===7||o.type===10)continue
 if(o.type===9){o.x=0;o.z=boss.z+(o===b.mobs[1]?-2:2);continue}
 if(o.freeze>t){o.next++;if(o.wind)o.wind.end++;continue}
 let d=dist(b,o),a=bearing(o,b),main=o===boss&&!field
 if(field&&d>10&&!b.wave){o.next=t+90;continue}
 if(!o.wind){
 o.face=a
 if(d>(main?3.3:1.55+(o.rank||0)*1.05))move(b,o,a,main?.037:.046)
 if(d<1.5)move(b,o,a,-.03)
 if(t>=o.next&&d<(main?17:4.7)){
 let pattern=[['冲撞','召唤','震地'],['镜袭','镜刃','双重斩'],['喷火','撕咬','熔岩'],['倒影','溺潮','倒影'],['射线','裂隙','湮灭'],['钟鸣','召唤','余震']][L]
 let name=main?pattern[L===4?b.phase-1:b.cycle++%(b.phase+1)]:o.elite?['冲撞','震地','裂击'][b.cycle++%3]:'爪击'
 o.wind={start:t,name,a,x:b.x,z:b.z,end:t+(main?66-7*b.phase:43),r:name==='湮灭'?4.6:2.7}
 }
 }else{
 let w=o.wind,left=w.end-t
 if(left===0){
 o.strike=t;o.strikeDir=Math.cos(w.a)<0?-1:1;let name=w.name,ok=false,power=main?11+L+b.phase*3:o.elite?15:7
 if(name==='召唤'){
 if(alive(b).length<5)for(let i of [-1,1])b.mobs.push(mob(0,o.z+i*1.6,6,44,t+70))
 }else if(name==='冲撞'){
 o.rush=t+24;o.vector=w.a;o.rammed=false
 }else if(name==='喷火'){o.fire=t+90;o.vector=w.a}
 else if(['熔岩','倒影','裂隙','湮灭'].includes(name)){
 ok=dist(b,w)<w.r
 if(name!=='倒影')b.events.push({type:'pool',o:w,when:t+130})
 }else if(['射线','镜刃'].includes(name)){ok=Math.abs(wrap(a-w.a))<.22;fx('slash',b,'#ff6089',18,2)}
 else if(['震地','钟鸣','溺潮','余震'].includes(name)){o.wave=t+60}
 else ok=d<(main?5.3:3.3)&&Math.abs(wrap(a-w.a))<1.25
 if(ok&&t>=o.blind&&!(b.height>.54&&name==='熔岩')&&!(b.height>1.3&&name==='爪击')){
 if(b.reflect>t){damage(o,power,'reflect');b.reflect=0}else receive(power,o,true)
 }
 o.wind=null;o.next=t+(main?115-20*b.phase:108)
 }
 }
 if(o.rush>t){
 move(b,o,o.vector,.31)
 if(dist(b,o)<1.65&&!o.rammed){receive(23,o);o.rammed=true}
 }
 if(o.fire>t&&t%15===0&&d<9&&Math.abs(wrap(a-o.vector))<.6)receive(6,o)
 if(b.height<.55&&o.wave>t&&Math.abs(d-(60-o.wave+t)*.21)<.24&&o.waveHit!==o.wave){receive(17,o);o.waveHit=o.wave}
 }
 for(let e of b.events)if(b.height<.4&&e.type==='pool'&&t%30===0&&dist(b,e.o)<e.o.r)receive(6,boss)
 if(!field&&b.sealed)boss.hp=0
 if(!field)b.enemy=boss.hp
 b.hp=cap(b.hp);b.san=cap(b.san);b.st=cap(b.st)
 if(t>=10800&&(!field||b.wave))b.hp=0
}

