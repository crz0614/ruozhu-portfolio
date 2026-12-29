const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const sales = {
  'monolith-folio': { name: 'Monolith Folio', url: 'https://ruozhu.gumroad.com/l/udbqai', prices: ['$39', '$79'], demo: 'https://crz0614.github.io/monolith-folio-demo/' },
  gallery: { name: 'ATELIER WING · Gallery', url: 'https://ruozhu.gumroad.com/l/xapobg', prices: ['$39', '$79'], demo: null },
  editorial: { name: 'MARGINALIA', url: 'https://ruozhu.gumroad.com/l/uwqgr', prices: ['$34', '$69'], demo: null },
  playground: { name: 'Knot & Block', url: 'https://ruozhu.gumroad.com/l/ofrge', prices: ['$29', '$59'], demo: null }
};
const inquiry = ['velour-theme', 'fulfillgrid', 'stowgrid'];
const langs = ['en', 'ja', 'zh-Hant', 'zh-Hans', 'ko', 'es'];
const stale = /ProxyGrid|qznqoo|Ref\.|reference price|licensing pending|Assets verified|Asset check|参考价|參考價|参考価格|참고가/i;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.json': 'application/json'
};

function startLocalServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const clean = (req.url || '/').split('?')[0];
      let fp = path.join(rootDir, clean === '/' ? 'index.html' : clean);
      if (!fs.existsSync(fp) || fs.statSync(fp).isDirectory()) fp = path.join(rootDir, 'index.html');
      const ext = path.extname(fp).toLowerCase();
      const stat = fs.statSync(fp);
      const range = req.headers.range;
      if (range && ext === '.mp4') {
        const parts = range.replace(/bytes=/, '').split('-');
        const start = parseInt(parts[0], 10);
        const end = parts[1] ? parseInt(parts[1], 10) : stat.size - 1;
        res.writeHead(206, {
          'Content-Range': `bytes ${start}-${end}/${stat.size}`,
          'Accept-Ranges': 'bytes',
          'Content-Length': (end - start) + 1,
          'Content-Type': 'video/mp4'
        });
        fs.createReadStream(fp, { start, end }).pipe(res);
      } else {
        res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Content-Length': stat.size });
        fs.createReadStream(fp).pipe(res);
      }
    });
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, url: `http://127.0.0.1:${server.address().port}/` });
    });
  });
}

(async () => {
  const argUrl = process.argv[2];
  let srv = null;
  let baseUrl = argUrl;
  if (!baseUrl) {
    srv = await startLocalServer(process.cwd());
    baseUrl = srv.url;
  }
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    // 1. Viewports x 6 languages check
    for (const [width, height] of [[1440, 900], [390, 844], [320, 640]]) {
      const p = await b.newPage({ viewport: { width, height }, hasTouch: width < 500 });
      p.setDefaultTimeout(10000);
      const errors = [];
      p.on('pageerror', e => errors.push('pageerror: ' + e.message));
      p.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

      const resp = await p.goto(baseUrl, { waitUntil: 'domcontentloaded' });
      if (resp) assert.equal(resp.status(), 200);
      await p.waitForSelector('#showcase-video');

      for (const lang of langs) {
        await p.evaluate((l) => window.PortfolioI18n.setLang(l), lang);
        await p.waitForTimeout(180);

        // Verify 4 tabs in first-screen showcase
        assert.equal(await p.locator('.sc-tab').count(), 4, '4 tabs in showcase');
        assert.equal(await p.locator('#store-grid article').count(), 4, '4 purchasable cards in catalog');
        assert.equal(await p.locator('#inquiry-cases #inquiry-grid article').count(), 3, '3 separate inquiry cards');

        // Verify switching each of the 4 templates syncs Buy CTA, prices, and video src
        for (const [id, info] of Object.entries(sales)) {
          await p.click(`[data-template-tab="${id}"]`);
          await p.waitForTimeout(120);
          const buyHref = await p.locator('#showcase-buy').getAttribute('href');
          const buyText = await p.locator('#showcase-buy').innerText();
          assert.equal(buyHref, info.url, id + ' buy url');
          assert(buyText.includes(info.name), id + ' buy text includes name: ' + buyText);
          assert(buyText.includes(info.prices[0]), id + ' buy text includes start price: ' + buyText);
          const src = await p.locator('#showcase-video source').getAttribute('src');
          assert(src.includes(`assets/previews/${id}.mp4`), id + ' video src: ' + src);
          const demoCount = await p.locator('#showcase-demo').count();
          assert.equal(demoCount, info.demo ? 1 : 0, id + ' live demo button presence');
        }

        // Check no horizontal overflow, no stale/ProxyGrid text, attribution intact
        const check = await p.evaluate(() => ({
          overflow: document.documentElement.scrollWidth - window.innerWidth,
          text: document.body.textContent || ''
        }));
        assert(check.overflow <= 0, `horizontal overflow ${check.overflow}px at ${width}x${height} ${lang}`);
        assert(!stale.test(check.text), `stale/ProxyGrid wording in ${lang}`);
        assert(check.text.includes('PROJECT INFO') && check.text.includes('Vesper Chen'), 'attribution intact');
      }

      // Check real video playback & modal Play/Pause/Replay on this viewport
      await p.click('[data-template-tab="monolith-folio"]');
      await p.waitForFunction(() => {
        const v = document.querySelector('#showcase-video');
        return v && v.readyState >= 2 && v.videoWidth > 0 && v.duration > 3;
      }, { timeout: 10000 });

      const vInfo = await p.evaluate(() => {
        const v = document.querySelector('#showcase-video');
        return { readyState: v.readyState, width: v.videoWidth, height: v.videoHeight, duration: v.duration };
      });
      assert(vInfo.width >= 960 && vInfo.duration > 5, 'real inline video loaded: ' + JSON.stringify(vInfo));

      // Open large-screen modal, verify Play/Pause/Replay/Close
      await p.click('.sc-expand-pill');
      await p.waitForSelector('#video-modal[open]');
      await p.waitForFunction(() => {
        const v = document.querySelector('#modal-video');
        return v && v.readyState >= 2 && v.videoWidth > 0 && v.duration > 3;
      }, { timeout: 10000 });

      await p.click('[data-modal-toggle]');
      const pausedAfterToggle = await p.evaluate(() => document.querySelector('#modal-video').paused);
      assert.equal(pausedAfterToggle, true, 'modal pause works');

      await p.click('[data-modal-replay]');
      await p.waitForTimeout(250);
      const replayState = await p.evaluate(() => {
        const v = document.querySelector('#modal-video');
        return { paused: v.paused, currentTime: v.currentTime };
      });
      assert.equal(replayState.paused, false, 'modal replay plays');

      await p.click('[data-modal-close]');
      assert.equal(await p.locator('#video-modal[open]').count(), 0, 'modal closes cleanly');

      assert.deepEqual(errors, [], '0 console/page errors at ' + width);
      console.log(`${width}x${height} OK: 6 langs, 4 tabs, 3 separate inquiry cases, real video ${vInfo.width}x${vInfo.height} (${vInfo.duration.toFixed(1)}s), modal play/pause/replay, 0 errors`);
      await p.close();
    }

    // 2. Verify all 4 independent shareable deep links
    for (const [id, info] of Object.entries(sales)) {
      const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
      await p.goto(`${baseUrl}?template=${id}#showcase`, { waitUntil: 'domcontentloaded' });
      await p.waitForSelector('#showcase-video');
      const pressed = await p.locator(`[data-template-tab="${id}"]`).getAttribute('aria-pressed');
      assert.equal(pressed, 'true', 'deep link selects ' + id);
      const buyHref = await p.locator('#showcase-buy').getAttribute('href');
      assert.equal(buyHref, info.url, 'deep link buy href ' + id);
      await p.waitForFunction(() => {
        const v = document.querySelector('#showcase-video');
        return v && v.readyState >= 2 && v.videoWidth > 0 && v.duration > 3;
      }, { timeout: 10000 });
      await p.close();
    }
    console.log('Deep links OK: all 4 ?template=<id>#showcase verified with real video loaded');

    // 3. Verify prefers-reduced-motion: reduce pauses autoplay and shows manual Play button
    const ctxRM = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const pRM = await ctxRM.newPage();
    await pRM.goto(baseUrl, { waitUntil: 'domcontentloaded' });
    await pRM.waitForSelector('#showcase-video');
    await pRM.waitForTimeout(300);
    const rmState = await pRM.evaluate(() => ({
      paused: document.querySelector('#showcase-video').paused,
      overlayVisible: !document.querySelector('#sc-manual-overlay').hidden
    }));
    assert.equal(rmState.paused, true, 'reduced-motion holds autoplay');
    assert.equal(rmState.overlayVisible, true, 'reduced-motion shows manual play button');
    await pRM.click('[data-manual-play]');
    await pRM.waitForTimeout(350);
    const afterManual = await pRM.evaluate(() => ({
      paused: document.querySelector('#showcase-video').paused,
      overlayVisible: !document.querySelector('#sc-manual-overlay').hidden
    }));
    assert.equal(afterManual.paused, false, 'manual play starts video');
    assert.equal(afterManual.overlayVisible, false, 'manual overlay hides when playing');
    await ctxRM.close();
    console.log('Reduced-motion manual play OK');

  } finally {
    await b.close();
    if (srv) srv.server.close();
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
