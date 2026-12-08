// iPhone Safari shows speckles and haze when a see-through canvas holds colour brighter than its alpha.
// Reads the pixels of every visible 3D canvas on the main screens and counts those "invalid" pixels.
const { open, check, finish } = require('./lib');
(async () => {
  const { browser, page, errors } = await open('testgl.html', { dpr: 2, wait: 1200 });
  const scan = () => page.evaluate(() => [...document.querySelectorAll('canvas')].filter(c => c.offsetParent).map(c => {
    const gl = c.getContext('webgl2') || c.getContext('webgl'); if (!gl) return null;
    const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, px = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
    let bad = 0; for (let i = 0; i < px.length; i += 4) if (Math.max(px[i], px[i + 1], px[i + 2]) > px[i + 3] + 2) bad++;
    return { id: c.id || c.className, pct: bad / (w * h) * 100 }; }).filter(Boolean));
  const verdict = async (name, needs3d = true) => { const r = await scan(); if (needs3d) check(name + ': ' + r.length + ' canvas(es) scanned', r.length > 0);
    for (const c of r) check(name + ' ' + c.id + ' invalid pixels ' + c.pct.toFixed(2) + '%', c.pct < 0.5); };
  await verdict('home', false);
  await page.click('#goBtn', { force: true }); await page.waitForTimeout(1500); await verdict('jump');
  await page.click('#spinBtn', { force: true }); await page.waitForTimeout(9000); await verdict('close-up');
  await page.click('#jBegin', { force: true }); await page.waitForTimeout(3000); await verdict('mission', false);
  check('no errors', errors.length === 0, errors.join('; '));
  await browser.close(); finish();
})();
