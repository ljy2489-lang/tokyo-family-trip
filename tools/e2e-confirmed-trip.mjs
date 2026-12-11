import {chromium,expect} from '@playwright/test';
import {makeDays} from '../data/trip.js';
const browser=await chromium.launch({channel:'chrome',headless:true});
const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
const base=process.env.TOKYO_BASE_URL||'http://127.0.0.1:8790';
try{
 await page.goto(base+'/ginza/');
 const old=makeDays('ginza');old[0].stops.find(s=>s.id==='d1-nrt').time='12:05';old[0].stops.find(s=>s.id==='d1-icn').placeId='incheon';old[3].stops=[{id:'d4-checkout',placeId:'hotel',time:'06:10',stay:10,mode:'walk',note:'이전 퇴실'},{id:'d4-nrt',placeId:'narita3',time:'08:00',stay:60,mode:'van',note:'이전 공항 시간'},{id:'d4-icn',placeId:'incheon',time:'14:15',stay:0,mode:'flight',note:'이전 항공편'},{id:'family-custom',placeId:'ginza',time:'13:30',stay:15,mode:'walk',note:'가족 메모',done:true}];
 await page.evaluate(days=>{const p='tokyofamily:ginza:v1:';localStorage.setItem(p+'days',JSON.stringify(days));localStorage.removeItem(p+'confirmedTripRevision');localStorage.setItem(p+'checks','{"0":true}');},old);await page.reload();
 await page.locator('.flight-card summary').click();await expect(page.locator('.flight-card')).toContainText('RF322');await expect(page.locator('.flight-card')).toContainText('09:45');await expect(page.locator('.flight-card')).toContainText('18:55');await expect(page.locator('.flight-card')).toContainText('금연 스탠더드 더블룸 3개');
 await page.locator('[data-day="d4"]').click();await expect(page.locator('#stop-d4-wake')).toContainText('호텔 조식');await expect(page.locator('#stop-d4-checkout')).toContainText('11:00');await expect(page.locator('#stop-d4-lunch')).toContainText('케이테이');await expect(page.locator('#stop-d4-bags')).toContainText('14:00');await expect(page.locator('#stop-d4-nrt')).toContainText('16:00');await expect(page.locator('#stop-d4-icn')).toContainText('21:30');await expect(page.locator('#stop-d4-icn')).toContainText('청주');await expect(page.locator('#stop-family-custom')).toHaveClass(/done/);await expect(page.locator('.timeline')).not.toContainText('06:10');
 await page.screenshot({path:'.screenshots/confirmed-day4-mobile.png',fullPage:true});
 await page.locator('[data-nav="map"]').click();await expect(page.locator('.map-place-list')).not.toContainText('청주');await page.locator('#airport-route').check();await expect(page.locator('.map-place-list')).toContainText('나리타 T3');
 await page.locator('[data-nav="itinerary"]').click();await page.locator('[data-day="d3"]').click();await expect(page.locator('#stop-d3-breakfast')).toContainText('호텔 조식');await expect(page.locator('#stop-d3-brunch')).toContainText('11:00');await expect(page.locator('.timeline')).not.toContainText('케이테이');
 await page.locator('[data-nav="food"]').click();await page.locator('[data-day="all"]').click();await expect(page.locator('.food-card')).toHaveCount(5);await page.locator('[data-action="place"][data-id="keitei"]').first().click();await expect(page.locator('#detail')).toContainText('Tripadvisor 참고');await expect(page.locator('#detail')).toContainText('장점');await expect(page.locator('#detail')).toContainText('단점');await page.locator('#detail [data-action="close"]').click();
 await page.locator('[data-nav="prep"]').click();await expect(page.locator('[data-check="0"]')).toBeChecked();
 for(const width of [320,390]){await page.setViewportSize({width,height:844});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();}
 await page.evaluate(()=>navigator.serviceWorker.ready);await page.reload();await context.setOffline(true);await page.reload();await expect(page.locator('#app')).toContainText('청주국제공항');await context.setOffline(false);
 expect(errors).toEqual([]);console.log('PASS confirmed flights, saved-plan migration, hotel breakfast, day4 baggage + lunch + airport, review sources, mobile and offline');
}finally{await browser.close();}
