import {chromium,expect} from '@playwright/test';
import {makeDays} from '../data/trip.js';
const base=process.env.TOKYO_BASE_URL||'http://127.0.0.1:8790';
const browser=await chromium.launch({channel:'chrome',headless:true});
const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
try{
 await page.goto(base+'/ginza/');
 const old=makeDays('kinshicho');old[2].stops.find(s=>s.id==='d3-aka').time='18:30';old[2].stops.find(s=>s.id==='d3-aka').done=true;
 await page.evaluate(days=>{const prefix='tokyofamily:ginza:v1:';localStorage.setItem(prefix+'days',JSON.stringify(days));localStorage.removeItem(prefix+'planRevision');localStorage.removeItem(prefix+'familyMealsRevision');localStorage.setItem(prefix+'checks','{"0":true}');localStorage.setItem(prefix+'expenses','[{"id":"saved-expense","day":"d3","label":"보존한 식비","category":"식사","amount":1000,"currency":"JPY"}]');},old);
 await page.reload();await page.locator('[data-day="d3"]').click();
 await expect(page.locator('#stop-d3-aka')).toContainText('도요스점');await expect(page.locator('#stop-d3-aka')).toContainText('18:30');await expect(page.locator('#stop-d3-aka')).toHaveClass(/done/);
 await expect(page.locator('#stop-d3-dinner')).toContainText('버바검프');await expect(page.locator('.timeline')).not.toContainText('코테가에시');
 await page.locator('[data-action="detail"][data-id="d3-aka"]').click();await expect(page.locator('#detail')).toContainText('豊洲2丁目4-9');await expect(page.locator('#detail a[href="https://stores.akachan.jp/275"]')).toHaveCount(2);await page.locator('#detail [data-action="close"]').click();
 await page.locator('[data-nav="map"]').click();await expect(page.locator('.korean-map-label')).not.toHaveCount(0);await expect(page.locator('#korean-google-map')).toHaveAttribute('href',/hl=ko/);await expect(page.locator('.map-place-list')).toContainText('아카짱혼포 도요스점');
 await page.locator('.map-place-row[data-id="d3-aka"]').click();await expect(page.locator('#korean-google-map')).toHaveAttribute('href',/hl=ko/);
 await page.locator('[data-action="fit"]').click();await page.waitForTimeout(300);await page.screenshot({path:'.screenshots/toyosu-korean-mobile.png'});
 for(const width of [320,390]){await page.setViewportSize({width,height:844});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();}
 await page.locator('[data-nav="food"]').click();await expect(page.locator('.food-grid')).toContainText('버바검프');await expect(page.locator('.food-grid')).not.toContainText('고테가에시');
 await page.locator('[data-nav="prep"]').click();await expect(page.locator('[data-check="0"]')).toBeChecked();
 await page.locator('[data-nav="budget"]').click();await expect(page.locator('.expense-row')).toContainText('보존한 식비');
 await page.evaluate(()=>navigator.serviceWorker.ready);await page.reload();await context.setOffline(true);await page.reload();await expect(page.locator('#app')).toContainText('도요스점');await context.setOffline(false);
 expect(errors).toEqual([]);console.log('PASS Toyosu migration, route UI, Korean labels and links, saved checks/expenses, mobile widths and offline reload');
}finally{await browser.close();}

