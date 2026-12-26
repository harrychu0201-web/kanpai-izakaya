import {build} from 'esbuild'
import fs from 'node:fs'
const art={}
for(const name of fs.readdirSync('art').sort()) art[name.split('.')[0]]='data:image/webp;base64,'+fs.readFileSync('art/'+name).toString('base64')
const {outputFiles}=await build({entryPoints:['main.js'],bundle:true,minify:true,write:false,format:'iife',legalComments:'inline'})
const sound=fs.readFileSync('../after-hours/sound.js','utf8').replace("document.querySelector('button')","document.querySelector('#sound')")
const js='const art='+JSON.stringify(art)+';\n'+sound+';\n'+outputFiles[0].text.replace(/[ \t]+$/gm,"")
fs.writeFileSync('walk.html',fs.readFileSync('page.html','utf8').replace('<!--app-->',()=>'<script>'+js+'</script>\n<!-- '+fs.readFileSync('LICENSE-three.txt','utf8')+' -->'))
