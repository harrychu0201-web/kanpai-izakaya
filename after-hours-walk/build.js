// 把程式、貼圖、烘好的場景打包成單一 walk.html
import {build} from 'esbuild'
import fs from 'node:fs'
const art={},b64=f=>fs.readFileSync(f).toString('base64')
for(const f of fs.readdirSync('data').sort())if(f.endsWith('.webp'))art[f.split('.')[0]]='data:image/webp;base64,'+b64('data/'+f)
art.elder='data:image/webp;base64,'+b64('art/elder.webp')
const {outputFiles}=await build({entryPoints:['main.js'],bundle:true,minify:true,write:false,format:'iife',legalComments:'inline',target:'es2020'})
const sound=fs.readFileSync('../after-hours/sound.js','utf8').replace("document.querySelector('button')","document.querySelector('#sound')")
const js='const data={scene:'+fs.readFileSync('data/scene.json','utf8')+',art:'+JSON.stringify(art)+',lut:"'+b64('data/lut.bin')+'",bin:"'+b64('data/scene.bin.gz')+'"};\n'+sound+';\n'+outputFiles[0].text.replace(/[ \t]+$/gm,'')
fs.writeFileSync('walk.html',fs.readFileSync('page.html','utf8').replace('<!--app-->',()=>'<script>'+js+'</script>\n<!-- '+fs.readFileSync('LICENSE-three.txt','utf8')+' -->'))
console.log('walk.html',(fs.statSync('walk.html').size/1e6).toFixed(2)+' MB')
