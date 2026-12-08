// Walks every screen at five phone sizes, looking for things off-screen, text wider than its box,
// and cards squeezed shorter than their contents (the bug that pushed the patrol timer out of its card).
// Usage: node layout.js [width]   Screenshots: out/shots/layout-<width>-<screen>.png
const { open, shot, check, finish, withStorage } = require('./lib');
const SIZES = [[320, 568], [360, 740], [375, 667], [390, 844], [430, 932]];
const probe = () => {
  const W = innerWidth, bad = [], nm = e => (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.split(' ')[0] : '') || e.tagName;
  if (document.documentElement.scrollWidth > W) bad.push('page scrolls sideways');
  for (const el of document.querySelectorAll('.view:not([hidden]) *')) {
    if (el.closest('.crawl-wrap, svg, canvas, [hidden]')) continue;
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
    const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none' || cs.display === 'inline') continue;
    if (r.right > W + 1 || r.left < -1) bad.push(nm(el) + ' off-screen');
    else if (el.scrollWidth > el.clientWidth + 1 && cs.overflowX === 'visible' && !el.matches('.blade-scale span, .blade-scale')) bad.push(nm(el) + ' text wider than its box');
    if (el.matches('.panel, .tile, .relic') && el.scrollHeight > el.clientHeight + 2) bad.push(nm(el) + ' shorter than its contents (' + el.clientHeight + ' < ' + el.scrollHeight + ')');
  }
  return [...new Set(bad)];
};
(async () => {
  for (const [w, h] of SIZES) {
    if (process.argv[2] && +process.argv[2] !== w) continue;
    const { browser, page, errors } = await open('test3d.html', { w, h, wait: 900, setup: withStorage({ finds: { glassfall: 3, lumera: 1, duneholm: 2, ecumen: 1, tidewell: 2 } }) });
    const look = async (screen) => { const bad = await page.evaluate(probe); await page.screenshot({ path: shot('layout-' + w + '-' + screen + '.png') }); check(w + 'px ' + screen, !bad.length, bad.join('; ')); };
    await look('home');
    await page.click('#archBtn'); await page.waitForTimeout(1800); await look('archive'); await page.click('#archBack');
    await page.click('#goBtn'); await page.waitForTimeout(1200); await look('jump');
    await page.evaluate(() => { const T = window.__t; T.setWorld(T.WORLDS.find(x => x.id === 'tidewell')); T.start(); }); await page.waitForTimeout(2500); await look('mission');
    await page.waitForSelector('#debrief:not([hidden])', { timeout: 40000 }); await page.waitForTimeout(400); await look('debrief');
    check(w + 'px no errors', !errors.length, errors.slice(0, 3).join('; '));
    await browser.close();
  }
  finish();
})();
