import assert from 'node:assert/strict'
import {encounter,dist,bearing,alive,moves,puzzles,answer,battle,tick,change,fresh} from './public/rules.mjs'
let s=fresh()
function doIt(op,i=0,a){change(s,{op,i,a})}
assert.throws(()=>doIt('start',4))
assert.throws(()=>doIt('end',1))
doIt('learn',0);doIt('reset');assert.equal(s.sp,2)
for(let l of [0,1,2,3,4,5]){
 if(l===5){doIt('team',2);doIt('team',4)}
 doIt('start',l)
 assert.throws(()=>doIt('win',l,[]))
 assert.throws(()=>doIt('solve',0,[7]))
 for(let p of puzzles[l])doIt('solve',0,answer(l,p))
 for(let i=0;i<4;i++){
 let w=encounter(s),frames=[]
 assert.equal(w.called,false)
 while(w.hp>0&&alive(w).length&&w.t<3600){
 let q=alive(w).sort((a,b)=>dist(w,a)-dist(w,b))[0]
 let m=(q.z<w.z?32768:0)|(dist(w,q)>2?q.z>w.z?4:8:0)|32|(w.t===0?17:0)
 if(w.energy>=100&&dist(w,q)<6)m|=31<<18
 tick(s,w,m);frames.push(m);assert.equal(w.x,0)
 }
 assert.ok(w.called&&w.hp>0&&!alive(w).length)
 doIt('wave',i,frames)
 assert.throws(()=>doIt('wave',i,frames))
 }
 let b=battle(s),a=[]
 while(b.hp>0&&b.enemy>0){
 let q=alive(b).find(o=>[7,9,10].includes(o.type))||b.mobs[0]
 let m=((Math.round(bearing(b,q)*128/Math.PI)&255)<<8)|(b.t===0?17:0)|(dist(b,q)>2?q.z>b.z?4:8:0)|(q.wind?.end-b.t===5?128:0)|(b.qte>b.t?33554432:32)
 if(b.energy>=100&&b.cinema<=b.t||b.energy>=100&&!b.cinema)m|=31<<18
 else if(b.beast&&!b.cds[31]&&dist(q,b)<4)m|=32<<18
 tick(s,b,m);a.push(m)
 }
 assert.ok(b.hp>0)
 doIt('win',l,a)
 assert.throws(()=>doIt('win',l,a))
 console.log('PASS',l,a.length,'frames',b.hp,'HP')
 if(l===4)assert.throws(()=>doIt('end',1))
 if(l===0){doIt('lv',0);doIt('star',0)}
}
for(let i=0;i<3;i++)doIt('end',i)
assert.equal(s.ends.length,3)
assert.equal(s.runes.length,6)
console.log('PASS endings, progression, rewards')


import {fresh as newState,mob as newTarget} from './public/rules.mjs'
{
 const state=newState()
 state.run={l:0,n:0,stage:0}
 const scene=battle(state,true),target=newTarget(0,2,6,900,1000)
 scene.mobs=[target]
 const combo=[]
 for(let i=0;i<95;i++){
  tick(state,scene,32)
  if(scene.start===scene.t)combo.push(scene.kind)
 }
 assert.deepEqual(combo,[1,2,3])
 target.hp=1
 for(let i=0;i<50&&target.hp>0;i++)tick(state,scene,32)
 assert.equal(target.deadAt,scene.t)
 assert(!alive(scene).includes(target))
 console.log('PASS three-hit combo and defeat timestamp')
}
{
 const state=newState()
 state.run={l:0,n:0,stage:0}
 const world=battle(state,true),ground=battle(state,true)
 for(const w of [world,ground])w.events.push({type:'pool',o:{x:0,z:0,r:8},when:90})
 for(let t=1;t<=48;t++){
  tick(state,world,4|(t===1||t===18?2:0)|(t===15?32:0))
  tick(state,ground,4)
  if(t===22){assert(world.height>2);assert.equal(world.jumpAt,1);assert.equal(world.kind,1)}
 }
 assert.equal(world.height,0);assert.equal(world.hp,100);assert(ground.hp<100);assert.equal(world.z,ground.z)
 console.log('PASS jump, aerial strike, no double jump, pool and landing')
}
