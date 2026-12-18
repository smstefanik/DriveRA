import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {bays} from '../src/brookfield.js'

const executablePath=process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const browser=await chromium.launch({executablePath,headless:true,args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1100,height:650}})
 page.setDefaultTimeout(45000)
 const errors=[]
 page.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
 await page.goto(new URL('../DriveRA.html',import.meta.url).href)
 await page.selectOption('#venue','brookfield')
 for(const {id,spawn} of bays){
   await page.click('#garageBtn')
   await page.click('[data-id='+id+']')
   await page.click('#chooseCar')
   await page.click('#start')
   await page.waitForSelector('#here')
   const start=await page.getAttribute('#here','transform')
   assert.ok(start.startsWith('translate('+spawn.x+' '+spawn.z+')'))
   const snap=label=>page.screenshot({path:'/tmp/brookfield-'+id+'-'+label+'.jpg'})
   await page.waitForTimeout(2500)
   await snap('chase')
   await page.keyboard.press('c')
   await page.keyboard.press('c')
   await snap('cockpit')
   await page.keyboard.press('c')
   const key=id==='atlas'?'s':'w'
   await page.keyboard.down(key)
   await page.waitForFunction(z=>parseFloat(document.querySelector('#here').getAttribute('transform').split(' ')[1])>z+8,spawn.z)
   await page.keyboard.up(key)
   await snap('exit')
   await page.keyboard.press('Escape')
   await page.getByText('Restart',{exact:true}).click()
   await page.waitForFunction(start=>document.querySelector('#here')?.getAttribute('transform')===start,start)
   await page.keyboard.press('Escape')
   await page.getByText('Main menu',{exact:true}).click()
 }
 assert.deepEqual(errors,[])
}finally{await browser.close()}
