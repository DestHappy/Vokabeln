/* Baut die geschützte Fassung der App nach dist/.
   Oberfläche, Logik und Vokabeln werden mit dem Familien-Passwort verschlüsselt (AES-256-GCM, Schlüssel per PBKDF2).
   Ohne Passwort zeigt die veröffentlichte Seite nur die Passwort-Abfrage.

   Passwort: Datei .passwort (eine Zeile, wird nicht hochgeladen) oder Umgebungsvariable FAMILIEN_PASSWORT.
   Groß- und Kleinschreibung spielen keine Rolle.
   Aufruf:   node build.js                                                                                     */
'use strict';
const fs = require('fs');
const path = require('path');
const { webcrypto } = require('crypto');
const subtle = webcrypto.subtle;

const ROOT = __dirname;
const OUT = path.join(ROOT, 'dist');
const ITER = 600000;
const rd = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const b64 = (b) => Buffer.from(b).toString('base64');
const sha = async (data) => Buffer.from(await subtle.digest('SHA-256', data));

function password() {
  const file = path.join(ROOT, '.passwort');
  const raw = process.env.FAMILIEN_PASSWORT || (fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '');
  const pw = raw.trim().normalize('NFC').toLowerCase();
  if (pw.length < 8) {
    console.error('Kein Passwort gefunden. Lege die Datei .passwort an: eine Zeile, mindestens 8 Zeichen.');
    process.exit(1);
  }
  return pw;
}

// Das Salz bleibt über alle Builds gleich, damit eingegebene Passwörter nach Updates gültig bleiben.
function salt() {
  const file = path.join(ROOT, 'salz.txt');
  if (!fs.existsSync(file)) fs.writeFileSync(file, b64(webcrypto.getRandomValues(new Uint8Array(16))) + '\n');
  return Buffer.from(fs.readFileSync(file, 'utf8').trim(), 'base64');
}

function splitPage() {
  const html = rd('index.html');
  const head = html.match(/<head>([\s\S]*?)<\/head>/)[1];
  const bodyAttrs = html.match(/<body([^>]*)>/)[1];
  let body = html.match(/<body[^>]*>([\s\S]*)<\/body>/)[1];
  body = body.replace(/<script src="vocab\.js"><\/script>\s*/, '').replace(/<script src="app\.js"><\/script>\s*/, '');
  if (/<script/i.test(body)) throw new Error('Unerwartetes <script> in index.html');
  return { head, bodyAttrs, body: body.trim() };
}

const GATE_CSS = `
.gate { min-height: 100vh; min-height: 100dvh; display: grid; place-items: center; background: var(--brand); color: #fff;
  padding: calc(env(safe-area-inset-top, 0px) + 24px) max(20px, env(safe-area-inset-right, 0px)) calc(env(safe-area-inset-bottom, 0px) + 24px) max(20px, env(safe-area-inset-left, 0px)); }
.gate-in { width: 100%; max-width: 360px; text-align: center; }
.checking .gate-in { visibility: hidden; }
.gate img { width: 88px; height: 88px; border-radius: 20px; box-shadow: 0 10px 28px rgba(0, 0, 0, .28); }
.gate h1 { margin: 18px 0 8px; }
.gate p { margin: 0 0 22px; font-size: 16px; color: rgba(255, 255, 255, .9); }
.gate form { display: grid; gap: 10px; }
.gate input { min-height: 54px; border-radius: 14px; border: 0; padding: 0 16px; font-size: 18px; background: #fff; color: #12141a; text-align: center; }
.gate input:focus { outline: 3px solid var(--gold); outline-offset: 2px; }
.gate .gate-msg { margin: 14px 0 0; font-weight: 650; color: #fff; background: rgba(225, 37, 27, .9); border-radius: 12px; padding: 8px 12px; }`;

// Läuft im Browser: Passwort prüfen, Inhalt entschlüsseln, App starten. Der Schlüssel wird auf dem Gerät gemerkt.
const LOADER = `(function () {
  'use strict';
  var KEY = 'ct6.key', $ = function (id) { return document.getElementById(id); };
  function b2u(s) { var bin = atob(s), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }
  function u2b(buf) { var u = new Uint8Array(buf), s = ''; for (var i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s); }
  function msg(t) { var m = $('gate-msg'); if (m) { m.textContent = t; m.hidden = !t; } }
  function ready() { document.body.classList.remove('checking'); }
  function saved() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }

  if ('serviceWorker' in navigator) { try { navigator.serviceWorker.register('sw.js').catch(function () {}); } catch (e) { /* egal */ } }
  if (!window.crypto || !crypto.subtle) { ready(); msg('Bitte die Seite über https öffnen.'); $('gate-b').disabled = true; return; }

  var encP = fetch('app.enc').then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });

  function decrypt(key, e) {
    return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b2u(e.iv) }, key, b2u(e.data))
      .then(function (buf) { return JSON.parse(new TextDecoder().decode(buf)); });
  }
  function boot(p) {
    var gate = $('gate'); gate.parentNode.removeChild(gate);
    ready();
    document.body.insertAdjacentHTML('afterbegin', p.html);
    p.js.forEach(function (src) { var s = document.createElement('script'); s.textContent = src; document.body.appendChild(s); });
  }
  function failLoad() { ready(); msg('Die App konnte nicht geladen werden. Bitte einmal mit Internet öffnen.'); }

  var st = saved();
  encP.then(function (e) {
    if (!st || st.salt !== e.salt) { ready(); return; }
    return crypto.subtle.importKey('raw', b2u(st.k), 'AES-GCM', false, ['decrypt'])
      .then(function (k) { return decrypt(k, e); })
      .then(boot, function () { try { localStorage.removeItem(KEY); } catch (x) { /* egal */ } ready(); });
  }).catch(failLoad);

  $('gate-f').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var pw = $('gate-pw').value.trim().normalize('NFC').toLowerCase(), b = $('gate-b');
    if (!pw) return;
    b.disabled = true; b.textContent = 'Wird geöffnet …'; msg('');
    encP.then(function (e) {
      return crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey'])
        .then(function (base) { return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b2u(e.salt), iterations: e.iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, true, ['decrypt']); })
        .then(function (key) {
          return decrypt(key, e).then(function (p) {
            return crypto.subtle.exportKey('raw', key).then(function (raw) {
              try { localStorage.setItem(KEY, JSON.stringify({ salt: e.salt, k: u2b(raw) })); } catch (x) { /* nur für diese Sitzung */ }
              return p;
            });
          });
        })
        .then(boot, function () {
          b.disabled = false; b.textContent = 'Öffnen';
          msg('Das Passwort stimmt nicht.');
          $('gate-pw').select();
        });
    }, function () { b.disabled = false; b.textContent = 'Öffnen'; failLoad(); });
  });
})();`;

(async () => {
  const pw = password();
  const s = salt();
  const page = splitPage();
  const payload = new TextEncoder().encode(JSON.stringify({ html: page.body, js: [rd('vocab.js'), rd('app.js')] }));

  const base = await subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
  const key = await subtle.deriveKey({ name: 'PBKDF2', salt: s, iterations: ITER, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, true, ['encrypt']);
  // IV aus Schlüssel und Inhalt: gleicher Inhalt ergibt dieselbe Datei, anderer Inhalt immer einen neuen IV.
  const raw = Buffer.from(await subtle.exportKey('raw', key));
  const iv = (await sha(Buffer.concat([raw, Buffer.from(payload)]))).subarray(0, 12);
  const data = await subtle.encrypt({ name: 'AES-GCM', iv }, key, payload);
  const enc = JSON.stringify({ v: 1, iter: ITER, salt: b64(s), iv: b64(iv), data: b64(data) });

  const head = page.head
    .replace('<meta name="format-detection"', '<meta name="robots" content="noindex, nofollow">\n<meta name="format-detection"')
    .replace('<link rel="stylesheet" href="styles.css">', '<link rel="stylesheet" href="styles.css">\n<style>' + GATE_CSS + '\n</style>');
  const loader = `<!doctype html>
<html lang="de">
<head>${head}</head>
<body${page.bodyAttrs.replace('data-view="home"', 'data-view="gate"')} class="checking">
<main class="gate" id="gate">
  <div class="gate-in">
    <img src="icons/icon-192.png" alt="">
    <h1>Vokabeltrainer</h1>
    <p>Nur für die Familie. Bitte das Passwort eingeben.</p>
    <form id="gate-f">
      <input type="text" name="username" value="Familie" autocomplete="username" hidden>
      <input id="gate-pw" type="password" autocomplete="current-password" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go" placeholder="Passwort" aria-label="Passwort" required>
      <button class="btn-primary" type="submit" id="gate-b">Öffnen</button>
    </form>
    <p class="gate-msg" id="gate-msg" role="alert" hidden></p>
  </div>
</main>
<script>
${LOADER}
</script>
</body>
</html>
`;

  // Inhalt leeren statt den Ordner zu löschen (unter Windows kann ein offener Ordner nicht gelöscht werden).
  fs.mkdirSync(OUT, { recursive: true });
  fs.readdirSync(OUT).forEach((f) => fs.rmSync(path.join(OUT, f), { recursive: true, force: true }));
  fs.mkdirSync(path.join(OUT, 'icons'), { recursive: true });
  const files = { 'index.html': loader, 'app.enc': enc, 'robots.txt': 'User-agent: *\nDisallow: /\n' };
  ['styles.css', 'manifest.webmanifest'].forEach((f) => { files[f] = rd(f); });
  fs.readdirSync(path.join(ROOT, 'icons')).forEach((f) => { files['icons/' + f] = fs.readFileSync(path.join(ROOT, 'icons', f)); });

  // Offline-Speicher: Versionsnummer aus dem Inhalt, damit iPhones nach jedem Update die neuen Dateien holen.
  const cached = Object.keys(files).filter((f) => f !== 'robots.txt').sort();
  const version = (await sha(Buffer.concat(cached.map((f) => Buffer.from(files[f]))))).toString('hex').slice(0, 10);
  files['sw.js'] = rd('sw.js')
    .replace(/const CACHE = '[^']*';/, `const CACHE = 'ct6-${version}';`)
    .replace(/const ASSETS = \[[\s\S]*?\];/, 'const ASSETS = [\n' + ['./'].concat(cached).map((f) => `  '${f}'`).join(',\n') + '\n];');
  if (!files['sw.js'].includes(version)) throw new Error('sw.js konnte nicht angepasst werden');

  Object.keys(files).forEach((f) => fs.writeFileSync(path.join(OUT, f), files[f]));
  console.log(`dist/ gebaut: ${Object.keys(files).length} Dateien, Inhalt verschlüsselt (${Math.round(enc.length / 1024)} KB), Version ct6-${version}`);
})().catch((e) => { console.error(e); process.exit(1); });
