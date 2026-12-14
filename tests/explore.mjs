import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-unsafe-swiftshader']})
try{
 const errors=[]
 const page=await browser.newPage({viewport:{width:1200,height:750}})
 page.on('console',m=>{if(m.type()==='error'){console.log(m.text());errors.push(m.text())}})
 page.on('pageerror',e=>{console.log(e.message);errors.push(e.message)})
 const snap=async name=>page.screenshot({path:'/tmp/ra-'+name+'.jpg',quality:89})
 await page.goto(new URL('../DriveRA.html',import.meta.url).href)
 await page.click('#fly')
 await snap('select')
 await page.click('#start')
 await page.waitForSelector('#flight')
 await snap('pits')
 for(const [where,name] of [['overview','whole'],['5','five'],['12','canada'],['14','entry']]){
   await page.selectOption('#jump',where)
   await page.waitForTimeout(300)
   await snap(name)
 }
 const before=await page.getAttribute('#pointer','transform')
 await page.keyboard.down('w');await page.keyboard.down('e')
 await page.mouse.move(530,450);await page.mouse.down();await page.mouse.move(610,490,{steps:3});await page.mouse.up()
 await page.keyboard.up('w');await page.keyboard.up('e')
 assert.notEqual(await page.getAttribute('#pointer','transform'),before)
 await page.keyboard.press('h');await page.waitForSelector('#flight.clean')
 await page.keyboard.press('Escape')
 await page.click('#trial')
 await page.click('#start')
 await page.waitForSelector('#hud')
 await page.keyboard.press('b')
 await page.waitForSelector('#pit[aria-pressed=true]')
 await page.click('#pit')
 await page.waitForSelector('#pit[aria-pressed=false]')
 assert.deepEqual(errors,[])
 console.log('Free flight controls, landmarks, return to driving and pit request passed')
}finally{await browser.close()}
