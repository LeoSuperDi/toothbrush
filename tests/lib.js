// Shared helpers: open a built test page, collect console errors, count pass/fail.
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const OUT = path.join(__dirname, 'out');
fs.mkdirSync(path.join(OUT, 'shots'), { recursive: true });

const shot = name => path.join(OUT, 'shots', name);

// opts: w, h, dpr, hash (default #test = 12x clock), wait (ms after load), setup(page, ctx) before the page loads
async function open(name, opts = {}) {
  const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist'] });
  const ctx = await browser.newContext({ viewport: { width: opts.w || 390, height: opts.h || 844 }, deviceScaleFactor: opts.dpr || 1 });
  // keep every run offline-proof: web fonts and other http(s) requests get an empty answer
  await ctx.route(/^https?:\/\//, r => r.fulfill({ status: 200, body: '', contentType: r.request().resourceType() === 'stylesheet' ? 'text/css' : 'text/plain' }));
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  if (opts.setup) await opts.setup(page, ctx);
  await page.goto('file://' + path.join(OUT, name) + (opts.hash ?? '#test'));
  await page.waitForTimeout(opts.wait ?? 700);
  return { browser, ctx, page, errors };
}

// a progress object to seed localStorage before the app starts
const seed = (data) => ({ sessions: [], muted: true, ...data });
const withStorage = data => async (page, ctx) => {
  await ctx.addInitScript(d => { try { localStorage.setItem('gbp.v1', JSON.stringify(d)); } catch (e) {} }, seed(data));
};

let failed = 0;
function check(name, ok, detail = '') {
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (!ok && detail ? '  -> ' + detail : ''));
  if (!ok) failed++;
}
function finish() {
  console.log(failed ? failed + ' check(s) failed' : 'all checks passed');
  if (failed) process.exitCode = 1;
}
module.exports = { open, shot, check, finish, withStorage, seed, OUT };
