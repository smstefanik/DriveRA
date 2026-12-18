import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'

const executablePath=process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const browser=await chromium.launch({executablePath,headless:true,args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1100,height:650}})
 page.setDefaultTimeout(45000)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.log(m.text())}})
 await page.goto(pathToFileURL('DriveRA.html').href)
 await page.selectOption('#venue','brookfield')
 assert.equal(await page.textContent('#start span'),'Start Free Drive')
 await page.screenshot({path:'/tmp/brookfield-menu.jpg'})
 await page.click('#start')
 await page.waitForSelector('#hud')
 for(const id of ['pit','lap','placeBox','lights','center'])assert.equal(await page.isVisible('#'+id),false)
 await page.waitForSelector('#here')
 assert.equal(await page.locator('#streetMap circle').count(),4)
 const start=await page.getAttribute('#here','transform')
 await page.screenshot({path:'/tmp/brookfield.jpg'})
 await page.keyboard.down('s')
 await page.waitForFunction(()=>document.querySelector('#gear').textContent==='R')
 await page.waitForFunction(start=>document.querySelector('#here').getAttribute('transform')!==start,start)
 // Reverse past the garage onto the lawn.
 await page.waitForFunction(()=>parseFloat(document.querySelector('#here').getAttribute('transform').slice(10))> -281)
 await page.keyboard.up('s')
 await page.keyboard.press('c')
 await page.screenshot({path:'/tmp/brookfield-seat.jpg'})
 await page.keyboard.press('Escape')
 await page.getByText('Crestview Circle · Free Drive',{exact:true}).waitFor()
 await page.getByText('Restart',{exact:true}).click()
 await page.waitForFunction(start=>document.querySelector('#here')?.getAttribute('transform')===start,start)
 await page.keyboard.press('Escape')
 await page.getByText('Main menu',{exact:true}).click()
 await page.selectOption('#venue','cinema')
 await page.click('#start')
 await page.waitForSelector('#hud')
 assert.equal(await page.isVisible('#map'),false)
 assert.equal(await page.locator('#streetMap').count(),0)
 assert.deepEqual(errors,[])
}finally{await browser.close()}
