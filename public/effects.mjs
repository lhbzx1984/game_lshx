import {createFx,createFrame,clearFrame,composite} from './pfx/core/index.js'
import * as slash from './pfx/fx/melee/sword-slash.js'
import * as hit from './pfx/fx/impacts/hit-spark.js'
import * as guard from './pfx/fx/impacts/shield-block.js'
import * as summon from './pfx/fx/arcane/blink-in.js'
import * as morph from './pfx/fx/arcane/mana-burst.js'
import * as ultimate from './pfx/fx/lightning/thunderclap.js'
import * as slam from './pfx/fx/impacts/ground-slam.js'
const styles={slam,slash,hit,guard,summon,morph,ultimate}
const layer=document.createElement('canvas'),ctx=layer.getContext('2d')
layer.width=320;layer.height=192
const frame=createFrame(320,192),pixels=ctx.createImageData(320,192)
let owner,active=[]
export function burst(b,key,o=b){
 if(owner!==b){owner=b;active=[]}
 const fx=createFx(styles[key],{x:160,y:144,flip:Math.cos(b.aim)<0,seed:b.t+7})
 active.push({fx,key,o,t:b.t})
 if(active.length>10)active.shift()
}
export function paint(c,b,pos){
 if(owner!==b)return
 c.save();c.imageSmoothingEnabled=false;c.globalAlpha=.86
 for(let a of active){
  c.globalAlpha=a.key==='morph'?.24:a.key==='summon'?.44:.8
  const {fx,key,o}=a,[x,y,u]=pos(o),r=u*(key==='hit'?.026:.035)
  fx.update((b.t-a.t)/60*(key==='slash'?1.65:1));a.t=b.t
  clearFrame(frame);fx.draw(frame,'back');fx.draw(frame,'front')
  composite(frame,pixels.data);ctx.putImageData(pixels,0,0)
  c.drawImage(layer,x-160*r-(key==='summon'?u:0),y-144*r-(key==='hit'?u*1.35:0)-(o===b&&key!=='summon'?u*(b.height||0):0),320*r,192*r)
 }
 c.restore();active=active.filter(a=>!a.fx.done())
}
