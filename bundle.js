import {createHash} from 'node:crypto'
import {readFileSync,writeFileSync} from 'node:fs'
import {buildSync} from 'esbuild'
buildSync({entryPoints:['src/game.js'],bundle:true,target:'es2022',minify:true,outfile:'drive.js',
 define:{BUILD_TIME:JSON.stringify(new Date().toISOString())}})
const read=file=>readFileSync(file,'utf8')
const css=read('style.css').replace(/url\((assets\/[^)]+)\)/g,(_,file)=>{
 const mime=file.endsWith('.jpg')?'image/jpeg':file.endsWith('.png')?'image/png':'font/woff2'
 return 'url(data:'+mime+';base64,'+readFileSync(file).toString('base64')+')'
})
const credits=read('assets/Barlow-LICENSE.txt')+'\n'+read('assets/Three-LICENSE.txt')
const html=read('index.html')
 .replace(/<link rel="(?:manifest|apple-touch-icon)".*\n/g,'')
 .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+css+'</style>')
 .replace('<script src="drive.js"></script>',()=>'<script>'+read('drive.js').replace(/<\/script/gi,'<\\/script')+'</script>\n<!--\n'+credits+'\n-->')
writeFileSync('DriveRA.html',html)

const files=[...new Set(['index.html','drive.js','style.css','manifest.webmanifest',
 'assets/icon-192.png','assets/icon-512.png',...Array.from(read('style.css').matchAll(/url\((assets\/[^)]+)\)/g),m=>m[1])])]
const hash=createHash('sha256')
for(const file of files)hash.update(readFileSync(file))
writeFileSync('offline.js',read('src/offline.js').replace('BUILD_HASH',hash.digest('hex')).replace('BUILD_FILES',JSON.stringify(files)))
