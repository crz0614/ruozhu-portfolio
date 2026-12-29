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

    // 4. Mobile first-screen above-the-fold checks (390x860 and 320x640, all 6 languages)
    const box = (p, sel) => p.evaluate((s) => {
      const e = document.querySelector(s);
      if (!e) return null;
      const b = e.getBoundingClientRect();
      const cs = getComputedStyle(e);
      return { top: b.top, bottom: b.bottom, left: b.left, right: b.right, visible: cs.display !== 'none' && cs.visibility !== 'hidden' && b.width > 0 && b.height > 0 };
    }, sel);
    const headlineLines = (p) => p.evaluate(() => {
      const span = document.querySelector('.sc-title-mob');
      const tn = span.firstChild;
      const lines = {};
      for (let i = 0; i < tn.textContent.length; i++) {
        const rg = document.createRange();
        rg.setStart(tn, i);
        rg.setEnd(tn, i + 1);
        const rc = rg.getBoundingClientRect();
        if (!rc.width) continue;
        const k = Math.round(rc.top);
        lines[k] = (lines[k] || '') + tn.textContent[i];
      }
      return Object.values(lines).map(x => x.trim()).filter(Boolean);
    });
    for (const [width, height] of [[390, 860], [320, 640]]) {
      const p = await b.newPage({ viewport: { width, height }, hasTouch: true });
      const errors = [];
      p.on('pageerror', e => errors.push('pageerror: ' + e.message));
      p.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
      await p.goto(baseUrl, { waitUntil: 'domcontentloaded' });
      await p.waitForSelector('#showcase-video');
      for (const lang of langs) {
        await p.evaluate((l) => window.PortfolioI18n.setLang(l), lang);
        await p.waitForTimeout(180);
        await p.evaluate(() => window.scrollTo(0, 0));
        const tag = `${width}x${height} ${lang}`;

        // Compact 2x2 selector: 4 tabs, two columns, two rows, no version numbers, no purpose text
        const tabs = await p.evaluate(() => [...document.querySelectorAll('.sc-tab')].map(t => {
          const b = t.getBoundingClientRect();
          const n = t.querySelector('.sc-tab-name');
          const ver = t.querySelector('.sc-ver');
          const purpose = t.querySelector('.sc-tab-purpose');
          return { top: Math.round(b.top), left: Math.round(b.left), text: t.innerText, clipped: n.scrollWidth > n.clientWidth + 1 || n.scrollHeight > n.clientHeight + 1, verVisible: !!ver && ver.getBoundingClientRect().height > 0, purposeVisible: !!purpose && purpose.getBoundingClientRect().height > 0 };
        }));
        assert.equal(tabs.length, 4, tag + ' 4 selector tabs');
        assert.equal(new Set(tabs.map(t => t.left)).size, 2, tag + ' selector has 2 columns');
        assert.equal(new Set(tabs.map(t => t.top)).size, 2, tag + ' selector has 2 rows');
        for (const t of tabs) {
          assert(!/v\d+\.\d+/.test(t.text), tag + ' no version number in mobile selector: ' + t.text);
          assert(!t.verVisible && !t.purposeVisible, tag + ' selector hides version/purpose');
          assert(!t.clipped, tag + ' selector name not clipped: ' + t.text);
          assert(/\$\d+/.test(t.text), tag + ' selector shows starting price: ' + t.text);
        }

        // Concise mobile headline on a single line (no orphan character)
        const lines = await headlineLines(p);
        assert.equal(lines.length, 1, tag + ' mobile headline is one line: ' + JSON.stringify(lines));
        assert.equal(await p.locator('.sc-title-desk').isVisible(), false, tag + ' desktop headline hidden on mobile');

        // Technical boilerplate and secondary nav are out of the first screen
        for (const sel of ['.sc-sub', '.sc-head .eyebrow', '.sc-caption']) {
          const e = await box(p, sel);
          assert(!e || !e.visible, tag + ' ' + sel + ' hidden on mobile first screen');
        }
        const links = await box(p, '.sc-head-links');
        const specs = await box(p, '.sc-specs');
        assert(links.top >= specs.top, tag + ' secondary nav moved below specs');

        const video = await box(p, '#showcase-video');
        const buy = await box(p, '#showcase-buy');
        const title = await box(p, '#showcase-title');
        const price = await box(p, '.sc-active-price');
        const selector = await box(p, '.sc-selector');
        const header = await box(p, '.site-head');
        assert(video.top >= header.bottom, tag + ' video not under sticky header');
        if (width === 390) {
          assert(video.top < 420, tag + ' video starts well above 420px, got ' + video.top);
          assert(video.bottom <= height, tag + ' video fully above fold, bottom ' + video.bottom);
          assert(buy.bottom <= height, tag + ' buy button fully above fold, bottom ' + buy.bottom);
          assert(title.bottom <= height && title.visible, tag + ' active template name above fold');
          assert(price.visible && price.bottom <= height, tag + ' active starting price above fold');
          assert(selector.bottom <= height, tag + ' 2x2 selector above fold');
        } else {
          assert(video.top < 320, tag + ' video starts above 320px, got ' + video.top);
          assert(Math.min(video.bottom, height) - video.top >= video.bottom - video.top - 1, tag + ' full video frame visible above 640px');
        }
        const ov = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        assert(ov <= 0, tag + ' horizontal overflow ' + ov);
        console.log(`Mobile fold ${tag}: video ${Math.round(video.top)}-${Math.round(video.bottom)}, name ${Math.round(title.top)}-${Math.round(title.bottom)}, buy ${Math.round(buy.top)}-${Math.round(buy.bottom)}, headline "${lines[0]}"`);
      }

      // Deep links on mobile select the template and show its recording without header overlap
      for (const [id, info] of Object.entries(sales)) {
        await p.goto(`${baseUrl}?template=${id}#showcase`, { waitUntil: 'domcontentloaded' });
        await p.waitForSelector('#showcase-video');
        await p.waitForTimeout(300);
        assert.equal(await p.locator(`[data-template-tab="${id}"]`).getAttribute('aria-pressed'), 'true', 'mobile deep link selects ' + id);
        assert.equal(await p.locator('#showcase-buy').getAttribute('href'), info.url, 'mobile deep link buy href ' + id);
        const src = await p.locator('#showcase-video source').getAttribute('src');
        assert(src.includes(`assets/previews/${id}.mp4`), 'mobile deep link video ' + id);
        const video = await box(p, '#showcase-video');
        const header = await box(p, '.site-head');
        const h1 = await box(p, '.sc-head h1');
        assert(h1.top >= header.bottom - 1, `${width} deep link ${id} heading not hidden under header`);
        assert(video.top >= header.bottom && video.top < height, `${width} deep link ${id} video visible without header overlap`);
      }
      assert.deepEqual(errors, [], '0 console/page errors in mobile fold check at ' + width);
      await p.close();
    }
    console.log('Mobile first-screen fold + deep links OK at 390x860 and 320x640 across 6 languages');


  } finally {
    await b.close();
    if (srv) srv.server.close();
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
