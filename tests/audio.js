// Renders every sound of every world offline: none may be silent and none may clip.
const { open, check, finish } = require('./lib');
(async () => {
  const { browser, page, errors } = await open('test3d.html', { wait: 500 });
  const res = await page.evaluate(async () => {
    const A = window.__a, T = window.__t, out = {};
    const ev = ['ignite', 'swoosh', 'halftimeHorn', 'jump', 'fanfare', 'sad', 'ambient', 'hum', 'reveal'];
    for (const w of T.WORLDS) { A.setWorld(w); out[w.id] = {};
      for (const e of ev) { const c = new OfflineAudioContext(1, 44100 * 5, 44100); A.setAc(c); A.setSector(3);
        if (e === 'hum') A.fns.startHum(); else if (e === 'reveal') A.fns.revealSound(w); else A.fns[e](w);
        const d = (await c.startRendering()).getChannelData(0); let pk = 0; for (let i = 0; i < d.length; i++) { const v = Math.abs(d[i]); if (v > pk) pk = v; }
        out[w.id][e] = pk; if (e === 'hum') A.fns.stopHum(); } }
    return out; });
  const rows = Object.entries(res).flatMap(([w, r]) => Object.entries(r).map(([e, pk]) => ({ w, e, pk })));
  const silent = rows.filter(x => x.pk < .005), clipping = rows.filter(x => x.pk > .95);
  check(rows.length + ' sounds rendered (' + Object.keys(res).length + ' worlds x 9)', rows.length === Object.keys(res).length * 9);
  check('nothing silent', !silent.length, silent.map(x => x.w + ':' + x.e).join(', '));
  check('nothing clipping', !clipping.length, clipping.map(x => x.w + ':' + x.e).join(', '));
  check('no errors', errors.length === 0, errors.join('; '));
  await browser.close(); finish();
})();
