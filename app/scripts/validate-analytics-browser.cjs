// Browser regression check for the static export. Google requests are intercepted.
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const WebSocket = require('ws');

const root = path.resolve(__dirname, '../..');
const output = path.join(root, 'out');
const edge = process.env.EDGE_PATH || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const preferenceKey = 'analytics-preference';
const id = 'G-SQGHEYT2GW';

function delay(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }
async function until(fn, timeout = 12000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    const result = await Promise.resolve().then(fn).catch(() => null);
    if (result) return result;
    await delay(100);
  }
  throw new Error('Timed out waiting for browser state');
}

function serve() {
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.woff2': 'font/woff2' };
  return http.createServer((request, response) => {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const relative = pathname === '/' ? 'index.html' : pathname.slice(1);
    const candidate = path.resolve(output, relative);
    if (!candidate.startsWith(`${output}${path.sep}`)) { response.writeHead(403).end(); return; }
    const file = fs.existsSync(candidate) && fs.statSync(candidate).isFile() ? candidate : `${candidate}.html`;
    if (!fs.existsSync(file)) { response.writeHead(404).end(); return; }
    response.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
    fs.createReadStream(file).pipe(response);
  });
}

async function main() {
  const productionOrigin = process.argv.find(argument => argument.startsWith('https://'));
  const realTag = process.argv.includes('--real-tag');
  if (!productionOrigin) assert(fs.existsSync(path.join(output, 'index.html')), 'Run npm run build first');
  assert(fs.existsSync(edge), 'Set EDGE_PATH to a Chromium browser executable');
  const server = productionOrigin ? null : serve();
  if (server) await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const origin = productionOrigin || `http://127.0.0.1:${server.address().port}`;
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'techchain-analytics-'));
  const browser = spawn(edge, ['--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore', windowsHide: true });
  let ws;
  try {
    const port = await until(() => {
      const file = path.join(profile, 'DevToolsActivePort');
      return fs.existsSync(file) && fs.readFileSync(file, 'utf8').split('\n')[0];
    });
    const page = await until(async () => {
      const response = await fetch(`http://127.0.0.1:${port}/json/list`);
      return (await response.json()).find(item => item.type === 'page');
    });
    ws = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => { ws.once('open', resolve); ws.once('error', reject); });
    let serial = 0;
    const pending = new Map();
    const requests = [];
    ws.on('message', raw => {
      const message = JSON.parse(raw);
      if (message.id) {
        const entry = pending.get(message.id);
        if (entry) { pending.delete(message.id); message.error ? entry.reject(new Error(message.error.message)) : entry.resolve(message.result); }
      }
      if (message.method === 'Network.requestWillBeSent') requests.push(message.params.request.url);
      if (message.method === 'Fetch.requestPaused') {
        const url = message.params.request.url;
        const isTag = url.startsWith('https://www.googletagmanager.com/gtag/js');
        if (isTag && realTag) { send('Fetch.continueRequest', { requestId: message.params.requestId }).catch(() => {}); return; }
        send('Fetch.fulfillRequest', { requestId: message.params.requestId, responseCode: 200, responseHeaders: [{ name: 'Content-Type', value: 'text/javascript' }], body: Buffer.from(isTag ? '/* test tag stub */' : '').toString('base64') }).catch(() => {});
      }
    });
    function send(method, params = {}) {
      const next = ++serial;
      return new Promise((resolve, reject) => { pending.set(next, { resolve, reject }); ws.send(JSON.stringify({ id: next, method, params })); });
    }
    async function evaluate(expression) {
      const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
      return result.result.value;
    }
    async function ready(url) {
      await send('Page.navigate', { url: `${origin}${url}` });
      await until(() => evaluate('Boolean(document.querySelector(".footer-preferences") && document.querySelector(".analytics-notice"))'));
    }
    async function noGoogle() {
      await delay(300);
      assert.deepEqual(requests.filter(url => /googletagmanager|google-analytics|doubleclick/.test(url)), []);
    }
    await send('Page.enable');
    await send('Runtime.enable');
    await send('Network.enable');
    await send('Fetch.enable', { patterns: [{ urlPattern: '*googletagmanager.com/*' }, { urlPattern: '*google-analytics.com/*' }, { urlPattern: '*doubleclick.net/*' }] });

    await ready('/');
    assert.equal(await evaluate('localStorage.getItem("analytics-preference")'), null);
    assert.equal(await evaluate('document.cookie.includes("_ga=")'), false);
    await noGoogle();
    console.log('PASS clean visit: no Google requests or cookies');

    await evaluate('document.querySelector(".analytics-actions button:first-child").click()');
    assert.equal(await evaluate('localStorage.getItem("analytics-preference")'), 'decline');
    await send('Page.reload');
    await until(() => evaluate('Boolean(document.querySelector(".footer-preferences"))'));
    assert.equal(await evaluate('Boolean(document.querySelector(".analytics-notice"))'), false);
    await noGoogle();
    console.log('PASS rejection and reload');

    if (productionOrigin) return;

    const article = '/posts/2025-12-09-novas-tentativas-agravam-indisponibilidade';
    await send('Page.navigate', { url: `${origin}${article}` });
    await until(() => evaluate(`location.pathname === "${article}" && document.readyState === "complete"`));
    await until(() => evaluate('Boolean(document.querySelector(".footer-preferences"))'));
    assert.equal(await evaluate('Boolean(document.querySelector(".analytics-notice"))'), false);
    await noGoogle();
    await send('Page.navigate', { url: origin });
    await until(() => evaluate('location.pathname === "/" && document.readyState === "complete"'));
    await until(() => evaluate('Boolean(document.querySelector(".footer-preferences"))'));
    await delay(300);
    console.log('PASS direct article and homepage access after rejection');

    await evaluate('document.querySelector(".footer-preferences").click()');
    await until(() => evaluate('Boolean(document.querySelector(".analytics-notice"))'));
    assert.equal(await evaluate('document.activeElement.textContent'), 'Recusar');
    await evaluate('document.querySelector(".analytics-actions button:last-child").click()');
    await until(() => evaluate('document.querySelectorAll("script[data-techchain-analytics]").length === 1'));
    assert.equal(await evaluate('localStorage.getItem("analytics-preference")'), 'allow');
    assert.equal(requests.filter(url => url.startsWith(`https://www.googletagmanager.com/gtag/js?id=${id}`)).length, 1);
    if (realTag) {
      const measurement = await until(() => requests.find(url => /google-analytics\.com\/g\/collect/.test(url) && new URL(url).searchParams.get('en') === 'page_view'), 20000);
      const location = new URL(measurement).searchParams.get('dl');
      assert.equal(new URL(location).hostname, '127.0.0.1');
      assert.equal(new URL(location).pathname, '/');
      assert.equal(new URL(location).search, '');
      await until(() => evaluate('document.cookie.includes("_ga=")'));
      console.log('PASS real Google tag attempted a sanitized page view and created an analytics cookie; measurement was intercepted');
      const measurementsBeforeWithdrawal = requests.filter(url => /google-analytics\.com\/g\/collect/.test(url)).length;
      await evaluate('document.querySelector(".footer-preferences").click()');
      await until(() => evaluate('Boolean(document.querySelector(".analytics-notice"))'));
      await evaluate('document.querySelector(".analytics-actions button:first-child").click()');
      await until(() => evaluate('localStorage.getItem("analytics-preference") === "decline" && !document.querySelector("script[data-techchain-analytics]")'));
      await delay(500);
      assert.equal(await evaluate('document.cookie.includes("_ga=")'), false);
      assert.equal(requests.filter(url => /google-analytics\.com\/g\/collect/.test(url)).length, measurementsBeforeWithdrawal);
      console.log('PASS real-tag withdrawal removed the cookie and stopped further measurement requests');
      return;
    }
    assert.equal(await evaluate('window.dataLayer.filter(x => x[0] === "config").length'), 1);
    assert.equal(await evaluate('window.dataLayer.filter(x => x[0] === "event" && x[1] === "page_view").length'), 1);
    assert.equal(await evaluate('window.dataLayer.some(x => x[0] === "event" && JSON.stringify(x).includes("?"))'), false);
    console.log('PASS acceptance: one tag and one sanitized page view command');

    await evaluate('document.querySelector(".footer-preferences").click()');
    await until(() => evaluate('Boolean(document.querySelector(".analytics-notice"))'));
    await evaluate('document.querySelector(".analytics-actions button:last-child").click()');
    assert.equal(await evaluate('document.querySelectorAll("script[data-techchain-analytics]").length'), 1);
    assert.equal(await evaluate('window.dataLayer.filter(x => x[0] === "config").length'), 1);
    await evaluate(`document.querySelector('a[href^="/posts/"]').click()`);
    await until(() => evaluate('location.pathname.startsWith("/posts/")'));
    await until(() => evaluate('document.querySelectorAll("script[data-techchain-analytics]").length === 1'));
    const views = await evaluate('window.dataLayer.filter(x => x[0] === "event" && x[1] === "page_view").length');
    assert(views >= 1 && views <= 2, `Expected one page view per visited page, got ${views}`);
    assert.equal(await evaluate('document.querySelectorAll("script[data-techchain-analytics]").length'), 1);
    console.log('PASS repeat acceptance and article navigation: no duplicate tag');

    await send('Page.reload');
    await until(() => evaluate('document.querySelectorAll("script[data-techchain-analytics]").length === 1'));
    assert.equal(await evaluate('localStorage.getItem("analytics-preference")'), 'allow');
    console.log('PASS accepted preference on direct article reload');

    await evaluate('document.querySelector(".footer-preferences").click()');
    await until(() => evaluate('Boolean(document.querySelector(".analytics-notice"))'));
    await evaluate('document.querySelector(".analytics-actions button:first-child").click()');
    await until(() => evaluate('localStorage.getItem("analytics-preference") === "decline" && !document.querySelector("script[data-techchain-analytics]")'));
    assert.equal(await evaluate('document.cookie.includes("_ga=")'), false);
    console.log('PASS withdrawal: preference persists and tag unloaded by reload');

    await evaluate('localStorage.setItem("analytics-preference", "invalid")');
    await send('Page.reload');
    await until(() => evaluate('Boolean(document.querySelector(".analytics-notice"))'));
    assert.equal(await evaluate('Boolean(document.querySelector("script[data-techchain-analytics]"))'), false);
    console.log('PASS invalid stored preference fails closed');

    await send('Page.addScriptToEvaluateOnNewDocument', { source: 'Object.defineProperty(window, "localStorage", { get() { throw new Error("storage blocked") } })' });
    await send('Page.reload');
    await until(() => evaluate('Boolean(document.querySelector(".analytics-notice"))'));
    assert.equal(await evaluate('Boolean(document.querySelector("script[data-techchain-analytics]"))'), false);
    await evaluate('document.querySelector(".theme-toggle").click()');
    assert.equal(await evaluate('document.body.getAttribute("data-bs-theme")'), 'dark');
    console.log('PASS restricted storage: analytics stays off and theme control works');

    await evaluate('document.querySelector(".analytics-actions button:first-child").click()');
    await until(() => evaluate('!document.querySelector(".analytics-notice")'));
    await evaluate('document.querySelector(".footer-preferences").focus()');
    assert.equal(await evaluate('document.activeElement.className'), 'footer-preferences');
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', text: '\r', windowsVirtualKeyCode: 13, nativeVirtualKeyCode: 13 });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
    await until(() => evaluate('Boolean(document.querySelector(".analytics-notice"))'));
    assert.equal(await evaluate('document.activeElement.textContent'), 'Recusar');
    await send('Emulation.setDeviceMetricsOverride', { width: 375, height: 812, deviceScaleFactor: 1, mobile: true });
    assert.equal(await evaluate('(() => { const r = document.querySelector(".analytics-notice").getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight })()'), true);
    console.log('PASS keyboard access, focus, and mobile preference layout');

    await evaluate('document.querySelector(".analytics-actions button:last-child").click()');
    await until(() => evaluate('Boolean(document.querySelector("script[data-techchain-analytics]"))'));
    await send('Page.reload');
    await until(() => evaluate('Boolean(document.querySelector(".analytics-notice"))'));
    assert.equal(await evaluate('Boolean(document.querySelector("script[data-techchain-analytics]"))'), false);
    console.log('PASS consent with restricted storage fails closed after reload');

    await send('Emulation.setScriptExecutionDisabled', { value: true });
    await send('Page.navigate', { url: `${origin}/credits` });
    await until(() => evaluate('location.pathname === "/editorial" && location.hash === "#attribution"'));
    assert.equal(await evaluate('Boolean(document.getElementById("attribution"))'), true);
    await send('Page.navigate', { url: `${origin}/terms-of-service` });
    await until(() => evaluate('location.pathname === "/terms-of-use"'));
    await send('Page.navigate', { url: `${origin}/artigos` });
    await until(() => evaluate('location.pathname === "/articles"'));
    console.log('PASS deprecated routes reach their destinations with JavaScript disabled');

    await send('Page.navigate', { url: `${origin}/editorial#attribution` });
    await until(() => evaluate('location.pathname === "/editorial" && Boolean(document.getElementById("attribution"))'));
    assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true);
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true);
    console.log('PASS editorial attribution layout at mobile and desktop widths');

    await send('Page.navigate', { url: `${origin}/posts/2020-07-04-microservices-pros-cons` });
    await until(() => evaluate('location.pathname === "/posts/2025-11-05-microsservicos-quando-complexidade-nao-compensa"'));
    await send('Page.navigate', { url: `${origin}/posts/2021-07-04-devops-culture-misunderstandings` });
    await until(() => evaluate('location.pathname === "/posts/2021-07-04-devops-culture-misunderstandings" && Boolean(document.querySelector("[data-techchain-legacy=unavailable]"))'));
    assert.equal(await evaluate('document.querySelector("[data-techchain-legacy=unavailable] a").getAttribute("href")'), '/articles');
    console.log('PASS corrected legacy redirect and unavailable page with JavaScript disabled');

    await send('Emulation.setScriptExecutionDisabled', { value: false });
    for (const [width, mobile] of [[375, true], [1440, false]]) {
      await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile });
      for (const route of ['/', '/articles', '/posts/2025-11-05-microsservicos-quando-complexidade-nao-compensa', '/privacy-policy', '/contact']) {
        await send('Page.navigate', { url: `${origin}${route}` });
        await until(() => evaluate(`location.pathname === "${route}" && document.readyState === "complete"`));
        assert.equal(await evaluate('document.documentElement.lang'), 'pt-BR', `Wrong HTML language on ${route}`);
        assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true, `Horizontal overflow on ${route} at ${width}px`);
        if (process.argv.includes('--screenshots') && ((width === 375 && route === '/') || (width === 1440 && route.startsWith('/posts/')))) {
          const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
          const file = path.join(os.tmpdir(), `techchain-ptbr-${width}.png`);
          fs.writeFileSync(file, Buffer.from(shot.data, 'base64'));
          console.log(`SCREENSHOT ${file}`);
        }
      }
    }
    console.log('PASS home, archive, article, privacy and contact layouts at mobile and desktop widths');

    await send('Emulation.setDeviceMetricsOverride', { width: 375, height: 812, deviceScaleFactor: 1, mobile: true });
    await send('Page.navigate', { url: `${origin}/articles` });
    await until(() => evaluate('location.pathname === "/articles" && Boolean(document.querySelector("#publication-search"))'));
    await until(() => evaluate('(() => { const button = document.querySelector(".menu-toggle"); if (button.getAttribute("aria-expanded") === "true") return true; button.click(); return false; })()'));
    assert.equal(await evaluate('document.querySelector("#main-nav").textContent.includes("Sobre / Editorial")'), true);
    await evaluate('document.querySelector(".filter-button:nth-child(2)").click()');
    assert.equal(await evaluate('document.querySelector(".filter-button:nth-child(2)").getAttribute("aria-pressed")'), 'true');
    await evaluate('document.querySelector("#publication-search").focus()');
    await send('Input.insertText', { text: 'termo-sem-resultados-12345' });
    await until(() => evaluate('Boolean(document.querySelector(".archive-empty"))'));
    assert.equal(await evaluate('document.querySelector(".archive-empty").textContent'), 'Nenhum artigo encontrado. Tente outra busca ou categoria.');
    console.log('PASS mobile navigation, category filter and Portuguese search empty state');
  } finally {
    if (ws) ws.close();
    browser.kill();
    if (server) await new Promise(resolve => server.close(resolve));
    if (profile.startsWith(`${os.tmpdir()}${path.sep}techchain-analytics-`)) fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
