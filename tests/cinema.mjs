import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'

const executablePath=process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const browser=await chromium.launch({executablePath,headless:true,args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1100,height:650}})
 page.setDefaultTimeout(15000)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.log(m.text())}})
 await page.goto(pathToFileURL('DriveRA.html').href)
 await page.selectOption('#venue','cinema')
 await page.screenshot({path:'/tmp/cinema-menu.jpg'})
 await page.click('#start')
 await page.waitForSelector('#hud')
 for(const id of ['pit','map','lap','placeBox','lights','center'])assert.equal(await page.isVisible('#'+id),false)
 await page.screenshot({path:'/tmp/cinema.jpg'})
 await page.keyboard.down('s')
 await page.waitForFunction(()=>document.querySelector('#gear').textContent==='R')
 await page.keyboard.up('s')
 await page.keyboard.press('c')
 await page.screenshot({path:'/tmp/cinema-seat.jpg'})
 await page.keyboard.press('Escape')
 await page.getByText('Main menu',{exact:true}).click()
 await page.selectOption('#venue','road')
 await page.click('#trial')
 await page.click('#start')
 await page.waitForSelector('#lap')
 assert.ok(await page.isVisible('#pit'))
 assert.deepEqual(errors,[])
}finally{await browser.close()}
