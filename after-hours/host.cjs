// One ephemeral table per process. No dependencies, external services or stored accounts.
const http=require('node:http'),fs=require('node:fs'),os=require('node:os')
const {randomUUID}=require('node:crypto')
const moveTable=require('./table.js')
const base='/table/'+randomUUID()+'/'
const files=['index.html','scene.js','sound.js','table.js','play.js','room.png','friend.webp','skewer.webp']
const types={html:'text/html; charset=utf-8',js:'text/javascript',png:'image/png',webp:'image/webp'}
const seats=new Map()
let origin=0, line=0
function send(res,data){res.write('data: '+JSON.stringify(data)+'\n\n')}
function sync(event){
  for(const [id,{res}] of seats){
    const hands=[...seats.values()].map(s=>s.item)
    send(res,{self:[...seats.keys()].indexOf(id),hands,event})
  }
}
const server=http.createServer((req,res)=>{
  const fail=code=>{res.writeHead(code);res.end()}
  res.setHeader('Cache-Control','no-store')
  res.setHeader('Referrer-Policy','no-referrer')
  if(!req.url.startsWith(base))return fail(404)
  const file=req.url.slice(base.length)||'index.html'
  if(file==='events' && req.method==='GET'){
    res.writeHead(200,{'Content-Type':'text/event-stream','Connection':'keep-alive'})
    if(seats.size>=2){send(res,{full:true});return res.end()}
    const id=randomUUID()
    if(!seats.size){origin=Date.now();line=0;seats.eatingUntil=0}
    seats.set(id,{res,item:null,ready:0})
    send(res,{key:id,age:(Date.now()-origin)/1000})
    sync()
    const pulse=setInterval(()=>res.write(': ping\n\n'),10000)
    res.on('close',()=>{clearInterval(pulse);seats.delete(id);sync()})
    return
  }
  if(file==='move' && req.method==='POST'){
    const id=req.headers['x-seat'],action=req.headers['x-move']
    if(!seats.has(id))return fail(403)
    const event=moveTable(seats,id,action)
    if(!event)return fail(409)
    if(action==="talk")event.line=line++
    sync({...event,id:[...seats.keys()].indexOf(id)})
    return fail(204)
  }
  if(req.method!=='GET'||!files.includes(file))return fail(404)
  res.setHeader('Content-Type',types[file.split('.').pop()])
  let data=fs.readFileSync(__dirname+'/'+file)
  if(file==='index.html')data=data.toString().replace('<html ','<html data-room="yes" ')
  res.end(data)
})
const lan=process.argv.includes('--lan')
server.listen(Number(process.env.PORT||8787),lan?'0.0.0.0':'127.0.0.1',()=>{
  const hosts=['127.0.0.1']
  if(lan)for(const net of Object.values(os.networkInterfaces()).flat())
    if(net.family==='IPv4'&&!net.internal)hosts.push(net.address)
  for(const host of hosts)console.log('http://'+host+':'+server.address().port+base)
})
