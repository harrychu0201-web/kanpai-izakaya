// 打包打烊後的店：程式、貼圖、烘好的場景 → img/afterhours-<hash>.js，並更新 afterhours.html 的檔名。
// 用法：node build.mjs /path/to/node_modules（裡面要有 three@0.170、fflate、esbuild）
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import {createRequire} from 'node:module'
process.chdir(import.meta.dirname)
const NM=path.resolve(process.argv[2]||'/tmp/build/node_modules'),{build}=createRequire(NM+'/')('esbuild')
const art={},b64=f=>fs.readFileSync('data/'+f).toString('base64'),read=f=>fs.readFileSync(f,'utf8')
for(const f of fs.readdirSync('data').sort())if(f.endsWith('.webp'))art[f.split('.')[0]]='data:image/webp;base64,'+b64(f)
const {outputFiles}=await build({entryPoints:['src.js'],bundle:true,minify:true,write:false,format:'iife',legalComments:'none',target:'es2020',nodePaths:[NM]})
const js='/* three.js (MIT)、fflate (MIT)，授權見 dev/afterhours/LICENSE-three.txt */\n(()=>{const data={scene:'+read('data/scene.json')+',art:'+JSON.stringify(art)+',lut:"'+b64('lut.bin')+'",bin:"'+b64('scene.bin.gz')+'",sound:{talk1:"'+b64('talk1.mp3')+'",talk2:"'+b64('talk2.mp3')+'"}};\n'+read('sound.js')+';\n'+outputFiles[0].text+'})()\n'
const name='afterhours-'+crypto.createHash('sha1').update(js).digest('hex').slice(0,8)+'.js',page=read('afterhours.html'),old=page.match(/afterhours-[0-9a-f]{8}\.js/)[0]
// 上一版留著：瀏覽器可能還快取著舊的 afterhours.html
for(const f of fs.readdirSync('../../img'))if(/^afterhours-[0-9a-f]{8}\.js$/.test(f)&&f!==old&&f!==name)fs.unlinkSync('../../img/'+f)
fs.writeFileSync('../../img/'+name,js);fs.writeFileSync('afterhours.html',page.replaceAll(old,name))
console.log(name,(js.length/1e6).toFixed(2)+' MB')
