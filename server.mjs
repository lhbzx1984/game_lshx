import {createServer} from 'node:http'
import {DatabaseSync} from 'node:sqlite'
import {readFile,readdir} from 'node:fs/promises'
import {randomUUID} from 'node:crypto'
import {change,fresh} from './public/rules.mjs'
const db=new DatabaseSync(process.env.DB||'echo.db')
db.exec('CREATE TABLE IF NOT EXISTS saves(id TEXT PRIMARY KEY,data TEXT)')
const get=db.prepare('SELECT data FROM saves WHERE id=?'),put=db.prepare('INSERT OR REPLACE INTO saves VALUES(?,?)')
const port=Number(process.env.PORT||3789)
createServer(async(req,res)=>{
 try{
 let path=req.url.split('?')[0]
 if(path==='/api'){
 res.setHeader('Content-Type','application/json')
 res.setHeader('Cache-Control','no-store')
 let id=req.headers.cookie?.match(/(?:^|; )echo=([a-f0-9-]{36})/)?.[1],body=''
 for await(let chunk of req.setEncoding('utf8')){body+=chunk;if(body.length>130000)throw Error('请求过长')}
 let row=id&&get.get(id),s=row?JSON.parse(row.data):fresh()
 if(req.method==='POST'){
 if(!row||req.headers['content-type']!=='application/json'||req.headers['sec-fetch-site']==='cross-site')throw Error('请重新加载游戏')
 let a=JSON.parse(body)
 if(a.rev!==s.rev){res.statusCode=409;return res.end(JSON.stringify({error:'其他窗口更新了存档，请刷新'}))}
 change(s,a)
 }else if(req.method!=='GET')throw Error('请求无效')
 if(!row){id=randomUUID();res.setHeader('Set-Cookie','echo='+id+'; Path=/; Max-Age=31536000; SameSite=Strict; HttpOnly')}
 put.run(id,JSON.stringify(s));return res.end(JSON.stringify(s))
 }
 if(path==='/sounds'){
 const files=await readdir(new URL('./public/audio/',import.meta.url)).catch(()=>[])
 res.setHeader('Content-Type','application/json')
 return res.end(JSON.stringify(files.filter(n=>/^[a-z]+\.(mp3|wav)$/.test(n))))
 }
 if(path==='/')path='/index.html'
 if(!/^\/(index\.html|effects\.mjs|sound\.mjs|audio\/[a-z]+\.(mp3|wav)|pfx\/(core|fx\/[a-z]+)\/[a-z_-]+\.js|style\.css|game\.mjs|view\.mjs|rules\.mjs|art\/\d+\.jpg|samples\/[a-z]+\.wav|art\/(jump|mio|spirits|wings|pack|ruin|abyss|guards|lords|forms|action|hero|boss|props|horizon|dusk|motion|beast|pets|grave|ground)\.png)$/.test(path)){res.writeHead(404);return res.end()}
 const data=await readFile(new URL('./public'+path,import.meta.url))
 res.setHeader('Content-Type',({wav:'audio/wav',mp3:'audio/mpeg',js:'text/javascript',html:'text/html; charset=utf-8',css:'text/css',mjs:'text/javascript',png:'image/png',jpg:path==='/art/2.jpg'?'image/png':'image/jpeg'})[path.split('.').pop()])
 res.end(data)
 }catch(e){res.writeHead(400);res.end(JSON.stringify({error:e.message}))}
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port))


