import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'

const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage()
 await page.goto(pathToFileURL('DriveRA.html').href)
 const field=page.getByLabel('Leaderboard initials')
 const choose=async id=>{
   await page.click('#garageBtn')
   await page.click('#carOptions [data-id="'+id+'"]')
   await page.click('#chooseCar')
 }
 for(const [width,height] of [[390,844],[844,390],[1080,608],[1440,900]]){
   await page.setViewportSize({width,height})
   await field.click({timeout:2000})
   await page.keyboard.press('Enter')
   assert.ok(await page.isVisible('#menu'))
   await page.screenshot({path:'/tmp/initials-'+width+'.jpg'})
 }
 assert.equal(await field.getAttribute('placeholder'),'PIA')
 await field.pressSequentially('max')
 await page.reload()
 assert.equal(await field.inputValue(),'MAX')
 await choose('redbull')
 assert.equal(await field.getAttribute('placeholder'),'VER')
 assert.equal(await field.inputValue(),'')
 await choose('passat')
 assert.equal(await field.getAttribute('placeholder'),'STE')
 await choose('formula')
 assert.equal(await field.inputValue(),'MAX')
 await field.fill('')
 await page.reload()
 assert.equal(await field.inputValue(),'')
 await field.fill('ver')
 await page.click('#start')
 await page.waitForSelector('#tower .player')
 assert.equal(await page.innerText('#tower .player span'),'VER')
 assert.equal((await page.locator('#tower span').allTextContents()).filter(c=>c==='VER').length,2)
 console.log('Menu layouts, per-car initials, reload, reset and duplicate codes passed')
}finally{await browser.close()}
