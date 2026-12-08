// One full patrol start to finish, the one-patrol lock, and the archive counts.
// Usage: node e2e.js [test3d.html|test2d.html]   (2D = the fallback used when WebGL or three.js is missing)
const { open, shot, check, finish } = require('./lib');
const name = process.argv[2] || 'test3d.html', is3d = name === 'test3d.html';
(async () => {
  const { browser, page, errors } = await open(name, { dpr: 1 });
  const st = () => page.evaluate(() => { const s = JSON.parse(localStorage.getItem('gbp.v1') || '{}'); return { sessions: (s.sessions || []).length, finds: s.finds || {} }; });
  check(name + ': WebGL ' + (is3d ? 'on' : 'off'), (await page.evaluate(() => document.body.classList.contains('gl'))) === is3d);

  await page.evaluate(() => window.__force = 'glassfall');                              // land on the Onyx world
  await page.click('#goBtn'); await page.waitForTimeout(1500); await page.click('#spinBtn'); await page.waitForTimeout(9500);
  check('spin lands on the chosen world', (await page.textContent('#jName')) === 'Mandavar');
  await page.click('#jBegin'); await page.waitForTimeout(3000);
  check('Onyx world gets the black saber', await page.evaluate(() => document.body.classList.contains('onyx')));
  if (is3d) await page.screenshot({ path: shot('e2e-mission.png') });
  await page.waitForSelector('#debrief:not([hidden])', { timeout: 40000 });
  check('debrief shows the relic', /RELIC RECOVERED · MANDAVAR/.test((await page.textContent('#dRelic')).replace(/\s+/g, ' ')));
  let s = await st();
  check('patrol saved once', s.sessions === 1 && s.finds.glassfall === 1, JSON.stringify(s));

  await page.click('#homeBtn'); await page.waitForTimeout(500);
  check('Ignite is locked after the patrol', await page.evaluate(() => document.getElementById('goBtn').classList.contains('locked')));
  await page.click('#goBtn', { force: true }); await page.waitForTimeout(800);
  check('locked Ignite does not open the jump screen', !(await page.isVisible('#spinBtn')));
  await page.reload(); await page.waitForTimeout(800);
  await page.evaluate(() => { const d = JSON.parse(localStorage.getItem('gbp.v1')); d.finds = { glassfall: 3, lumera: 1, duneholm: 2 }; localStorage.setItem('gbp.v1', JSON.stringify(d)); });
  await page.reload(); await page.waitForTimeout(800);
  await page.click('#archBtn'); await page.waitForTimeout(2500);
  const q = await page.$$eval('#archGrid .qty', e => e.map(x => x.textContent));
  check('archive shows repeat counts', q.join() === '×2,×3', q.join());
  if (is3d) await page.screenshot({ path: shot('e2e-archive.png') });
  const expected = e => /ERR_FILE_NOT_FOUND|Failed to load resource/.test(e);
  check('no errors' + (is3d ? '' : ' (besides the blocked three.js file)'), is3d ? !errors.length : errors.every(expected) && errors.length <= 3, errors.join('; '));
  await browser.close(); finish();
})();
