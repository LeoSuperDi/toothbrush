// Sends a patrol reminder to every phone listed in the PUSH_SUBSCRIPTION secret
// (one reminder code per line, copied from the app). Runs hourly; only sends at the
// hours in REMIND_HOURS, in each phone's own time zone.
const webpush = require('web-push');
const PUBLIC_KEY = 'BLYe6gLjnWltg1sL3nYgKDsGZekaTkfSqc4NkLHqkZ2STtuL3wTxRuw_jIoeDY8KjyVhAW_uLyl2JfqF7kBvRkQ';
const hours = (process.env.REMIND_HOURS || '7,20').split(',').map(Number);
const codes = (process.env.PUSH_SUBSCRIPTION || '').split('\n').map(s => s.trim()).filter(Boolean);
const force = process.env.FORCE === 'true';
// Not set up yet (see README, "Install on a phone, with reminders"): skip quietly instead of
// failing every hour. A manual "Run workflow" test still fails, so setup mistakes show.
const missing = ['VAPID_PRIVATE_KEY', 'PUSH_SUBSCRIPTION'].filter(k => !(process.env[k] || '').trim());
if (missing.length) {
  console.log('::warning::Reminders are not set up yet: add the ' + missing.join(' and ') + ' secret(s). Skipping.');
  process.exit(force ? 1 : 0);
}
webpush.setVapidDetails('https://leosuperdi.github.io/toothbrush/', PUBLIC_KEY, process.env.VAPID_PRIVATE_KEY);

const LINES = {
  morning: 'Morning patrol window is open. Two minutes with the blade, cadet.',
  midday: 'Midday patrol is open. Plaque never takes a lunch break.',
  night: 'Night patrol is open. Brush before bed to keep your streak.'
};
function localHour(tz) {
  return Number(new Intl.DateTimeFormat('en-US', {hour: 'numeric', hourCycle: 'h23', timeZone: tz}).format(new Date()));
}
(async () => {
  let failed = 0;
  for (const code of codes) {
    let c; try { c = JSON.parse(code); } catch (e) { console.log('Skipping a code that is not valid JSON'); continue; }
    const sub = c.sub || c, tz = c.tz || process.env.REMIND_TZ || 'America/New_York';
    const h = localHour(tz);
    if (!force && !hours.includes(h)) { console.log('Not a reminder hour in ' + tz + ' (' + h + ':00)'); continue; }
    const slot = h >= 4 && h < 12 ? 'morning' : h >= 12 && h < 18 ? 'midday' : 'night';
    try {
      await webpush.sendNotification(sub, JSON.stringify({title: 'Galactic Brush Patrol', body: LINES[slot]}), {TTL: 3600});
      console.log('Sent ' + slot + ' reminder (' + tz + ')');
    } catch (e) { failed++; console.log('Send failed: ' + e.statusCode + ' ' + (e.body || e.message)); }
  }
  if (failed) process.exit(1);
})();
