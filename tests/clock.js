// The brushing clock must count real time. A slow frame (the phone busy for a second) still counts.
const { open, check, finish } = require('./lib');
(async () => {
  const { browser, page, errors } = await open('test3d.html');       // #test runs the clock 12x so this takes seconds
  const r = await page.evaluate(async () => {
    const T = window.__t; T.setWorld(T.WORLDS[0]); T.start();
    const t1 = performance.now();
    await new Promise(r => setTimeout(r, 800));
    const a = performance.now(); while (performance.now() - a < 1000) {}           // freeze the page for 1 s
    await new Promise(r => setTimeout(r, 600));
    const wall = performance.now() - t1, elapsed = T.elapsed; T.stop();
    return { wall, elapsed, expected: wall * 12 };
  });
  const ratio = r.elapsed / r.expected;
  check('clock keeps up with real time through a 1 s stall', ratio > .93 && ratio < 1.05, 'counted ' + (r.elapsed / 1000).toFixed(1) + ' s of ' + (r.expected / 1000).toFixed(1) + ' s (' + ratio.toFixed(2) + ')');
  check('no errors', errors.length === 0, errors.join('; '));
  await browser.close(); finish();
})();
