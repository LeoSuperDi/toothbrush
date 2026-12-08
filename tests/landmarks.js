// Draws the six stops of each world (all 21 by default) into one sheet and checks every one actually drew something.
// Usage: node landmarks.js [world,world,...]   Sheet: out/shots/landmarks.png
const fs = require('fs');
const { open, shot, check, finish } = require('./lib');
(async () => {
  const { browser, page, errors } = await open('test3d.html', { wait: 500 });
  const ids = process.argv[2] ? process.argv[2].split(',') : await page.evaluate(() => window.__t.WORLDS.map(w => w.id));
  const r = await page.evaluate(ids => { const T = window.__t, S = 200, c = document.createElement('canvas'); c.width = S * 6; c.height = S * ids.length;
    const g = c.getContext('2d'), thin = [];
    ids.forEach((id, row) => { const w = T.WORLDS.find(x => x.id === id);
      for (let i = 0; i < 6; i++) { g.fillStyle = (i + row) % 2 ? '#7a8a6a' : '#8a7a62'; g.fillRect(i * S, row * S, S, S); const sp = T.lmSprite(w, i); g.drawImage(sp.img, i * S, row * S, S, S);
        const a = g.getImageData(i * S, row * S, S, S).data; let own = 0; const bg = (i + row) % 2 ? [122, 138, 106] : [138, 122, 98];
        for (let k = 0; k < a.length; k += 4) if (Math.abs(a[k] - bg[0]) + Math.abs(a[k + 1] - bg[1]) + Math.abs(a[k + 2] - bg[2]) > 24) own++;
        if (own / (S * S) < .02) thin.push(w.id + ' #' + i + ' ' + w.locs[i][0]);
        g.fillStyle = '#fff'; g.font = '13px sans-serif'; g.fillText(w.locs[i][0], i * S + 4, row * S + 14); } });
    return { url: c.toDataURL(), thin }; }, ids);
  fs.writeFileSync(shot('landmarks.png'), Buffer.from(r.url.split(',')[1], 'base64'));
  check(ids.length * 6 + ' stops drawn (' + ids.length + ' worlds)', true);
  check('every stop has a visible model', !r.thin.length, r.thin.join(', '));
  check('no errors', errors.length === 0, errors.slice(0, 5).join('; '));
  await browser.close(); finish();
})();
