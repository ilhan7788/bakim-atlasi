import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']})
const base=process.env.TEST_BASE||'http://127.0.0.1:3000'
const page=await browser.newPage({viewport:{width:1440,height:1000}})
const errors=[]
page.on('pageerror',e=>errors.push(e.message))
page.on('console',m=>{if(m.type()==='error'||m.text().includes('Hydration'))errors.push(page.url()+': '+m.text())})
try{
 await page.goto(base+'/',{waitUntil:'networkidle'})
 assert.equal(await page.locator('.product-card').count(),8)
 await page.locator('.product-card .favorite').first().click()
 await page.goto(base+'/favorites',{waitUntil:'networkidle'})
 assert.equal(await page.locator('.product-card').count(),1)
 await page.goto(base+'/search?q=serum',{waitUntil:'networkidle'})
 assert.ok(await page.locator('.product-card').count()>0)
 await page.locator('.product-card a').first().click()
 await page.waitForURL('**/product/**')
 await page.getByRole('button',{name:'Sepete ekle',exact:true}).first().click()
 await page.locator('.drawer').waitFor()
 await page.getByRole('link',{name:'Sepete git'}).click()
 await page.waitForURL('**/cart')
 assert.equal(await page.locator('.cart-item').count(),1)
 await page.reload({waitUntil:'networkidle'})
 assert.equal(await page.locator('.cart-item').count(),1)
 await page.getByRole('link',{name:'Ödemeye geç'}).click()
 await page.waitForURL('**/login**')
 await page.getByRole('button',{name:'Giriş yap',exact:true}).last().click()
 assert.ok((await page.locator('.error-text').count())>0)
 for(const width of [390,820,1440]){
   await page.setViewportSize({width,height:900})
   await page.goto(base+'/',{waitUntil:'networkidle'})
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'overflow '+width)
   if(process.env.SCREENSHOTS)await page.screenshot({path:process.env.SCREENSHOTS+'/viewport-'+width+'.png',fullPage:true})
 }
 // Verify public SSR output contains catalog content before JS is enabled.
 const response=await fetch(base+'/category/cilt')
 assert.ok((await response.text()).includes('Luma Lab Yüz Temizleme Jeli'))
 assert.equal(errors.length,0,errors.join('\n'))
 console.log('PASS home, favorites persistence, search, detail, cart persistence, auth guard, form validation, SSR, mobile/tablet/desktop, browser errors')
} finally {await browser.close()}
