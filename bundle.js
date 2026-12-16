import {readFileSync,writeFileSync} from 'node:fs'
import {buildSync} from 'esbuild'
buildSync({entryPoints:['src/game.js'],bundle:true,target:'es2022',minify:true,outfile:'drive.js'})
const read=file=>readFileSync(file,'utf8')
const css=read('style.css').replace(/url\((assets\/[^)]+)\)/g,(_,file)=>{
 const mime=file.endsWith('.jpg')?'image/jpeg':file.endsWith('.png')?'image/png':'font/woff2'
 return 'url(data:'+mime+';base64,'+readFileSync(file).toString('base64')+')'
})
const credits=read('assets/Barlow-LICENSE.txt')+'\n'+read('assets/Three-LICENSE.txt')
const html=read('index.html')
 .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+css+'</style>')
 .replace('<script src="drive.js"></script>',()=>'<script>'+read('drive.js').replace(/<\/script/gi,'<\\/script')+'</script>\n<!--\n'+credits+'\n-->')
writeFileSync('DriveRA.html',html)
