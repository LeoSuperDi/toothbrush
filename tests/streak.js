// The streak rule: a day counts once 2 of the 3 patrols are flown. Time is frozen so the results never drift.
const { open, check, finish, withStorage } = require('./lib');
const at = (d, h, m = 0) => +new Date(2026, 11, d, h, m);          // local time, December 2026
const NOON8 = new Date(2026, 11, 8, 12, 0), NIGHT8 = new Date(2026, 11, 8, 21, 0);

async function run(label, sessions, now, expectStreak, expectNote) {
  const { browser, page, errors } = await open('test3d.html', {
    wait: 500,
    setup: async (p, ctx) => { await p.clock.setFixedTime(now); await withStorage({ sessions: sessions.map(t => ({ t, floss: false, rinse: false })) })(p, ctx); },
  });
  const r = await page.evaluate(() => ({ ...window.__t.streaks(), note: document.getElementById('patrolNote').textContent }));
  if (expectStreak) check(label + ': streak ' + expectStreak.cur + ' / best ' + expectStreak.best, r.cur === expectStreak.cur && r.best === expectStreak.best, JSON.stringify(r));
  if (expectNote) check(label + ': note "' + expectNote + '"', r.note === expectNote, r.note);
  check(label + ': no errors', errors.length === 0, errors.join('; '));
  await browser.close();
}

(async () => {
  // Dec 7 has morning + midday (2 of 3 counts); Dec 6 has only morning (does not count)
  await run('two patrols count, one does not', [at(7, 9), at(7, 13), at(6, 9)], NOON8, { cur: 1, best: 1 });
  // Dec 7 two, Dec 6 all three, Dec 5 two, Dec 4 only one
  const run3 = [at(7, 9), at(7, 20), at(6, 9), at(6, 13), at(6, 20), at(5, 9), at(5, 13), at(4, 9)];
  await run('three days in a row', run3, NOON8, { cur: 3, best: 3 });
  // today has one patrol so far: it neither adds to nor breaks the streak yet
  await run('today in progress keeps it', [...run3, at(8, 9)], NOON8, { cur: 3, best: 3 }, 'Fly one more patrol today to keep your streak.');
  // today reaches two patrols and joins the streak
  await run('today joins at two patrols', [...run3, at(8, 9), at(8, 12, 0)], NOON8, { cur: 4, best: 4 }, '2 patrols flown. Today counts toward your streak.');
  // nothing flown yet at noon: two patrols are still possible
  await run('nothing flown yet', [], NOON8, { cur: 0, best: 0 }, 'Fly 2 patrols today to keep your streak.');
  // nothing flown by 9 pm: only the night patrol is left, so today can no longer count
  await run('too late in the day', [], NIGHT8, null, 'Too few patrols left today to count toward your streak.');
  finish();
})();
