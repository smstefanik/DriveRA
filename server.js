import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
const mime = {webmanifest:'application/manifest+json',html:'text/html', js:'text/javascript', css:'text/css',jpg:'image/jpeg',png:'image/png',woff2:'font/woff2'}
createServer(async (req,res)=>{
  const file = req.url.split('?')[0].slice(1) || 'index.html'
  try {
    if(!/^(index\.html|offline\.js|manifest\.webmanifest|drive\.js|style\.css|assets\/[\w.-]+)$/.test(file)) throw Error()
    const data = await readFile(file)
    res.writeHead(200,{'Content-Type':mime[file.split('.').pop()]||'text/plain','Cache-Control':'no-cache'})
    res.end(data)
  } catch { res.writeHead(404).end() }
}).listen(Number(process.env.PORT||8181),process.env.HOST||'127.0.0.1',()=>console.log('DriveRA ready'))
