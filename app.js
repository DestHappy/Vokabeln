/* Vokabeltrainer Camden Town 6: App-Logik (ohne Bibliotheken) */
(function () {
  'use strict';

  /* ---------- Speicher (localStorage mit Fallback) ---------- */
  var mem = {};
  var store = {
    get: function (k, d) {
      try { var v = localStorage.getItem('ct6.' + k); if (v != null) return JSON.parse(v); } catch (e) { /* privat/gesperrt */ }
      return k in mem ? mem[k] : d;
    },
    set: function (k, v) {
      mem[k] = v;
      try { localStorage.setItem('ct6.' + k, JSON.stringify(v)); } catch (e) { /* nur im Speicher */ }
    }
  };

  /* ---------- Antwort prüfen ---------- */
  function norm(s) {
    return String(s).toLowerCase()
      .replace(/[’‘`´]/g, "'")
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .replace(/\.\.\.|…/g, ' ')
      .replace(/[()]/g, '')
      .replace(/[.,!?;:"„“”«»]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  function expand(s) {
    return s.replace(/\bcan't\b/g, 'can not').replace(/\bcannot\b/g, 'can not')
      .replace(/\bwon't\b/g, 'will not').replace(/\bshan't\b/g, 'shall not')
      .replace(/n't\b/g, ' not').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are')
      .replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will').replace(/'d\b/g, ' would')
      .replace(/\b(it|that|what|there|he|she|where|who|here)'s\b/g, '$1 is')
      .replace(/\blet's\b/g, 'let us');
  }
  var LEAD = { en: /^(to|the|a|an) /, de: /^(der|die|das|den|dem|des|ein|eine|einen|einem|einer|sich) / };
  function core(s, lang) {
    s = norm(s);
    if (lang === 'en') s = expand(s);
    var prev;
    do { prev = s; s = s.replace(LEAD[lang], ''); } while (s !== prev);
    return s.replace(/'/g, '').replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function splitAlt(s) {
    var out = [], depth = 0, cur = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s[i];
      if (ch === '(') depth++;
      if (ch === ')') depth = Math.max(0, depth - 1);
      if (depth === 0 && s.substr(i, 3) === ' / ') { out.push(cur); cur = ''; i += 2; continue; }
      cur += ch;
    }
    out.push(cur);
    return out.map(function (x) { return x.trim(); }).filter(Boolean);
  }
  function variants(target, lang) {
    var set = new Set();
    splitAlt(target).forEach(function (alt) {
      [alt.replace(/\([^)]*\)/g, ' '), alt.replace(/[()]/g, '')].forEach(function (x) {
        var c = core(x, lang); if (c) set.add(c);
      });
    });
    return set;
  }
  function lev(a, b) {
    if (a === b) return 0;
    var m = a.length, n = b.length, prev = [], cur = [], i, j;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur = [i];
      for (j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  function check(input, target, lang) {
    var vs = variants(target, lang), inp = core(input, lang);
    if (!inp) return { ok: false, near: false };
    if (vs.has(inp)) return { ok: true };
    var parts = String(input).split(/\s*[\/,;]\s*/).map(function (x) { return core(x, lang); }).filter(Boolean);
    if (parts.length > 1 && parts.every(function (p) { return vs.has(p); })) return { ok: true };
    var best = 99;
    vs.forEach(function (v) { best = Math.min(best, lev(inp, v)); });
    return { ok: false, near: (best === 1 && inp.length >= 4) || (best === 2 && inp.length >= 9) };
  }

  /* ---------- Vokabeldaten ---------- */
  function parseList(txt) {
    return String(txt || '').split('\n').map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) {
      var note = '', h = l.indexOf(' # ');
      if (h > -1) { note = l.slice(h + 3).trim(); l = l.slice(0, h).trim(); }
      var e = l.indexOf(' = ');
      if (e < 0) return null;
      return { en: l.slice(0, e).trim(), de: l.slice(e + 3).trim(), note: note };
    }).filter(Boolean);
  }

  var DATA = window.CT6 || { themes: [] };
  var THEMES = DATA.themes;
  var OWN = { id: 'own', no: 0, title: 'Eigene Vokabeln', color: 'var(--t0)', parts: [{ id: 'own', title: 'Eigene Vokabeln', list: '' }] };
  var THEME = {}, PART = {}, WORD = {};
  THEMES.concat([OWN]).forEach(function (t) {
    THEME[t.id] = t;
    t.parts.forEach(function (p) {
      p.theme = t; PART[p.id] = p;
      p.words = parseList(p.list).map(function (w) {
        var o = { id: p.id + '|' + w.en, en: w.en, de: w.de, note: w.note, part: p.id, custom: false };
        WORD[o.id] = o; return o;
      });
    });
  });

  // Für Tests in Node: reine Funktionen bereitstellen, ohne Oberfläche zu starten.
  window.CT6APP = { check: check, variants: variants, core: core, parseList: parseList, PART: PART, WORD: WORD };
  if (typeof document === 'undefined' || !document.getElementById('v-home')) return;

  /* ---------- Zustand ---------- */
  var S = {
    set: Object.assign({ dir: 'de-en', mode: 'type', filter: 'all', count: 20, speak: true, sel: null, hint: false }, store.get('settings', {})),
    stats: store.get('stats', {}),
    custom: store.get('custom', []),
    hidden: store.get('hidden', {}),
    log: store.get('log', []),                    // Übungsrunden für die Elternübersicht
    par: Object.assign({ name: '' }, store.get('par', {})),
    pinFail: Object.assign({ n: 0, until: 0 }, store.get('pinfail', {}))
  };
  if (!Array.isArray(S.log)) S.log = [];
  if ('pin' in S.par) { delete S.par.pin; save('par'); }        // alte PIN pro Gerät, jetzt gilt die Eltern-PIN
  if (!Array.isArray(S.set.sel)) S.set.sel = THEMES[0] ? THEMES[0].parts.map(function (p) { return p.id; }) : [];
  S.set.sel = S.set.sel.filter(function (id) { return PART[id]; });
  function save(k) { store.set(k === 'set' ? 'settings' : k, S[k]); }

  var CUSTOM = {};
  function rebuildCustom() {
    CUSTOM = {};
    Object.keys(WORD).forEach(function (id) { if (WORD[id].custom) delete WORD[id]; });
    S.custom.forEach(function (c) {
      var p = PART[c.p] ? c.p : 'own';
      var w = { id: c.id, en: c.en, de: c.de, note: '', part: p, custom: true };
      WORD[w.id] = w;
      (CUSTOM[p] = CUSTOM[p] || []).push(w);
    });
  }
  rebuildCustom();

  function partWords(pid) { return PART[pid].words.concat(CUSTOM[pid] || []); }
  function active(ws) { return ws.filter(function (w) { return !S.hidden[w.id]; }); }
  function stat(w) { return S.stats[w.id]; }
  function boxOf(w) { var s = stat(w); return s ? s.b : -1; }
  function status(w) { var s = stat(w); return !s ? 'new' : s.b >= 3 ? 'sure' : 'learning'; }
  function themeList() { return CUSTOM.own && CUSTOM.own.length ? THEMES.concat([OWN]) : THEMES; }
  function themeLabel(t) { return t.no ? 'Theme ' + t.no : 'Eigene'; }

  /* ---------- Hilfen ---------- */
  function $(s) { return document.querySelector(s); }
  function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }

  /* ---------- Aussprache ---------- */
  var VOICE = null, canSpeak = 'speechSynthesis' in window;
  function pickVoice() {
    try {
      var vs = speechSynthesis.getVoices();
      VOICE = vs.filter(function (v) { return /^en[-_]GB/i.test(v.lang) && /Daniel|Kate|Serena|Arthur|Martha|Stephanie/i.test(v.name); })[0] ||
        vs.filter(function (v) { return /^en[-_]GB/i.test(v.lang); })[0] ||
        vs.filter(function (v) { return /^en/i.test(v.lang); })[0] || null;
    } catch (e) { VOICE = null; }
  }
  if (canSpeak) { pickVoice(); try { speechSynthesis.addEventListener('voiceschanged', pickVoice); } catch (e) { /* alt */ } }
  function speak(text) {
    if (!canSpeak) return;
    try {
      var t = String(text).replace(/\(([^)]*)\)/g, '$1').replace(/\s\/\s/g, ', ').replace(/\.\.\.|…/g, ' ');
      var u = new SpeechSynthesisUtterance(t);
      u.lang = 'en-GB'; if (VOICE) u.voice = VOICE; u.rate = 0.92;
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    } catch (e) { /* ignorieren */ }
  }

  /* ---------- Ansichten ---------- */
  var view = 'home';
  function show(v) {
    if (v !== 'parent') P.unlocked = false;
    view = v;
    var id = v === 'report' ? 'parent' : v;
    $$('.view').forEach(function (el) { el.hidden = el.id !== 'v-' + id; });
    document.body.setAttribute('data-view', v);
    $$('#tabbar button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-tab') === v); });
    if (v === 'home') renderHome();
    if (v === 'list') renderList();
    if (v === 'more') renderMore();
    if (v === 'parent' || v === 'report') { P.more = 15; P.day = null; renderParent(); }
    window.scrollTo(0, 0);
  }

  /* ---------- Startseite ---------- */
  var openThemes = {}; openThemes[THEMES[0] ? THEMES[0].id : ''] = true;

  function roundPool() {
    var ws = active([].concat.apply([], S.set.sel.map(partWords)));
    if (S.set.filter === 'open') return ws.filter(function (w) { return status(w) !== 'sure'; });
    if (S.set.filter === 'errors') return ws.filter(function (w) { var s = stat(w); return s && s.w > 0 && s.b < 3; });
    return ws;
  }

  function renderHome() {
    var all = active([].concat.apply([], themeList().map(function (t) { return [].concat.apply([], t.parts.map(function (p) { return partWords(p.id); })); })));
    var n = { sure: 0, learning: 0, 'new': 0 };
    all.forEach(function (w) { n[status(w)]++; });
    var tot = all.length || 1;
    $('#meter').innerHTML = ['sure', 'learning', 'new'].map(function (k) { return '<i class="m-' + k + '" style="width:' + (n[k] / tot * 100) + '%"></i>'; }).join('');
    $('#meter').setAttribute('aria-label', n.sure + ' sicher, ' + n.learning + ' am Lernen, ' + n['new'] + ' neu');
    $('#legend').innerHTML = '<span><i class="m-sure"></i>' + n.sure + ' sicher</span><span><i class="m-learning"></i>' + n.learning + ' am Lernen</span><span><i class="m-new"></i>' + n['new'] + ' neu</span>';

    $('#lines').innerHTML = themeList().map(function (t) {
      var sel = t.parts.filter(function (p) { return S.set.sel.indexOf(p.id) > -1; }).length;
      var isOpen = !!openThemes[t.id];
      var stops = t.parts.map(function (p) {
        var ws = active(partWords(p.id)), sure = ws.filter(function (w) { return status(w) === 'sure'; }).length;
        var on = S.set.sel.indexOf(p.id) > -1;
        return '<button class="stop' + (on ? ' on' : '') + '" data-act="part" data-p="' + esc(p.id) + '" role="checkbox" aria-checked="' + on + '">' +
          '<i class="dot"></i><span class="st">' + esc(p.title) + '</span>' +
          '<span class="sm">' + plural(ws.length, 'Wort', 'Wörter') + (sure ? ' · ' + sure + ' sicher' : '') + '</span>' +
          '<span class="sb"><b style="width:' + (ws.length ? sure / ws.length * 100 : 0) + '%"></b></span></button>';
      }).join('');
      return '<div class="line' + (isOpen ? ' open' : '') + '" style="--c:' + t.color + '">' +
        '<div class="lh"><button class="lh-main" data-act="open" data-t="' + t.id + '" aria-expanded="' + isOpen + '">' +
        '<span class="pill">' + themeLabel(t) + '</span>' +
        '<span class="lh-t">' + esc(t.title) + (t.optional ? '<em>optional</em>' : '') + '</span>' +
        '<span class="lh-s">' + (sel ? sel + ' von ' + t.parts.length + ' Teilen gewählt' : plural(t.parts.length, 'Teil', 'Teile')) + '</span>' +
        '<svg class="chev"><use href="#i-chev"/></svg></button>' +
        '<button class="lh-all" data-act="all" data-t="' + t.id + '">' + (sel === t.parts.length ? 'Keine' : 'Alle') + '</button></div>' +
        '<div class="stops"' + (isOpen ? '' : ' hidden') + '>' + stops + '</div></div>';
    }).join('');

    $$('[data-k]').forEach(function (b) {
      var on = String(S.set[b.getAttribute('data-k')]) === b.getAttribute('data-v');
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
    });
    $('#opt-speak').checked = !!S.set.speak;
    $('#opt-speak').disabled = !canSpeak;
    updateStart();

    var ua = navigator.userAgent, ios = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var standalone = navigator.standalone || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
    var framed = true; try { framed = window.self !== window.top; } catch (e) { framed = true; }
    $('#install').hidden = !(ios && !standalone && !framed && !S.set.hint);
  }

  function updateStart() {
    var pool = roundPool(), n = S.set.count ? Math.min(S.set.count, pool.length) : pool.length, b = $('#start');
    b.disabled = !n;
    if (n) b.innerHTML = 'Los geht’s <span>' + plural(n, 'Wort', 'Wörter') + '</span>';
    else b.textContent = !S.set.sel.length ? 'Wähle zuerst ein Thema' : S.set.filter === 'all' ? 'Keine Wörter in der Auswahl' : 'Keine passenden Wörter';
  }

  function pickRound() {
    var pool = shuffle(roundPool());
    pool.sort(function (a, b) { return boxOf(a) - boxOf(b) || ((stat(a) || {}).t || 0) - ((stat(b) || {}).t || 0); });
    return shuffle(pool.slice(0, S.set.count || pool.length));
  }

  /* ---------- Abfrage ---------- */
  var Q = null;
  var PRAISE = ['Richtig!', 'Super!', 'Genau!', 'Klasse!', 'Stark!', 'Perfekt!'];

  function startQuiz(words) {
    if (!words.length) return;
    var pool = active([].concat.apply([], S.set.sel.map(partWords)));
    var now = Date.now();
    Q = {
      mode: S.set.mode, items: words, first: {}, firstN: 0, solved: {}, solvedN: 0, cur: null, answered: false, timer: 0, undo: null,
      t0: now, last: now, act: 0, sess: null,
      pool: pool.length >= 4 ? pool : words,
      queue: words.map(function (w) { return { w: w, dir: S.set.dir === 'mix' ? (Math.random() < 0.5 ? 'de-en' : 'en-de') : S.set.dir }; })
    };
    show('quiz');
    nextCard();
  }

  function target(it) { return it.dir === 'de-en' ? it.w.en : it.w.de; }

  function nextCard() {
    clearTimeout(Q.timer);
    if (!Q.queue.length) return finish();
    var it = Q.cur = Q.queue.shift(), w = it.w, toEn = it.dir === 'de-en';
    var p = PART[w.part], t = p.theme;
    Q.answered = false; Q.flipped = false; Q.undo = null;

    var card = $('#card');
    card.className = 'card';
    card.style.setProperty('--c', t.color);
    $('#q-tag').textContent = (t.no ? 'Theme ' + t.no + ' · ' : '') + p.title;
    $('#q-ask').textContent = toEn ? 'Wie heißt das auf Englisch?' : 'Was heißt das auf Deutsch?';
    var qw = $('#q-word'); qw.textContent = toEn ? w.de : w.en; qw.lang = toEn ? 'de' : 'en';
    $('#q-note').textContent = w.note || ''; $('#q-note').hidden = !w.note;
    $('#q-say').hidden = toEn || !canSpeak;
    $('#q-sol').hidden = true;
    $('#q-fb').hidden = true;

    $('#f-type').hidden = Q.mode !== 'type';
    $('#q-choices').hidden = Q.mode !== 'choice';
    $('#q-self').hidden = Q.mode !== 'cards';
    $('#q-skip').hidden = Q.mode !== 'type';

    if (Q.mode === 'type') {
      var inp = $('#q-input');
      inp.value = ''; inp.lang = toEn ? 'en' : 'de';
      inp.placeholder = toEn ? 'Auf Englisch …' : 'Auf Deutsch …';
      $('#q-check').hidden = false;
      try { inp.focus({ preventScroll: true }); } catch (e) { inp.focus(); }
    } else if (Q.mode === 'choice') {
      renderChoices(it);
    } else {
      $('#q-flip').hidden = false; $('#q-knew').hidden = true; $('#q-again').hidden = true;
    }
    progress();
    if (!toEn && S.set.speak) speak(w.en);
  }

  function progress() {
    var n = Q.items.length;
    $('#q-count').textContent = Q.solvedN + ' / ' + n;
    $('#q-bar').style.width = (n ? Q.solvedN / n * 100 : 0) + '%';
  }

  // e = Antworten auf Englisch (DE → EN), g = auf Deutsch (EN → DE): [richtig, falsch]
  function record(id, ok, dir) {
    var s = S.stats[id] || { b: 0, c: 0, w: 0, t: 0 };
    if (ok) { s.c++; s.b = Math.min(5, s.b + 1); } else { s.w++; s.b = 0; }
    if (dir) { var k = dir === 'de-en' ? 'e' : 'g', a = s[k] || (s[k] = [0, 0]); a[ok ? 0 : 1]++; }
    s.t = Date.now();
    S.stats[id] = s; save('stats');
  }

  /* Lernzeit: nur aktive Zeit zählen, lange Pausen zwischen zwei Antworten abschneiden. */
  function tick(cap) { var now = Date.now(); Q.act += Math.max(0, Math.min(now - Q.last, cap || 90000)); Q.last = now; }
  function logFirst(w, ok) {
    if (!Q.sess) {
      Q.sess = { t: Q.t0, s: 0, d: S.set.dir, m: Q.mode, p: [], n: 0, r: 0, o: 0 };
      S.log.push(Q.sess);
      if (S.log.length > 500) S.log.splice(0, S.log.length - 500);
    }
    if (Q.sess.p.indexOf(w.part) < 0) Q.sess.p.push(w.part);
    Q.sess.n++; if (ok) Q.sess.r++;
  }
  function touchLog() { if (Q.sess) { Q.sess.s = Math.max(1, Math.round(Q.act / 1000)); save('log'); } }

  function grade(ok) {
    var it = Q.cur, id = it.w.id;
    Q.answered = true;
    tick();
    if (!(id in Q.first)) {
      Q.undo = { id: id, prev: S.stats[id] ? JSON.parse(JSON.stringify(S.stats[id])) : null, first: true };
      Q.first[id] = ok; Q.firstN++;
      record(id, ok, it.dir);
      logFirst(it.w, ok);
    } else {
      Q.undo = { id: id, first: false };
    }
    touchLog();
    if (ok) markSolved(id);
    else Q.queue.splice(Math.min(3, Q.queue.length), 0, { w: it.w, dir: it.dir, again: true });
    progress();
  }
  function markSolved(id) { if (!Q.solved[id]) { Q.solved[id] = true; Q.solvedN++; } }

  function override() {
    var u = Q.undo;
    if (!u || !Q.answered) return;
    if (u.first) {
      if (u.prev) S.stats[u.id] = u.prev; else delete S.stats[u.id];
      Q.first[u.id] = true;
      record(u.id, true, Q.cur.dir);
      if (Q.sess) Q.sess.r++;
    }
    if (Q.sess) Q.sess.o++;
    touchLog();
    for (var i = 0; i < Q.queue.length; i++) { if (Q.queue[i].again && Q.queue[i].w.id === u.id) { Q.queue.splice(i, 1); break; } }
    markSolved(u.id); Q.undo = null; progress();
    $('#card').className = 'card ok';
    feedback('ok', 'Alles klar, zählt als richtig.');
  }

  function reveal(ok) {
    var it = Q.cur, card = $('#card');
    $('#q-sol-l').textContent = ok === false ? 'Richtig wäre' : 'Lösung';
    $('#q-sol-t').textContent = target(it);
    $('#q-sol-t').lang = it.dir === 'de-en' ? 'en' : 'de';
    $('#q-sol-say').hidden = it.dir !== 'de-en' || !canSpeak;
    $('#q-sol').hidden = false;
    card.className = 'card' + (ok === true ? ' ok' : ok === false ? ' bad shake' : ' flip');
    if (it.dir === 'de-en' && S.set.speak) speak(it.w.en);
  }

  function feedback(kind, msg) {
    var fb = $('#q-fb');
    fb.className = 'fb ' + kind;
    $('#fb-msg').textContent = msg;
    $('#fb-override').hidden = !(kind === 'bad' && Q.mode === 'type' && Q.undo);
    fb.hidden = false;
  }

  function submitTyped() {
    if (!Q) return;
    if (Q.answered) { nextCard(); return; }
    var v = $('#q-input').value;
    if (!v.trim()) return;
    var it = Q.cur, r = check(v, target(it), it.dir === 'de-en' ? 'en' : 'de');
    grade(r.ok);
    reveal(r.ok);
    $('#q-check').hidden = true; $('#q-skip').hidden = true;
    if (r.ok) feedback('ok', PRAISE[Math.floor(Math.random() * PRAISE.length)]);
    else if (r.near) feedback('bad', 'Fast! Achte auf die Schreibweise.');
    else feedback('bad', 'Leider falsch. Du hast „' + v.trim() + '“ geschrieben.');
  }

  function skipTyped() {
    if (!Q || Q.answered) return;
    grade(false); reveal(false);
    $('#q-check').hidden = true; $('#q-skip').hidden = true;
    feedback('bad', 'Kein Problem, das Wort kommt gleich noch einmal.');
    $('#fb-override').hidden = true;
    try { $('#q-input').focus({ preventScroll: true }); } catch (e) { /* egal */ }
  }

  function renderChoices(it) {
    var key = it.dir === 'de-en' ? 'en' : 'de', w = it.w;
    var seen = {}; seen[norm(w[key])] = true;
    var opts = [w];
    var cands = shuffle(active(partWords(w.part))).concat(shuffle(Q.pool), shuffle(Object.keys(WORD).map(function (id) { return WORD[id]; })));
    for (var i = 0; i < cands.length && opts.length < 4; i++) {
      var c = cands[i], k = norm(c[key]);
      if (c.id === w.id || seen[k]) continue;
      seen[k] = true; opts.push(c);
    }
    Q.opts = shuffle(opts);
    $('#q-choices').innerHTML = Q.opts.map(function (o, i) {
      return '<button type="button" class="choice" data-i="' + i + '" lang="' + key + '">' + esc(o[key]) + '</button>';
    }).join('');
  }

  function choose(i) {
    if (!Q || Q.answered || !Q.opts[i]) return;
    var w = Q.cur.w, ok = Q.opts[i].id === w.id;
    grade(ok);
    $$('#q-choices .choice').forEach(function (b, j) {
      b.setAttribute('aria-disabled', 'true');
      if (Q.opts[j].id === w.id) b.classList.add('right');
      else if (j === i) b.classList.add('wrong');
    });
    reveal(ok);
    if (ok) { feedback('ok', PRAISE[Math.floor(Math.random() * PRAISE.length)]); Q.timer = setTimeout(nextCard, 1100); }
    else feedback('bad', 'Leider falsch. Das Wort kommt gleich noch einmal.');
  }

  function flip() {
    if (!Q || Q.flipped) return;
    Q.flipped = true;
    reveal(null);
    $('#q-flip').hidden = true; $('#q-knew').hidden = false; $('#q-again').hidden = false;
  }
  function selfGrade(ok) {
    if (!Q || !Q.flipped || Q.answered) return;
    grade(ok);
    nextCard();
  }

  function finish() {
    clearTimeout(Q.timer);
    tick(30000); touchLog();
    if (canSpeak) try { speechSynthesis.cancel(); } catch (e) { /* egal */ }
    var ids = Q.items.map(function (w) { return w.id; }).filter(function (id) { return id in Q.first; });
    if (!ids.length) { Q = null; show('home'); return; }
    var right = ids.filter(function (id) { return Q.first[id]; }).length, share = right / ids.length;
    $('#r-title').textContent = share === 1 ? 'Perfekt!' : share >= 0.8 ? 'Sehr gut!' : share >= 0.5 ? 'Gut gemacht!' : 'Dranbleiben!';
    $('#r-score').textContent = right;
    $('#r-total').textContent = ids.length;
    $('#r-dots').innerHTML = ids.map(function (id) { return '<i class="' + (Q.first[id] ? 'ok' : 'no') + '"></i>'; }).join('');
    var wrong = ids.filter(function (id) { return !Q.first[id] && WORD[id]; }).map(function (id) { return WORD[id]; });
    Q.wrong = wrong;
    $('#r-wrong-h').hidden = !wrong.length;
    $('#r-wrong').hidden = !wrong.length;
    $('#r-wrong').innerHTML = wrong.map(rowHtml).join('');
    $('#r-again-wrong').hidden = !wrong.length;
    show('result');
  }

  /* ---------- Wortliste ---------- */
  var L = { theme: 'all', q: '' };
  function rowHtml(w) {
    var s = stat(w), b = s ? s.b : 0, hid = !!S.hidden[w.id], dots = '';
    for (var i = 1; i <= 5; i++) dots += '<i' + (i <= b ? ' class="on"' : '') + '></i>';
    return '<li class="wr' + (hid ? ' off' : '') + '"><div class="wt"><b lang="en">' + esc(w.en) + '</b><span lang="de">' + esc(w.de) + '</span>' +
      (w.note ? '<small>' + esc(w.note) + '</small>' : '') + '</div>' +
      '<span class="lv" title="Lernstand ' + b + ' von 5" aria-label="Lernstand ' + b + ' von 5">' + dots + '</span>' +
      (canSpeak ? '<button class="ib" data-act="say" data-id="' + esc(w.id) + '" aria-label="Vorlesen"><svg><use href="#i-say"/></svg></button>' : '') +
      (w.custom
        ? '<button class="ib" data-act="del" data-id="' + esc(w.id) + '" aria-label="Löschen"><svg><use href="#i-trash"/></svg></button>'
        : '<button class="ib" data-act="hide" data-id="' + esc(w.id) + '" aria-pressed="' + hid + '" aria-label="' + (hid ? 'Wieder einblenden' : 'Ausblenden') + '"><svg><use href="#i-' + (hid ? 'eye-off' : 'eye') + '"/></svg></button>') +
      '</li>';
  }
  function renderList() {
    var themes = themeList();
    if (L.theme !== 'all' && !THEME[L.theme]) L.theme = 'all';
    $('#l-chips').innerHTML = [['all', 'Alle']].concat(themes.map(function (t) { return [t.id, themeLabel(t)]; })).map(function (c) {
      return '<button class="chip' + (L.theme === c[0] ? ' on' : '') + '" data-act="chip" data-t="' + c[0] + '">' + c[1] + '</button>';
    }).join('');
    renderListBody();
  }
  function renderListBody() {
    var q = norm(L.q), html = '';
    themeList().forEach(function (t) {
      if (L.theme !== 'all' && L.theme !== t.id) return;
      t.parts.forEach(function (p) {
        var ws = partWords(p.id).filter(function (w) { return !q || norm(w.en).indexOf(q) > -1 || norm(w.de).indexOf(q) > -1; });
        if (!ws.length) return;
        html += '<h3 class="lp" style="--c:' + t.color + '"><span class="pill">' + (t.no ? 'T' + t.no : 'Eigene') + '</span>' + esc(p.title) + '<small>' + ws.length + '</small></h3>' +
          '<ul class="wl">' + ws.map(rowHtml).join('') + '</ul>';
      });
    });
    $('#l-body').innerHTML = html || '<p class="empty">Keine Treffer für „' + esc(L.q) + '“.</p>';
  }

  /* ---------- Eigene Wörter ---------- */
  function partOptions(selected) {
    var html = '<option value="own"' + (selected === 'own' ? ' selected' : '') + '>Eigene Vokabeln (ohne Theme)</option>';
    THEMES.forEach(function (t) {
      html += '<optgroup label="Theme ' + t.no + ': ' + esc(t.title) + '">' + t.parts.map(function (p) {
        return '<option value="' + p.id + '"' + (selected === p.id ? ' selected' : '') + '>' + esc(p.title) + '</option>';
      }).join('') + '</optgroup>';
    });
    return html;
  }
  function renderMore() {
    var last = S.set.lastPart && PART[S.set.lastPart] ? S.set.lastPart : 'own';
    $('#add-part').innerHTML = partOptions(last);
    $('#imp-part').innerHTML = partOptions(last);
    var total = Object.keys(WORD).length, hidden = Object.keys(S.hidden).length;
    var sure = Object.keys(WORD).filter(function (id) { return S.stats[id] && S.stats[id].b >= 3; }).length;
    var seen = Object.keys(WORD).filter(function (id) { return S.stats[id]; }).length;
    $('#m-stats').textContent = total + ' Wörter insgesamt, davon ' + S.custom.length + ' eigene. ' + seen + ' schon geübt, ' + sure + ' sicher' + (hidden ? ', ' + hidden + ' ausgeblendet.' : '.');
    $('#unhide').hidden = !hidden;
  }
  function addCustom(en, de, p) {
    S.custom.push({ id: 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), en: en, de: de, p: p });
  }
  function flash(sel, text, warn) {
    var el = $(sel); el.textContent = text; el.className = 'msg' + (warn ? ' warn' : ''); el.hidden = false;
    clearTimeout(el._t); el._t = setTimeout(function () { el.hidden = true; }, 4000);
  }

  /* ---------- Elternübersicht ---------- */
  /* Eltern-PIN für alle Geräte. Im Code steht nur der Prüfwert: SHA-256 von 'ct6-eltern|' + PIN (Ändern: siehe README). */
  var PARENT_PIN_HASH = '844ec6a6a71fad68228567988aaa1e520b91d6e43a6bb80fa00842673f44f5c7';
  var PARENT_PIN_LEN = 6;
  var PIN_TRIES = 5, PIN_WAIT = 60000;
  function pinHash(pin) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode('ct6-eltern|' + pin)).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) { return (b < 16 ? '0' : '') + b.toString(16); }).join('');
    });
  }
  function pinWait() { return Math.max(0, Math.ceil((S.pinFail.until - Date.now()) / 1000)); }

  var P = { unlocked: false, report: null, reportErr: false, model: null, days: [], day: null, more: 15 };
  var DAY = 86400000;
  var MODE_L = { type: 'Schreiben', choice: 'Auswählen', cards: 'Karteikarten (selbst bewertet)' };
  var DIR_L = { 'de-en': 'DE → EN', 'en-de': 'EN → DE', mix: 'gemischt' };
  var WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  var WDL = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];

  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function num(x) { x = +x; return isFinite(x) ? x : 0; }
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
  function sum(a, f) { return a.reduce(function (x, y) { return x + num(y[f]); }, 0); }
  function dayKey(ts) { var d = new Date(ts); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function dayStart(ts) { var d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); }
  function shiftDay(ts, n) { var d = new Date(ts); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d.getTime(); }
  function daysAgo(ts, now) { return Math.round((dayStart(now) - dayStart(ts)) / DAY); }
  function fmtDate(ts) { var d = new Date(ts); return pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.'; }
  function fmtFull(ts) { return fmtDate(ts) + new Date(ts).getFullYear(); }
  function fmtTime(ts) { var d = new Date(ts); return pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  function fmtDur(sec) {
    var m = Math.round(num(sec) / 60);
    if (sec > 0 && m < 1) return 'unter 1 min';
    if (m < 60) return m + ' min';
    return Math.floor(m / 60) + ' Std' + (m % 60 ? ' ' + m % 60 + ' min' : '');
  }
  function durHtml(sec) {
    var m = Math.round(num(sec) / 60);
    if (m < 60) return (sec > 0 && m < 1 ? '&lt;1' : m) + '<small>min</small>';
    return Math.floor(m / 60) + '<small>Std</small>' + (m % 60 ? ' ' + m % 60 + '<small>min</small>' : '');
  }
  function relDay(ts, now) { var n = daysAgo(ts, now); return n <= 0 ? 'heute' : n === 1 ? 'gestern' : n < 7 ? 'vor ' + n + ' Tagen' : 'am ' + fmtDate(ts); }
  function dayHead(ts, now) { var n = daysAgo(ts, now); return n <= 0 ? 'Heute' : n === 1 ? 'Gestern' : WDL[new Date(ts).getDay()] + ', ' + fmtDate(ts); }

  // Alles, was die Übersicht zeigt, als ein Objekt: lokal berechnet oder aus einem Bericht-Link gelesen.
  function buildModel() {
    var parts = [];
    themeList().forEach(function (t) {
      t.parts.forEach(function (p) {
        var o = { id: p.id, n: 0, sure: 0, learn: 0, c: 0, w: 0, last: 0, e: [0, 0], g: [0, 0] };
        active(partWords(p.id)).forEach(function (w) {
          o.n++;
          var s = stat(w); if (!s) return;
          if (s.b >= 3) o.sure++; else o.learn++;
          o.c += s.c; o.w += s.w; o.last = Math.max(o.last, s.t || 0);
          if (s.e) { o.e[0] += s.e[0]; o.e[1] += s.e[1]; }
          if (s.g) { o.g[0] += s.g[0]; o.g[1] += s.g[1]; }
        });
        parts.push(o);
      });
    });
    var days = {};
    S.log.forEach(function (x) { var k = dayKey(x.t), d = days[k] || (days[k] = { s: 0, n: 0, r: 0 }); d.s += x.s; d.n += x.n; d.r += x.r; });
    var hard = Object.keys(S.stats).map(function (id) {
      var s = S.stats[id], w = WORD[id];
      return w && !S.hidden[id] && s.w > 0 && s.b < 3 ? { en: w.en, de: w.de, w: s.w, c: s.c } : null;
    }).filter(Boolean).sort(function (a, b) { return b.w - a.w || a.c - b.c; }).slice(0, 10);
    return { at: Date.now(), name: S.par.name || '', since: S.log.length ? S.log[0].t : 0, parts: parts, days: days, log: S.log.slice().reverse(), hard: hard };
  }

  /* Bericht-Link: die Daten stehen kompakt im #-Teil der Adresse, der nie an einen Server geht. */
  function b64e(str) {
    var bytes = new TextEncoder().encode(str), bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function b64d(s) {
    s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '=';
    var bin = atob(s), bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }
  function encodeReport(m) {
    var cut = dayKey(shiftDay(m.at, -27)), sec = function (t) { return Math.round(t / 1000); };
    return b64e(JSON.stringify({
      v: 1, a: sec(m.at), nm: m.name, si: sec(m.since),
      p: m.parts.filter(function (x) { return x.n; }).map(function (x) { return [x.id, x.n, x.sure, x.learn, x.c, x.w, sec(x.last), x.e[0], x.e[1], x.g[0], x.g[1]]; }),
      dy: Object.keys(m.days).filter(function (k) { return k >= cut; }).map(function (k) { var d = m.days[k]; return [k, d.s, d.n, d.r]; }),
      l: m.log.slice(0, 30).map(function (x) { return [sec(x.t), x.s, x.d, x.m, x.p.join(','), x.n, x.r, x.o || 0]; }),
      h: m.hard.map(function (x) { return [x.en, x.de, x.w, x.c]; })
    }));
  }
  function decodeReport(s) {
    var o = JSON.parse(b64d(s)), str = function (x) { return String(x == null ? '' : x).slice(0, 200); };
    if (!o || o.v !== 1) throw new Error('Version');
    var days = {};
    (o.dy || []).forEach(function (d) { if (/^\d{4}-\d\d-\d\d$/.test(d[0])) days[d[0]] = { s: num(d[1]), n: num(d[2]), r: num(d[3]) }; });
    return {
      at: num(o.a) * 1000, name: str(o.nm).slice(0, 30), since: num(o.si) * 1000, days: days,
      parts: (o.p || []).filter(function (x) { return own(PART, x[0]); }).map(function (x) {
        return { id: x[0], n: num(x[1]), sure: num(x[2]), learn: num(x[3]), c: num(x[4]), w: num(x[5]), last: num(x[6]) * 1000, e: [num(x[7]), num(x[8])], g: [num(x[9]), num(x[10])] };
      }),
      log: (o.l || []).map(function (x) {
        return { t: num(x[0]) * 1000, s: num(x[1]), d: str(x[2]), m: str(x[3]), p: str(x[4]).split(',').filter(function (id) { return own(PART, id); }), n: num(x[5]), r: num(x[6]), o: num(x[7]) };
      }),
      hard: (o.h || []).map(function (x) { return { en: str(x[0]), de: str(x[1]), w: num(x[2]), c: num(x[3]) }; })
    };
  }

  // Tage rückwärts ab dem Stichtag des Modells, älteste zuerst.
  function lastDays(m, n, offset) {
    var out = [];
    for (var i = n - 1 + offset; i >= offset; i--) {
      var ts = shiftDay(m.at, -i), k = dayKey(ts), d = m.days[k] || {};
      out.push({ key: k, ts: ts, ago: i, s: num(d.s), n: num(d.n), r: num(d.r) });
    }
    return out;
  }
  function partStatus(x) {
    var seen = x.sure + x.learn, share = x.n ? x.sure / x.n : 0;
    if (!seen) return ['n', 'Noch nicht geübt'];
    if (share >= 0.9) return ['m', 'Gemeistert'];
    if (share >= 0.5) return ['g', 'Gut dabei'];
    return ['a', 'Angefangen'];
  }
  function shortTitle(p) { var i = p.title.indexOf(':'); return i > 0 ? p.title.slice(0, i) : p.title; }
  function partsLabel(pids) {
    var groups = [];
    pids.forEach(function (id) {
      var p = PART[id]; if (!p) return;
      var g = groups.filter(function (x) { return x.t === p.theme; })[0];
      if (!g) groups.push(g = { t: p.theme, ps: [] });
      g.ps.push(p);
    });
    if (!groups.length) return 'Übungsrunde';
    var count = pids.length;
    groups.sort(function (a, b) { return (a.t.no || 99) - (b.t.no || 99); });
    groups.forEach(function (g) { g.ps.sort(function (a, b) { return g.t.parts.indexOf(a) - g.t.parts.indexOf(b); }); });
    return groups.map(function (g) {
      if (g.t.id === 'own') return 'Eigene Vokabeln';
      if (count > 4 && groups.length > 1) return themeLabel(g.t);
      if (g.ps.length === g.t.parts.length && g.ps.length > 1) return themeLabel(g.t) + ': alle Teile';
      return themeLabel(g.t) + ': ' + g.ps.map(shortTitle).join(', ');
    }).join(' · ') + (count > 4 && groups.length > 1 ? ' (' + count + ' Teile)' : '');
  }

  function renderParent() {
    var rep = view === 'report', locked = !rep && !P.unlocked;
    $('#p-lock').hidden = !locked;
    $('#p-body').hidden = locked;
    if (locked) {
      $('#p-title').textContent = 'Elternbereich';
      $('#p-sub').textContent = 'Mit PIN geschützt';
      $('#pin-in').value = ''; $('#pin-in-msg').hidden = true;
      if (pinWait()) flash('#pin-in-msg', 'Zu viele falsche Versuche. Bitte ' + pinWait() + ' Sekunden warten.', true);
      setTimeout(function () { if (view === 'parent' && !P.unlocked) try { $('#pin-in').focus({ preventScroll: true }); } catch (e) { /* egal */ } }, 50);
      return;
    }
    $('#p-rbar').hidden = !rep;
    $('#p-admin').hidden = rep;
    var m = rep ? P.report : buildModel();
    $('#p-content').hidden = !m;
    if (!m) {
      $('#p-title').textContent = 'Lernbericht';
      $('#p-sub').textContent = 'Konnte nicht gelesen werden';
      $('#p-rbar-t').textContent = 'Dieser Bericht-Link ist unvollständig oder beschädigt. Lass dir den Bericht bitte noch einmal schicken.';
      return;
    }
    P.model = m;
    $('#p-title').textContent = rep ? 'Lernbericht' : 'Elternübersicht';
    $('#p-sub').textContent = (m.name ? m.name + ' · ' : '') + (rep ? 'Stand: ' + WD[new Date(m.at).getDay()] + ', ' + fmtFull(m.at) + ', ' + fmtTime(m.at) + ' Uhr' : 'Lernstand auf diesem Gerät');
    if (rep) $('#p-rbar-t').textContent = 'Empfangener Bericht. Er zeigt den Stand zum Zeitpunkt des Sendens.';
    renderKpis(m); renderChart(m); renderParts(m); renderHard(m); renderLog(m);
    if (!rep) renderAdmin();
  }

  function renderKpis(m) {
    var wk = lastDays(m, 7, 0), prev = lastDays(m, 7, 7);
    var secs = sum(wk, 's'), n = sum(wk, 'n'), r = sum(wk, 'r');
    var activeDays = wk.filter(function (d) { return d.n > 0; }).length;
    var streak = 0;
    for (var i = 0; i < 400; i++) {
      var d = m.days[dayKey(shiftDay(m.at, -i))];
      if (d && d.n) streak++; else if (i > 0) break;
    }
    var lastT = m.log.length ? m.log[0].t : 0;
    var tot = sum(m.parts, 'n'), sure = sum(m.parts, 'sure');
    var tiles = [
      ['Lernzeit · 7 Tage', durHtml(secs), 'Woche davor: ' + fmtDur(sum(prev, 's'))],
      ['Aktive Tage · 7 Tage', activeDays + '<small>von 7</small>', streak > 1 ? streak + ' Tage in Folge geübt' : lastT ? 'Zuletzt geübt ' + relDay(lastT, m.at) : 'Noch keine Runde'],
      ['Abgefragt · 7 Tage', n + '<small>' + (n === 1 ? 'Wort' : 'Wörter') + '</small>', n ? pct(r, n) + ' % beim ersten Versuch richtig' : 'Diese Woche noch nichts'],
      ['Sicher gelernt', sure + '<small>von ' + tot + '</small>', pct(sure, tot) + ' % aller Wörter']
    ];
    $('#p-kpis').innerHTML = tiles.map(function (t) { return '<div class="kpi"><span>' + t[0] + '</span><b>' + t[1] + '</b><em>' + t[2] + '</em></div>'; }).join('');
  }

  function niceTop(min) { var st = [5, 10, 15, 20, 30, 45, 60, 90, 120, 180, 240]; for (var i = 0; i < st.length; i++) if (min <= st[i]) return st[i]; return Math.ceil(min / 60) * 60; }
  function renderChart(m) {
    var ds = P.days = lastDays(m, 14, 0);
    var top = niceTop(Math.max.apply(null, ds.map(function (d) { return d.s / 60; }).concat([1])));
    if (!P.day || !ds.some(function (d) { return d.key === P.day; })) P.day = ds[ds.length - 1].key;
    $('#p-chart').innerHTML = '<div class="grid" aria-hidden="true"><span>' + (top >= 60 && top % 60 === 0 ? top / 60 + ' Std' : top + ' min') + '</span></div>' + ds.map(function (d) {
      var h = d.s ? Math.max(3, Math.min(100, d.s / 60 / top * 100)) : 0;
      return '<button class="col' + (d.key === P.day ? ' on' : '') + '" data-act="pday" data-d="' + d.key + '" aria-pressed="' + (d.key === P.day) + '" aria-label="' + esc(dayText(d)) + '">' +
        (h ? '<i style="height:' + h.toFixed(1) + '%"></i>' : '') + '</button>';
    }).join('');
    $('#p-xl').innerHTML = ds.map(function (d) { return '<span' + (d.ago === 0 ? ' class="today"' : '') + '>' + WD[new Date(d.ts).getDay()] + '</span>'; }).join('');
    renderDay();
  }
  function dayText(d) {
    var head = d.ago === 0 ? 'Heute' : d.ago === 1 ? 'Gestern' : WDL[new Date(d.ts).getDay()] + ', ' + fmtDate(d.ts);
    if (!d.n) return head + ': nicht geübt';
    return head + ': ' + fmtDur(d.s) + ' · ' + plural(d.n, 'Wort', 'Wörter') + ' · ' + pct(d.r, d.n) + ' % richtig';
  }
  function renderDay() {
    var d = P.days.filter(function (x) { return x.key === P.day; })[0];
    $('#p-day').textContent = d ? dayText(d) : '';
    $$('#p-chart .col').forEach(function (b) { var on = b.getAttribute('data-d') === P.day; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  }

  function renderParts(m) {
    var byId = {}, html = '';
    m.parts.forEach(function (x) { byId[x.id] = x; });
    THEMES.concat([OWN]).forEach(function (t) {
      var ps = t.parts.map(function (p) { return byId[p.id]; }).filter(function (x) { return x && x.n; });
      if (!ps.length) return;
      html += '<div class="pt" style="--c:' + t.color + '"><div class="pt-h"><span class="pill">' + themeLabel(t) + '</span><b>' + esc(t.title) + '</b>' +
        '<span class="pct">' + pct(sum(ps, 'sure'), sum(ps, 'n')) + ' %<small>sicher</small></span></div>' +
        ps.map(function (x) { return partRow(x, m); }).join('') + '</div>';
    });
    $('#p-parts').innerHTML = html;
  }
  function partRow(x, m) {
    var p = PART[x.id], seen = x.sure + x.learn, st = partStatus(x), rest = Math.max(0, x.n - seen);
    var seg = function (cls, v) { return v > 0 ? '<i class="s-' + cls + '" style="flex-grow:' + v + '"></i>' : ''; };
    var lines = [];
    if (!seen) lines.push(plural(x.n, 'Wort', 'Wörter'));
    else {
      lines.push(x.sure + ' von ' + x.n + ' Wörtern sicher · zuletzt ' + relDay(x.last, m.at));
      var e = x.e[0] + x.e[1], g = x.g[0] + x.g[1];
      var dirs = [e ? 'DE → EN ' + pct(x.e[0], e) + ' %' : '', g ? 'EN → DE ' + pct(x.g[0], g) + ' %' : ''].filter(Boolean).join(', ');
      lines.push(pct(x.c, x.c + x.w) + ' % richtig' + (dirs ? ' (' + dirs + ')' : ''));
      if (st[0] === 'm' && m.at - x.last > 21 * DAY) lines.push('Länger nicht geübt, eine Wiederholung lohnt sich.');
    }
    return '<div class="pr"><div class="pr-t"><span>' + esc(p.title) + '</span><em class="badge b-' + st[0] + '">' + st[1] + '</em></div>' +
      '<div class="bar3" role="img" aria-label="' + x.sure + ' sicher, ' + x.learn + ' am Lernen, ' + rest + ' noch nicht geübt">' + seg('sure', x.sure) + seg('learn', x.learn) + seg('new', rest) + '</div>' +
      lines.map(function (l) { return '<p class="pr-m">' + esc(l) + '</p>'; }).join('') + '</div>';
  }

  function renderHard(m) {
    $('#p-hard').innerHTML = m.hard.map(function (x) {
      return '<li class="wr"><div class="wt"><b lang="en">' + esc(x.en) + '</b><span lang="de">' + esc(x.de) + '</span></div>' +
        '<span class="hc"><b>' + x.w + '× falsch</b>' + (x.c ? '<small>' + x.c + '× richtig</small>' : '') + '</span></li>';
    }).join('');
    $('#p-hard').hidden = !m.hard.length;
    $('#p-hard-empty').hidden = !!m.hard.length;
  }

  function renderLog(m) {
    var html = '', cur = '';
    m.log.slice(0, P.more).forEach(function (x) {
      var k = dayKey(x.t);
      if (k !== cur) { html += (cur ? '</ul>' : '') + '<h3 class="lday">' + dayHead(x.t, m.at) + '</h3><ul class="wl">'; cur = k; }
      html += '<li class="lg"><span class="lg-time">' + fmtTime(x.t) + '</span><div class="lg-w"><b>' + esc(partsLabel(x.p)) + '</b>' +
        '<span>' + [own(MODE_L, x.m) ? MODE_L[x.m] : '', own(DIR_L, x.d) ? DIR_L[x.d] : '', fmtDur(x.s)].filter(Boolean).join(' · ') + '</span>' +
        (x.o ? '<small>' + x.o + '× „Ich hatte recht“ getippt</small>' : '') + '</div>' +
        '<span class="lg-r"><b>' + x.r + '/' + x.n + '</b><small>' + pct(x.r, x.n) + ' %</small></span></li>';
    });
    if (cur) html += '</ul>';
    $('#p-log').innerHTML = html || '<p class="empty">Noch keine Übungsrunden aufgezeichnet. Jede Runde erscheint hier mit Uhrzeit, Dauer und Ergebnis.</p>';
    $('#p-more').hidden = m.log.length <= P.more;
    $('#p-since').textContent = m.since ? 'Aufgezeichnet seit ' + fmtFull(m.since) + '. Ergebnis = Wörter beim ersten Versuch richtig.' : '';
    $('#p-since').hidden = !m.since;
  }

  function renderAdmin() {
    if (document.activeElement !== $('#par-name')) $('#par-name').value = S.par.name || '';
    $('#reset-confirm').hidden = true; $('#reset').hidden = false;
  }

  function shareReport() {
    var m = buildModel(), url = location.href.split('#')[0] + '#bericht=' + encodeReport(m);
    var wk = lastDays(m, 7, 0), secs = sum(wk, 's'), n = sum(wk, 'n'), r = sum(wk, 'r');
    var text = 'Lernbericht Vokabeltrainer' + (m.name ? ' von ' + m.name : '') + ', Stand ' + fmtFull(m.at) + ': ' +
      (n ? 'in den letzten 7 Tagen ' + fmtDur(secs) + ' geübt, ' + plural(n, 'Wort', 'Wörter') + ' abgefragt (' + pct(r, n) + ' % richtig). ' : 'in den letzten 7 Tagen nicht geübt. ') +
      sum(m.parts, 'sure') + ' von ' + sum(m.parts, 'n') + ' Wörtern sicher.';
    var out = $('#share-out');
    function manual() {
      out.value = url; out.hidden = false;
      try { out.focus(); out.select(); } catch (e) { /* egal */ }
      flash('#share-msg', 'Link unten markiert: kopieren und dir z. B. per Nachricht schicken.');
    }
    function copy() {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text + '\n' + url).then(function () { out.hidden = true; flash('#share-msg', 'Link kopiert. Jetzt z. B. in WhatsApp oder iMessage einfügen.'); }, manual);
      } else manual();
    }
    if (navigator.share) {
      try {
        navigator.share({ title: 'Lernbericht', text: text, url: url }).catch(function (e) { if (!e || e.name !== 'AbortError') copy(); });
      } catch (e) { copy(); }
    } else copy();
  }

  function openReport() {
    var h = location.hash, i = h.indexOf('bericht=');
    if (i < 0) return false;
    try { P.report = decodeReport(h.slice(i + 8)); } catch (e) { P.report = null; }
    show('report');
    return true;
  }
  function closeReport() {
    P.report = null;
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; }
    show('home');
  }

  /* ---------- Ereignisse ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('button') : null;
    if (!b) return;

    if (b.hasAttribute('data-k')) {
      var k = b.getAttribute('data-k'), v = b.getAttribute('data-v');
      S.set[k] = k === 'count' ? +v : v; save('set'); renderHome(); return;
    }
    if (b.hasAttribute('data-tab')) { show(b.getAttribute('data-tab')); return; }

    var act = b.getAttribute('data-act');
    if (act === 'open') {
      var tid = b.getAttribute('data-t'); openThemes[tid] = !openThemes[tid]; renderHome();
    } else if (act === 'all') {
      var t = THEME[b.getAttribute('data-t')], ids = t.parts.map(function (p) { return p.id; });
      var allOn = ids.every(function (id) { return S.set.sel.indexOf(id) > -1; });
      S.set.sel = allOn ? S.set.sel.filter(function (id) { return ids.indexOf(id) < 0; }) : S.set.sel.concat(ids.filter(function (id) { return S.set.sel.indexOf(id) < 0; }));
      openThemes[t.id] = true; save('set'); renderHome();
    } else if (act === 'part') {
      var pid = b.getAttribute('data-p'), at = S.set.sel.indexOf(pid);
      if (at > -1) S.set.sel.splice(at, 1); else S.set.sel.push(pid);
      save('set'); renderHome();
    } else if (act === 'chip') {
      L.theme = b.getAttribute('data-t'); renderList();
    } else if (act === 'say') {
      var sw = WORD[b.getAttribute('data-id')]; if (sw) speak(sw.en);
    } else if (act === 'hide') {
      var hid = b.getAttribute('data-id');
      if (S.hidden[hid]) delete S.hidden[hid]; else S.hidden[hid] = 1;
      save('hidden');
      var li = b.closest('li'); if (li && WORD[hid]) li.outerHTML = rowHtml(WORD[hid]);
    } else if (act === 'del') {
      if (!b.classList.contains('armed')) {
        b.classList.add('armed'); b.setAttribute('aria-label', 'Zum Löschen noch einmal tippen');
        setTimeout(function () { b.classList.remove('armed'); }, 3000);
        return;
      }
      var did = b.getAttribute('data-id');
      S.custom = S.custom.filter(function (c) { return c.id !== did; });
      delete S.stats[did];
      save('custom'); save('stats'); rebuildCustom(); renderList();
    } else if (act === 'pday') {
      P.day = b.getAttribute('data-d'); renderDay();
    } else if (b.classList.contains('choice')) {
      choose(+b.getAttribute('data-i'));
    }
  });
  document.addEventListener('mouseover', function (e) {
    var b = e.target.closest ? e.target.closest('[data-act="pday"]') : null;
    if (b && b.getAttribute('data-d') !== P.day) { P.day = b.getAttribute('data-d'); renderDay(); }
  });

  $('#start').addEventListener('click', function () { startQuiz(pickRound()); });
  $('#opt-speak').addEventListener('change', function (e) { S.set.speak = e.target.checked; save('set'); });
  $('#install-x').addEventListener('click', function () { S.set.hint = true; save('set'); $('#install').hidden = true; });

  $('#f-type').addEventListener('submit', function (e) { e.preventDefault(); submitTyped(); });
  $('#q-skip').addEventListener('click', skipTyped);
  $('#fb-next').addEventListener('click', function () { if (Q) nextCard(); });
  $('#fb-override').addEventListener('click', override);
  $('#q-flip').addEventListener('click', flip);
  $('#q-knew').addEventListener('click', function () { selfGrade(true); });
  $('#q-again').addEventListener('click', function () { selfGrade(false); });
  $('#card').addEventListener('click', function (e) { if (Q && Q.mode === 'cards' && !Q.flipped && !e.target.closest('button')) flip(); });
  $('#q-say').addEventListener('click', function () { if (Q) speak(Q.cur.w.en); });
  $('#q-sol-say').addEventListener('click', function () { if (Q) speak(Q.cur.w.en); });
  $('#q-close').addEventListener('click', function () { if (Q) finish(); });

  $('#r-again-wrong').addEventListener('click', function () { if (Q && Q.wrong.length) startQuiz(shuffle(Q.wrong)); });
  $('#r-again').addEventListener('click', function () { startQuiz(pickRound()); });
  $('#r-home').addEventListener('click', function () { Q = null; show('home'); });

  $('#l-search').addEventListener('input', function (e) { L.q = e.target.value; renderListBody(); });

  $('#f-add').addEventListener('submit', function (e) {
    e.preventDefault();
    var en = $('#add-en').value.trim(), de = $('#add-de').value.trim(), p = $('#add-part').value;
    if (!en || !de) return;
    addCustom(en, de, p);
    S.set.lastPart = p; save('set'); save('custom'); rebuildCustom();
    if (S.set.sel.indexOf(p) < 0 && p === 'own') S.set.sel.push('own');
    save('set');
    $('#add-en').value = ''; $('#add-de').value = '';
    flash('#add-msg', '„' + en + '“ wurde zu „' + PART[p].title + '“ hinzugefügt.');
    renderMore();
    $('#add-en').focus();
  });

  $('#f-imp').addEventListener('submit', function (e) {
    e.preventDefault();
    var p = $('#imp-part').value, added = 0, skipped = 0;
    $('#imp-text').value.split('\n').forEach(function (line) {
      line = line.trim(); if (!line) return;
      var m = line.match(/^(.+?)\s*(?:=|\t|;)\s*(.+)$/);
      if (!m || !m[1].trim() || !m[2].trim()) { skipped++; return; }
      addCustom(m[1].trim(), m[2].trim(), p); added++;
    });
    if (!added) { flash('#imp-msg', 'Keine Zeile erkannt. Schreib z. B.: guest = der Gast', true); return; }
    S.set.lastPart = p;
    if (p === 'own' && S.set.sel.indexOf('own') < 0) S.set.sel.push('own');
    save('set'); save('custom'); rebuildCustom();
    $('#imp-text').value = '';
    flash('#imp-msg', plural(added, 'Wort', 'Wörter') + ' übernommen' + (skipped ? ', ' + skipped + ' Zeile(n) ohne „=“ übersprungen.' : '.'));
    renderMore();
  });

  $('#unhide').addEventListener('click', function () { S.hidden = {}; save('hidden'); renderMore(); flash('#m-msg', 'Alle Wörter sind wieder eingeblendet.'); });

  // Elternbereich
  var pinBusy = false;
  $('#f-unlock').addEventListener('submit', function (e) {
    e.preventDefault();
    var inp = $('#pin-in'), v = inp.value.trim();
    if (!v || pinBusy) return;
    if (pinWait()) { inp.value = ''; flash('#pin-in-msg', 'Zu viele falsche Versuche. Bitte ' + pinWait() + ' Sekunden warten.', true); return; }
    if (!window.crypto || !crypto.subtle) { flash('#pin-in-msg', 'Die PIN lässt sich nur über https prüfen.', true); return; }
    pinBusy = true;
    pinHash(v).then(function (h) {
      pinBusy = false;
      if (h === PARENT_PIN_HASH) {
        S.pinFail = { n: 0, until: 0 }; store.set('pinfail', S.pinFail);
        P.unlocked = true; renderParent(); window.scrollTo(0, 0);
        return;
      }
      S.pinFail.n++;
      if (S.pinFail.n >= PIN_TRIES) { S.pinFail = { n: 0, until: Date.now() + PIN_WAIT }; }
      store.set('pinfail', S.pinFail);
      inp.value = '';
      flash('#pin-in-msg', pinWait() ? 'Zu viele falsche Versuche. Bitte ' + pinWait() + ' Sekunden warten.' : 'Falsche PIN.', true);
    }, function () { pinBusy = false; flash('#pin-in-msg', 'Die PIN konnte nicht geprüft werden.', true); });
  });
  // Sobald die PIN vollständig ist, gleich prüfen.
  $('#pin-in').addEventListener('input', function (e) {
    if (e.target.value.trim().length === PARENT_PIN_LEN) {
      var f = $('#f-unlock');
      if (f.requestSubmit) f.requestSubmit(); else f.dispatchEvent(new Event('submit', { cancelable: true }));
    }
  });
  $('#par-name').addEventListener('change', function (e) {
    S.par.name = e.target.value.trim().slice(0, 30); save('par');
    $('#p-sub').textContent = (S.par.name ? S.par.name + ' · ' : '') + 'Lernstand auf diesem Gerät';
  });
  $('#share').addEventListener('click', shareReport);
  $('#p-more').addEventListener('click', function () { P.more += 30; renderLog(P.model); });
  $('#p-close').addEventListener('click', closeReport);
  $('#reset').addEventListener('click', function () { $('#reset-confirm').hidden = false; $('#reset').hidden = true; });
  $('#reset-no').addEventListener('click', function () { $('#reset-confirm').hidden = true; $('#reset').hidden = false; });
  $('#reset-yes').addEventListener('click', function () {
    S.stats = {}; S.log = []; save('stats'); save('log'); renderParent(); flash('#reset-msg', 'Lernstand und Verlauf wurden gelöscht.');
  });
  // Beim Wechsel in eine andere App wieder sperren.
  document.addEventListener('visibilitychange', function () {
    if (document.hidden && P.unlocked) { P.unlocked = false; if (view === 'parent') renderParent(); }
  });
  window.addEventListener('hashchange', openReport);

  document.addEventListener('keydown', function (e) {
    if (view !== 'quiz' || !Q || e.metaKey || e.ctrlKey || e.altKey) return;
    if (Q.mode === 'choice' && !Q.answered && /^[1-4]$/.test(e.key)) { choose(+e.key - 1); e.preventDefault(); }
    else if (Q.mode !== 'type' && e.key === 'Enter' && Q.answered) { nextCard(); e.preventDefault(); }
    else if (Q.mode === 'cards' && !Q.flipped && (e.key === ' ' || e.key === 'Enter')) { flip(); e.preventDefault(); }
  });

  /* ---------- Start ---------- */
  if (!openReport()) show('home');
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    var regSW = function () { try { navigator.serviceWorker.register('sw.js').catch(function () {}); } catch (e) { /* Sandbox */ } };
    // In der geschützten Fassung startet die App erst nach dem Entsperren, also nach "load".
    if (document.readyState === 'complete') regSW(); else window.addEventListener('load', regSW);
  }
})();
