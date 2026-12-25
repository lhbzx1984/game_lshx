import {paint} from './effects.mjs'
import {groups,stops,dist,bearing,wrap,alive,levels,bosses,forms,pets,keys,skills,skillName,tips,puzzles,select} from './rules.mjs'
const {cos,sin,PI,abs,max,min}=Math, tau=2*PI
const palettes=[['#18434a','#337274','#76ffdb'],['#11273e','#26475e','#80dafa'],['#372330','#67423c','#ff9344'],['#313656','#725e85','#ffd6f7'],['#201832','#44294b','#dfa1ff'],['#1d283b','#394c64','#e4c582']]
const jade='#83ffdf',gold='#ffda8f',red='#ff5879',ink='#071823'
let c,W,H,F,Y,yaw,cx,cz,t,b,pal
function poly(fill,pts,stroke='',w=1){
 c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.closePath()
 if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}
}
function line(color,w,...pts){
 c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1])
 c.strokeStyle=color;c.lineWidth=w;c.stroke()
}
function oval(x,y,r,h,col,stroke='',w=1){
 c.beginPath();c.ellipse(x,y,r,h,0,0,tau);if(col){c.fillStyle=col;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}
}
function label(str,x,y,size=14,color='white',align='center'){
 c.font='bold '+size+'px "Microsoft YaHei", sans-serif';c.textAlign=align;c.fillStyle=color;c.shadowColor='#00121a';c.shadowBlur=6;c.fillText(str,x,y);c.shadowBlur=0
}
function gem(x,y,r,col){poly(col,[x,y-r*1.6,x+r,y,x,y+r*1.6,x-r,y],ink,1.2);poly('#ffffffaa',[x,y-r*1.35,x,y+r,x-r*.75,y])}
function road(){return b.field?b.z:148+b.z}
function map(b,large){
 let w=large?W*.73:min(320,W*.29),x=large?(W-w)/2:W-w-35,y=large?H*.47:88
 if(large){c.fillStyle='#03131df2';c.fillRect(0,y-105,W,213);label(levels[b.l]+'　·　行进路线',W/2,y-58,24,gold)}
 line('#c0cbc977',3,x,y,x+w,y)
 line(jade,3,x,y,x+w*min(1,road()/144),y)
 for(let [j,m] of stops.entries()){
 let u=x+w*m/144
 gem(u,y,j===4?7:5,j<(b.stage??4)?jade:j===4?red:gold)
 if(large)label(groups[j],u,y+32,15)
 }
 for(let q of b.nodes||[])if(q.kind!=='boss'){let u=x+w*q.z/144;gem(u,y-12,3,q.kind==='altar'?jade:gold)}
 let a=x+w*min(1,road()/144)
 poly('#fff',[a-6,y-17,a+6,y-17,a,y-6],ink)
 if(large)label('青色符碑可解谜　·　金色宝箱补给　·　M 关闭',W/2,y+80,14,jade)
}
let portrait=new Image();portrait.src='art/3.jpg'
function hud(s,ui){
 let sc=min(1.22,W/1140,H/640)
 c.save();c.scale(sc,sc)
 let w=W/sc,h=H/sc
 let gr=c.createLinearGradient(0,0,0,h)
 for(let [a,v] of [[0,'#02101eed'],[.22,'#03182700'],[.72,'#08122100'],[1,'#03101cf7']])gr.addColorStop(a,v)
 c.fillStyle=gr;c.fillRect(0,0,w,h)
 function bar(x,y,len,p,color,height=7){
 c.fillStyle='#03121ecf';c.fillRect(x,y,len,height);c.fillStyle=color;c.fillRect(x,y,len*max(0,min(1,p)),height)
 line('#f5f8e48c',1,x,y,x+len,y)
 }
 oval(65,63,40,40,ink,gold,2)
 c.save();c.beginPath();c.arc(65,63,36,0,tau);c.clip()
 if(portrait.naturalWidth)c.drawImage(portrait,170,96,432,432,29,27,72,72)
 c.restore()
 c.beginPath();c.arc(65,63,44,-PI/2,tau*b.san/100-PI/2);c.strokeStyle=jade;c.lineWidth=3;c.stroke()
 label('澪    /    '+(b.beast?forms[s.form]+'形':'共鸣者'),121,39,18,gold,'left')
 label(Math.ceil(b.hp)+'  /  100',341,39,14,'white','right')
 bar(122,50,220,b.hp/100,'#ed6b75',10);bar(122,65,220,b.st/100,jade,5)
 label('理智 '+Math.ceil(b.san)+'   ·   兽化 '+Math.floor(b.fury)+'   ·   '+(ui.lock?'锁定':'自由'),122,93,13,'#f5f1dc','left')
 if(b.field){
 label(levels[b.l]+'    /    '+groups[b.stage],w-34,39,21,gold,'right')
 label(Math.floor(road())+' m    /    144 m      ·      符碑 '+s.run.n+'/'+puzzles[b.l].length+'      M 路线',w-35,62,13,'white','right')
 }else{
 label('◆   '+bosses[b.l]+'   '+['','Ⅰ','Ⅱ','Ⅲ'][b.phase]+'   ◆',w*.57,42,23,gold)
 bar(w*.39,55,w*.36,b.enemy/b.max,'#f66986',10)
 label(Math.ceil(b.enemy)+' / '+b.max+'    护甲 '+b.armor,w*.57,85,14)
 label(tips[b.l],w-26,46,14,gold,'right')
 }
 let note=b.rage?'失控 '+Math.ceil((b.rage-t)/60)+' s':b.qte>t&&!b.field?'R  ·  终结处决':ui.near?'J  ·  '+ui.near.name:b.until>t?b.msg:b.wave?'击败剩余敌人  × '+alive(b).length:b.field?'向右前进   ›   '+groups[b.stage]+'  '+max(0,Math.ceil(stops[b.stage]-b.z))+' m':''
 if(note&&!(b.cinema>t)){
 let y=h-143
 let fade=c.createLinearGradient(w/2-205,0,w/2+205,0)
 fade.addColorStop(0,'#071b2900');fade.addColorStop(.5,'#041421ef');fade.addColorStop(1,'#071b2900')
 c.fillStyle=fade;c.fillRect(w/2-205,y-24,410,36)
 label(note,w/2,y,16,gold)
 }
 for(let [j,k] of s.team.entries()){
 let x=50+j*58
 oval(x,h-69,26,26,'#0b2131bf',b.called?jade:'#dbbf89',1)
 c.globalAlpha=b.called?1:.55;actorFrame(k<3?'spirits':'wings',k,0,x,h-48,43,1);c.globalAlpha=1
 }
 label(b.called?'L 召回　 F '+['进攻','守护','解谜','跟随'][b.mode]:'L 召唤灵兽',26,h-22,15,gold,'left')
 if(s.skills.filter(i=>keys[i]).length<4)label('A / D 移动   Shift 疾跑   W 跳跃   空格 翻滚   Q 格挡   Tab 锁定   P 暂停',w/2,h-23,14,'#e4eff3')
 let slots=[31,...s.skills.filter(i=>keys[i]),30],width=min(79,(w-175)/slots.length)
 for(let [j,i] of slots.entries()){
 let x=w-13-(slots.length-j-.5)*width,y=h-76,cd=Math.ceil((b.cds[i]-t)/60),col=cd>0?'#96aaba':i===30?gold:jade
 oval(x,y,24,24,'#071826e8',col,1.4)
 c.beginPath();c.arc(x,y,28,-PI/2,(i===30?b.energy/100:cd>0?0:1)*tau-PI/2);c.lineWidth=2;c.strokeStyle=col;c.stroke()
 label(cd>0?cd+'s':keys[i],x,y+6,18,col);label(i===30&&b.energy<100?'V '+Math.floor(b.energy)+'%':skillName(i,s.form),x,h-25,13,'white')
 }

 if(slots.length<6)label('E 变身   ·   '+forms[s.form]+'     R 处决',w-22,h-118,14,gold,'right')
 if(b.charge)bar(w/2-75,h*.54,150,b.charge/60,gold)
 if(b.cinema>t){label('天  穹  断  响',w/2,h*.22,34,gold);label(Math.min(7,1+Math.floor((90-b.cinema+t)/11))+'  HIT',w*.79,h*.4,40,gold)}
 if(b.san<30){c.strokeStyle='#ff214d88';c.lineWidth=40;c.strokeRect(0,0,w,h)}
 if(b.field&&!ui.big){let sw=W,sh=H;W=w;H=h;map(b,false);W=sw;H=sh}
 c.restore()
 if(ui.big)map(b,true)
}

const sheets={},uploads=[]
export async function readyArt(){await Promise.all(uploads)}
for(let name of ['jump','mio','forms','spirits','wings','pack','ruin','abyss','guards','lords','props','ground','horizon','dusk']){
 let img=new Image()
 uploads.push(new Promise((resolve,reject)=>{
 img.onerror=()=>reject(new Error(name+' 图集加载失败'))
 img.onload=()=>{
 if(['ground','horizon','dusk'].includes(name)){sheets[name]=img;resolve();return}
 // Alpha test on sprite upload removes residual translucent matte from the atlas.
 let buf=document.createElement('canvas');buf.width=img.width;buf.height=img.height
 let g=buf.getContext('2d');g.drawImage(img,0,0)
 let pixels=g.getImageData(0,0,img.width,img.height),p=pixels.data
 for(let i=3;i<p.length;i+=4)p[i]=max(0,min(255,(p[i]-30)*1.42))
 g.putImageData(pixels,0,0);sheets[name]=buf;resolve()
 }
 img.src='art/'+name+'.png'
 }))
}
function sprite(name,id,x,y,h,dir=1){
 let img=sheets[name];if(!img)return
 let cols=name==='jump'?4:3,w=img.width/cols,v=img.height/2
 c.save();c.translate(x,y);c.scale(dir,1)
 c.drawImage(img,w*(id%cols)+2,Math.floor(id/cols)*v+2,w-4,v-4,-h/2,-h,h,h)
 c.restore()
}
function pos(o){
 let dx=o.x-b.x
 return [W*.39+(o.z-b.z)*F,H*(.708+.142*Math.tanh(dx/5)),F*(1+.16*Math.tanh(dx/6))]
}
function terrain(){
 let y=H*.656,img=sheets[b.l<3?'horizon':'dusk'],r=road()
 if(img){
 let row=img.height/3,width=max(W,y*5.2)
 let shift=(width-W)*(.025+.95*max(0,min(1,r/154)))
 c.drawImage(img,0,(b.l%3)*row+6,img.width,row-12,-shift,0,width,y+2)
 }
 let fog=c.createLinearGradient(0,y-H*.2,0,y)
 fog.addColorStop(0,'#15233d00');fog.addColorStop(1,pal[1]+'80');c.fillStyle=fog;c.fillRect(0,y-H*.2,W,H*.2)
 for(let i=-2;i<21;i++){
 let x=W*.39+(i*9-r)*F*.78
 if(x<-H||x>W+H)continue
 let id=b.l===2||b.l===3?2:abs(i*7+b.l)%3
 c.globalAlpha=.86
 sprite('props',id,x,y+7,H*(.13+.12*abs(sin(i*4.2))),i%2?1:-1)
 c.globalAlpha=1
 }
 let h=H*.135,size=F*13
 c.fillStyle=pal[0];c.fillRect(0,y,W,H-y)
 if(sheets.ground){
 c.save()
 c.filter=['none','hue-rotate(23deg)','sepia(.95) saturate(2.2) hue-rotate(-31deg)','hue-rotate(84deg)','hue-rotate(137deg)','hue-rotate(46deg)'][b.l]
 for(let i=-2;i<=15;i++){
 let x=W*.39+i*size-r*F
 if(x>W||x+size<0)continue
 c.save();c.translate(i%2?x+size:x,0);c.scale(i%2?-1:1,1)
 c.drawImage(sheets.ground,0,0,1672,430,0,y,size+1,h)
 c.drawImage(sheets.ground,0,470,1672,460,0,y+h,size+1,H-y-h)
 c.restore()
 }
 c.restore()
 }
 let grad=c.createLinearGradient(0,y,0,H)
 grad.addColorStop(0,'#051c2b88');grad.addColorStop(.26,pal[0]+'25');grad.addColorStop(.4,'#02101bcf');grad.addColorStop(1,'#02101bee')
 c.fillStyle=grad;c.fillRect(0,y,W,H-y)
 line('#bfa86b',2,0,y+h,W,y+h);line('#041323',7,0,y+h+5,W,y+h+5)
 for(let i=-1;i<26;i++){
 let x=W*.39+(i*8-r)*F*1.21
 if(x<0||x>W)continue
 gem(x,y+h+10,7,gold);line('#ae956d77',2,x,y+h+21,x,H)
 }
}
function circle(o,r,col,half=PI,a=0){
 let [x,y]=pos(o);c.beginPath()
 if(half<PI)c.moveTo(x,y)
 c.ellipse(x,y,r*F,r*H*.025,0,a-half,a+half);c.closePath()
 c.fillStyle=col+'39';c.fill();c.strokeStyle=col;c.lineWidth=2;c.stroke()
}
// Each actor owns two consecutive rows. Columns never cross character boundaries.
const rowBounds={lords:[0,201,405,612,814,1023,1226],guards:[0,211,413,615,825,1010,1225],abyss:[0,210,412,620,827,1040,1254],
 pack:[0,170,350,565,750,990,1254],forms:[0,202,383,555,734,929,1254],
 ruin:[0,217,412,617,829,1037,1254],mio:[0,210,415,625,836,1046,1254],
 wings:[0,205,410,620,818,1037,1254],spirits:[0,204,410,616,828,1043,1254]
}
function pose(sheet,row,frame,x,y,h,d=1){
 const img=sheets[sheet];if(!img)return
 const w=img.width/6,sy=img.height/1254,edges=rowBounds[sheet]
 const top=edges?edges[row]*sy:row*img.height/6
 const bot=edges?edges[row+1]*sy:(row+1)*img.height/6
 const height=h*(bot-top)/w
 c.save();c.translate(x,y);c.scale(d,1)
 c.drawImage(img,w*frame+3,top+3,w-6,bot-top-6,-h/2,-height,h,height)
 c.restore()
}
function actorFrame(sheet,actor,f,x,y,h,d){
 pose(sheet,2*(actor%3)+(f>=6?1:0),f%6,x,y,h,d)
}
const cycle=[0,1,2,1]
function companions(s,x,y,u,dir){
 const age=t-b.callAt,down=b.petDown>t,fall=t-(b.fell??-100)
 if(!b.called&&age>=22||down&&fall>=50)return
 for(const [j,k] of s.team.entries()){
  const sheet=k<3?'spirits':'wings',fly=[2,4,5].includes(k)
  const e=b.fx.find(a=>a.type==='pet'&&a.r===k)
  const a=e?(t-e.t)/e.life:0
  const hurt=t-(b.petHurt??-100)
  const step=fly?t/[1,1,6,1,4,7][k]:b.step*[.64,.58,1,.47,1,1][k]
  const rest=x-dir*u*(1.45+j*1.23)
  let f=b.speed||fly?cycle[(Math.floor(step)+j)%4]:0
  let px=rest,py=y+u*.09-u*(fly?.85+.16*sin(t*.09+j):b.speed?.11*abs(sin(step*PI/2)):0)
  c.save()
  c.globalAlpha=b.called?min(1,age/16):max(0,1-age/22)
  if(down){
   f=min(11,6+Math.floor(fall/7));py+=(y-py)*min(1,fall/22)
   c.globalAlpha*=min(1,(50-fall)/11)
  }else if(hurt<12){
   f=hurt<5?6:7;px-=dir*u*.19*sin(PI*hurt/12)
  }else if(e){
   const leap=sin(PI*a)**[1.2,.84,1.4,.8,1.06,1.5][k]
   f=a<.14?3:a<.33?4:a<.77?5:a<.9?4:0
   px+=(pos(e)[0]-rest)*leap*[.75,.68,.18,.86,.9,.16][k]
   py-=leap*u*[.62,.98,.64,.42,.98,.82][k]
   c.shadowColor=e.color;c.shadowBlur=9
  }else if(b.mode===0&&b.pet>t&&b.pet-t<12&&b.mobs.some(m=>m.hp>0&&dist(b,m)<12))f=3
  actorFrame(sheet,k,f,px,py,u*[1.32,1.18,1.16,1.38,1.42,1.17][k],e&&pos(e)[0]<rest?-1:dir)
  c.restore()
 }
}
function player(s,x,y,u){
 const dir=cos(b.aim)<0?-1:1,elapsed=t-b.start,p=min(1,elapsed/(b.duration||1)),ult=b.cinema>t
 const ground=y,ja=t-(b.jumpAt??-100),jumping=ja>=0&&ja<48
 y-=(b.height||0)*u
 if(ja>=42&&ja<55)for(let n=0;n<8;n++){
  const a=(ja-42)/13
  oval(x+(n%2?1:-1)*u*(.3+a*(.55+n*.12)),ground-u*sin(a*PI)*(.1+n*.035),u*.14*(1-a),u*.08*(1-a),'#ddc69a99')
 }
 const roll=b.act==='翻滚'&&p<1,attack=ult||p<1&&!['架势','翻滚','idle'].includes(b.act)
 const change=b.fx.findLast(e=>e.type==='awaken')
 const age=change?t-change.t:99
 const phase=ult?(elapsed%11)/11:p
 const hit=b.act==='重斩'?22:12
 const swing=ult?min(5,Math.floor(phase*6)):elapsed<hit?Math.floor(3*elapsed/hit):min(5,3+Math.floor(3*(elapsed-hit)/max(1,b.duration-hit)))
 const stride=Math.floor(b.step*1.14)
 if(roll){
  for(let i=0;i<6;i++){
   const a=(p+i*.17)%1
   oval(x-b.rollDir*u*(.34+a*1.5),y-u*a*.26,u*(1-a)*.16,u*(1-a)*.1,'#edd5ac88')
  }
  if(!b.beast)pose('mio',1,min(5,Math.floor(p*6)),x,y+u*.13,u*2.48,b.rollDir)
  else pose('forms',s.form,[3,4,2,1,3,0][Math.floor(p*6)],x,y-u*.31*sin(p*PI),u*3.34,b.rollDir)
 }else if(age<30&&(!attack||elapsed>age)){
  const n=min(5,Math.floor((b.beast?age:29-age)/5))
  if(!s.form)pose('mio',5,n,x,y+u*.1,u*(2.78+n*.09),dir)
  else if(n<5)pose('forms',5,n+1,x,y+u*.16,u*2.13,dir)
  else pose('forms',s.form,0,x,y+u*.23,u*3.48,dir)
  if(n>=3){c.save();c.globalAlpha=.76;pose('forms',4,s.form,x,y-u*2.42,u*1.24,dir);c.restore()}
 }else if(jumping&&!attack){
  const f=ja<4?0:ja<9?1:ja<15?2:ja<22?3:ja<29?4:ja<36?5:ja<42?6:7
  if(b.beast)pose('forms',s.form,[3,1,2,4,4,2,1,3][f],x,y+.2*u,3.48*u,dir)
  else sprite('jump',f,x,y+[.33,.36,.44,1.06,1.17,.43,.17,.24][f]*u,3.13*u,dir)
 }else if(b.beast){
  let n=attack?[3,3,4,5,5,4][swing]:b.speed?cycle[stride%4]:0
  pose('forms',s.form,n,x,y+u*.21,u*3.52,dir)
 }else if(attack){
  const row=ult?2+Math.floor(elapsed/11)%3:b.kind===2?3:b.kind>=3?4:2
  pose('mio',row,swing,x+dir*u*.24*sin(phase*PI),y+u*.14,u*2.85,dir)
 }else if(b.guard>t||b.charge)pose('mio',b.charge?4:1,b.charge?1:0,x,y+u*.15,u*2.7,dir)
 else if(b.speed)pose('mio',0,stride%6,x,y+u*.17,u*2.75,dir)
 else pose('mio',5,0,x,y+u*.08,u*(2.76+sin(t*.065)*.018),dir)
 companions(s,x,ground,u,dir)
}
function enemy(o,x,y,u,size,id,side){
 const wolf=o.type===6,dead=o.hp<=0,dt=t-(o.strike??-100)
 const sheet=o.elite?(b.l<3?'guards':'lords'):wolf||o.type===8?'pack':o.type<3?'ruin':'abyss'
 const index=o.elite?b.l:wolf?0:o.type===8?(b.l===3?2:1):o.type
 const strike=dt<23, wind=o.wind?(t-o.wind.start)/max(1,o.wind.end-o.wind.start):0
 const dir=strike?o.strikeDir:-side
 const lunge=strike?sin(PI*Math.sqrt(dt/23)):0
 const step=t/(wolf?5:o.elite?[9,5,6,7,8,10][b.l]:[10,7,8,9,6,11][b.l])+o.max
 const chase=dist(o,b)>(wolf?1.55:3.3)||o.rush>t
 const tint=['#ffd06a','#ca95ff','#ff6221','#77dcff','#ff5eff','#da6eff'][id]
 let f=chase?cycle[Math.floor(step)%4]:0
 if(wind)f=wind<.65?3:4
 if(strike||o.fire>t)f=dt<15||o.fire>t?5:4
 if(o.hit>t)f=o.hit-t>4?6:7
 if(o.freeze>t&&o.hit<=t)f=0
 if(dead){
  const age=t-o.deadAt
  c.globalAlpha*=max(0,min(1,(54-age)/14))
  actorFrame(sheet,index,min(11,6+Math.floor(age/(wolf?6:o.elite?7:8))),x,y+u*.1,size*u,-dir)
  return
 }
 c.save()
 c.translate(x+dir*u*(lunge*(wolf?1.08:.68)-wind*.28),y)
 if(wind||strike||o.rush>t||o.fire>t){
  c.shadowColor=tint;c.shadowBlur=6+wind*14
  for(let i=0;i<8;i++){
   let a=(t*.035+i*.37)%1
   gem(sin(i*23)*u*size*.39*(1-a*.5),-a*u*size*.85,u*.05,tint)
  }
 }
 const lift=wolf?.48*lunge:.035*sin(step)
 actorFrame(sheet,index,f,0,u*(.1-lift),size*u,-dir)
 if(wolf&&strike&&dt<14){
  c.globalAlpha=1-dt/14;c.scale(dir,1)
  for(let i=0;i<3;i++){
   let a=u*(.1+i*.27+dt*.072),v=-u*size*.79
   poly(i===1?'#fffbdc':tint,[a,v,a+u*.77,v+u*.48,a+u*1.34,-u*.21,a+u*.49,v+u*.53])
  }
 }
 if(o.fire>t||o.rush>t){
  for(let i=0;i<18;i++){
   let f=(t*.06+i*.17)%1,d=o.fire>t?f*8:-f*2
   oval(dir*u*d,-u*(1.25+sin(i*13)*f),u*.33,u*.12,i%2?'#ffb53bab':'#ff522288')
  }
 }
 c.restore()
}
export function draw(canvas,state,world,ui){
 c=canvas.getContext('2d');b=world;t=b.t;W=canvas.width;H=canvas.height;pal=palettes[b.l];yaw=b.aim
 F=min(W/15.8,H/9.6)*(b.cinema>t?1.1:1)
 c.clearRect(0,0,W,H);c.save()
 if(b.hit>t)c.translate(sin(t)*3,cos(t)*2)
 terrain()
 if(b.cinema>t){c.fillStyle='#0c0b28a6';c.fillRect(0,0,W,H)}
 if(b.vision>t&&b.field)for(let q of b.nodes.filter(q=>q.kind==='altar')){let [a,d]=pos(q);line(jade,3,W*.39,H*.708,a,d)}
 for(let o of alive(b)){
 let w=o.wind
 if(w){
 if(['倒影','熔岩','裂隙','湮灭'].includes(w.name))circle(w,w.r,red)
 else circle(o,['射线','镜刃'].includes(w.name)?18:['冲撞','喷火'].includes(w.name)?9:o.type===6?3.3:5.3,red,['射线','镜刃','冲撞'].includes(w.name)?.22:w.name==='喷火'?.6:1.25,w.a)
 }
 if(o.wave>t)circle(o,(t+60-o.wave)*.21,gold)
 if(o.fire>t)circle(o,9,'#ff7522',.6,o.vector)
 }
 for(let e of b.events)if(e.type==='pool')circle(e.o,e.o.r,red)
 for(let e of b.fx)if(e.type==='ring')circle(e,e.r*(t-e.t)/e.life,e.color)
 let list=[...b.mobs.filter(o=>o.hp>0||t-o.deadAt<54),...b.rocks,...(b.nodes||[]),b].sort((a,q)=>a.x-q.x)
 for(let o of list){
 let [x,y,u]=pos(o);o.px=x;o.py=y-u*1.3
 if(x<-u*3||x>W+u*3)continue
 c.save()
 if(o!==b&&abs(o.x-b.x)>10)c.globalAlpha=.48
 if(o.r&&abs(o.z-b.z)<2.2&&o.x>=b.x)c.globalAlpha=.10
 oval(x,y,u*(o===b?.8-(b.height||0)*.13:.8),u*.14,'#01132077')
 if(o===b)player(state,x,y,u)
 else if(o.r)sprite('props',o.h<3.5?2:o.h>5?0:1,x,y,u*min(3,o.h*.6))
 else if(o.kind){
 let size=o.kind==='loot'?1.4:o.kind==='boss'?4.3:2.55
 if(dist(b,o)<2)c.globalAlpha=.52
 sprite('props',o.kind==='loot'?3:o.kind==='boss'?5:4,x,y,u*size)
 label(o.name+'  '+Math.round(dist(o,b))+'m',min(W-86,max(86,x)),y-u*size-7,15,gold)
 }else{
 let k=o.type,id=[0,1,2,3,4,3,5,1,1,2,4][k],size=k===6?1.8:[7,9,10].includes(k)?1.3:k===8?3.1:4.15
 if(o.elite){id=[0,1,2,3,1,3][b.l];size=3.1}
 if(k===8&&b.l===3)id=3
 if(o===ui.lock||o===b.mobs[0]&&!b.field&&b.l===3)oval(x,y,u*1.4,u*.2,'',gold,3)
 if(k===8)c.globalAlpha=.68
 if(o.hp<=0){if(![7,9,10].includes(k))enemy(o,x,y,u,size,id,o.z>b.z?1:-1);c.restore();continue}
 if(o.hit>t)c.globalAlpha*=.88
 if(o.freeze>t)c.filter='brightness(1.3) hue-rotate(250deg)'
 let side=o.z>b.z?1:-1
 
 if([7,9,10].includes(k))sprite('props',2,x,y,u*size,side);else enemy(o,x,y,u,size,id,side)
 c.filter='none'
 if(o===b.mobs[0]&&!b.field&&!o.wind){c.restore();continue}
 let top=y-u*size-5
 label((ui.lock===o?'◆ ':'')+(o.wind?o.wind.name+' '+((o.wind.end-t)/60).toFixed(1)+'s':o.freeze>t?'冻结':o.name||bosses[k]||['噬体','镜晶','镜影','熔甲','符环'][k-6]),x,top,15,o.wind?'#ff9fa8':gold)
 c.fillStyle=ink;c.fillRect(x-38,top+5,76,5);c.fillStyle=red;c.fillRect(x-38,top+5,76*o.hp/o.max,5)
 }
 c.restore()
 }
 for(let e of b.fx){
 let [x,y,k]=pos(e),p=(t-e.t)/e.life;y-=k*1.8;c.globalAlpha=1-p
 if(e.type==='number')label(e.text,x+24*sin(e.t),y-p*90,26,e.color)
 if(e.type==='slash')line(e.color,10,x-k*1.7,y+k*sin(e.t),x+k*1.7,y-k*sin(e.t))
 if(e.type==='pet'&&b.called){
 let d=x>b.px?1:-1,px=b.px+(x-b.px)*p,py=y+k*.75-sin(PI*p)*k
 if(!state.team.includes(e.r))actorFrame(e.r<3?'spirits':'wings',e.r,5,px,py,k,d)
 else if(e.r!==3&&e.r!==4){line(e.color,3,px-20*d,py+5,px,py);gem(px,py,7,e.color)}
 }
 c.globalAlpha=1
 }
 for(let q of b.shots){let [x,y,k]=pos(q);gem(x,y-k*1.5,12,gold)}
 for(let i=0;i<48;i++)oval((i*931+t*.24)%W,H-(i*41+t*.54)%H,1.5,1.5,i%2?gold:pal[2])
 paint(c,b,pos);c.restore();hud(state,ui)
}
