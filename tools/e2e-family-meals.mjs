import {chromium,expect} from '@playwright/test';
import {makeDays,upgradeConfirmedTrip,upgradeToyosuPlan} from '../data/trip.js';
const base=(process.env.TOKYO_BASE_URL||'http://127.0.0.1:8790').replace(/\/$/,'');
const browser=await chromium.launch({channel:'chrome',headless:true});
const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
const date=async id=>page.locator(`[data-day="${id}"]`).click(),nav=async id=>page.locator(`[data-nav="${id}"]`).click();
try{
 await page.goto(base+'/ginza/');
 const old=upgradeConfirmedTrip(upgradeToyosuPlan(makeDays('kinshicho')),'ginza');old[0].stops.find(s=>s.id==='d1-meal').done=true;
 old[1].stops.push({id:'our-note',placeId:'omotesando',time:'14:50',stay:5,mode:'walk',note:'보존할 가족 일정',cancelled:true});
 await page.evaluate(days=>{const p='tokyofamily:ginza:v1:';localStorage.setItem(p+'days',JSON.stringify(days));localStorage.setItem(p+'confirmedTripRevision','1');localStorage.setItem(p+'planRevision','2');localStorage.removeItem(p+'familyMealsRevision');localStorage.setItem(p+'checks','{"0":true}');localStorage.setItem(p+'expenses','[{"id":"keep-expense","day":"d3","label":"보존 식비","category":"식사","amount":1000,"currency":"JPY"}]');},old);
 await page.reload();await date('d1');await expect(page.locator('#stop-d1-meal')).toContainText('빈쵸');await expect(page.locator('#stop-d1-meal')).toHaveClass(/done/);
 expect(await page.locator('.stop').evaluateAll(es=>es.map(e=>e.id))).toEqual(['stop-d1-icn','stop-d1-nrt','stop-d1-checkin','stop-d1-kami','stop-d1-naka','stop-d1-senso','stop-d1-meal','stop-d1-sola','stop-d1-sky','stop-d1-end']);
 await date('d2');await expect(page.locator('#stop-d2-lunch')).toContainText('빌즈');await expect(page.locator('#stop-d2-lunch')).toContainText('12:00');await expect(page.locator('#stop-d2-rest')).toContainText('14:00');await expect(page.locator('#stop-d2-sky')).toContainText('16:30');
 await date('d3');await expect(page.locator('#stop-d3-dinner')).toContainText('18:00');await expect(page.locator('#stop-d3-dinner')).toContainText('버바검프');await expect(page.locator('#stop-d3-aka')).toContainText('19:30');
 const order=await page.locator('.stop').evaluateAll(es=>es.map(e=>e.id));expect(order.indexOf('stop-d3-dinner')).toBeLessThan(order.indexOf('stop-d3-aka'));
 await page.screenshot({path:'.screenshots/family-day3-mobile.png',fullPage:true});
 await nav('map');await expect(page.locator('.map-place-list')).toContainText('버바검프');await page.locator('.map-place-row[data-id="d3-dinner"]').click();await expect(page.locator('.selected-map-place')).toContainText('버바검프');
 await page.locator('.selected-map-place [data-action="detail"]').click();await expect(page.locator('#detail')).toContainText('키즈체어');await expect(page.locator('#detail .detail-links a.primary')).toHaveAttribute('href',/google.com\/maps\/search/);await expect(page.locator('#detail .detail-links a.primary')).toHaveAttribute('href',/query=%E3%83%90/);await page.locator('#detail [data-action="close"]').click();
 await nav('food');await date('all');await expect(page.locator('.food-card')).toHaveCount(6);await expect(page.locator('.food-grid')).not.toContainText('이마한');await expect(page.locator('.food-grid')).not.toContainText('장가라');
 await expect(page.locator('.food-grid')).not.toContainText('중식');await expect(page.locator('.food-grid a[href*="google.com/maps/search"]')).toHaveCount(6);
 for(const c of await page.locator('.food-card .rating').allTextContents()){expect(c).toContain('Google 재게시 참고');expect(Number(c.match(/★ ([\d.]+)/)[1])).toBeGreaterThanOrEqual(4);}
 await page.screenshot({path:'.screenshots/family-food-mobile.png',fullPage:true});
 await nav('prep');await expect(page.locator('[data-check="0"]')).toBeChecked();await nav('budget');await expect(page.locator('.expense-row')).toContainText('보존 식비');
 const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('tokyofamily:ginza:v1:days')));expect(saved[1].stops.some(s=>s.id==='our-note'&&s.cancelled)).toBeTruthy();expect(await page.evaluate(()=>localStorage.getItem('tokyofamily:ginza:v1:daysBeforeFamilyMeals'))).toBeTruthy();
 for(const width of [320,390,1440]){await page.setViewportSize({width,height:900});for(const v of ['itinerary','map','food','budget','prep']){await nav(v);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();}}
 await nav('itinerary');await date('d4');await expect(page.locator('#stop-d4-nrt')).toContainText('16:00');await expect(page.locator('#stop-d4-lunch')).toContainText('케이테이');
 await page.evaluate(()=>navigator.serviceWorker.ready);await page.reload();await context.setOffline(true);await page.reload();await nav('food');await date('all');await expect(page.locator('.food-card')).toHaveCount(6);await context.setOffline(false);
 expect(errors).toEqual([]);console.log('PASS six sourced 4+ non-Chinese meals, migration + backup, dinner-before-shopping, map and Japanese Google links, budget/check retention, mobile/desktop and offline');
}finally{await browser.close();}
