/* Jupiter site chat for ekaistone.com (2026-12-14).
   Replaces the GHL support bubble after a real lead (Natasha) was missed.
   Talks to n8n "Site chat · ARIA on ekaistone.com" (POST /webhook/site-chat).
   No message cap. Every hot lead, new contact detail and long chat alerts Ekai (text, GHL push, email).
   Public API: window.JRSChat.open(prefill?), window.JRSChat.send(text) */
(function () {
  if (window.JRSChat) return;
  var API = 'https://ekaistone.app.n8n.cloud/webhook/site-chat';
  var AVATAR = 'https://cdn.jsdelivr.net/gh/ekaionjupiter/ekaistone-site-assets@main/people/ekai-author-r47c-1x1.webp';
  var HIDE = /^\/(hops(\/upgrade|\/launch-2-payments)?|telehealth(\/[a-z0-9-]+)?|finance-ops-blueprint|portal(\/.*)?|strategy-session(\/.*)?)\/?$/;
  var BLUE = '#1553D6', INK = '#0B1B3A', CREAM = '#F5F0E6';
  var K_SID = 'jrs_chat_sid', K_LOG = 'jrs_chat_log', K_OPEN = 'jrs_chat_open', K_UTM = 'jrs_chat_utm', K_TEASE = 'jrs_chat_teased', K_LEAD = 'jrs_chat_lead';

  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) { return null; } }
  function rid(n) { var a = 'abcdefghijklmnopqrstuvwxyz0123456789', s = ''; var c = window.crypto && crypto.getRandomValues ? crypto.getRandomValues(new Uint8Array(n)) : null; for (var i = 0; i < n; i++) s += a[(c ? c[i] : Math.floor(Math.random() * 256)) % 36]; return s; }
  var isTest = /[?&]chattest=1/.test(location.search);
  var sid = ls(K_SID);
  if (!sid || (isTest && sid.indexOf('qa_') !== 0)) { sid = (isTest ? 'qa_' : 'web_') + rid(24); ls(K_SID, sid); ls(K_LOG, null); }
  if (!ls(K_UTM)) {
    var q = new URLSearchParams(location.search), u = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid'].forEach(function (k) { if (q.get(k)) u[k] = q.get(k).slice(0, 120); });
    u.landing = location.pathname; u.ref = (document.referrer || '').slice(0, 200);
    ls(K_UTM, JSON.stringify(u));
  }
  var log = []; try { log = JSON.parse(ls(K_LOG) || '[]') || []; } catch (e) { log = []; }
  function saveLog() { ls(K_LOG, JSON.stringify(log.slice(-80))); }

  var WELCOME = "Hey, I'm Ekai's AI assistant. Ask me anything about your offer, funnel, Instagram sales agent or pricing. I answer in seconds, and Ekai sees every chat.";
  var STARTERS = ['What do you build?', 'What does it cost?', 'Build my IG sales agent', 'I need help with a purchase'];

  var host = document.createElement('div');
  host.id = 'jrs-chat';
  host.style.cssText = 'position:fixed;z-index:2147483000;right:0;bottom:0;width:0;height:0;';
  var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
  var css = '' +
    ':host,*{box-sizing:border-box}' +
    '.f{font-family:Geist,"Geist Placeholder",Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;color:' + INK + ';-webkit-font-smoothing:antialiased}' +
    '.launch{position:fixed;right:18px;bottom:18px;display:flex;align-items:center;gap:10px;height:52px;padding:0 18px 0 6px;border-radius:999px;border:1px solid rgba(255,255,255,.75);background:' + BLUE + ';color:#fff;font-size:15px;font-weight:600;cursor:pointer;box-shadow:0 10px 30px rgba(7,27,58,.28);transition:transform .2s ease,box-shadow .2s ease}' +
    '.launch:hover{transform:translateY(-2px);box-shadow:0 14px 36px rgba(7,27,58,.32)}' +
    '.launch img{width:40px;height:40px;border-radius:50%;object-fit:cover;border:2px solid rgba(255,255,255,.9);background:#dbe6fb}' +
    '.dot{position:absolute;left:36px;top:6px;width:11px;height:11px;border-radius:50%;background:#22C55E;border:2px solid ' + BLUE + '}' +
    '.tease{position:fixed;right:18px;bottom:80px;max-width:280px;background:#fff;border:1px solid rgba(11,27,58,.1);border-radius:16px;padding:12px 34px 12px 14px;font-size:14px;line-height:1.4;box-shadow:0 12px 32px rgba(7,27,58,.16);cursor:pointer;animation:up .35s ease}' +
    '.tease .x{position:absolute;right:6px;top:6px;width:24px;height:24px;border:0;background:none;color:#667085;font-size:16px;cursor:pointer}' +
    '.panel{position:fixed;right:18px;bottom:18px;width:400px;height:min(660px,calc(100vh - 36px));display:flex;flex-direction:column;background:' + CREAM + ';border:1px solid rgba(11,27,58,.1);border-radius:22px;overflow:hidden;box-shadow:0 24px 70px rgba(7,27,58,.30);animation:up .28s cubic-bezier(.16,1,.3,1)}' +
    '@keyframes up{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}' +
    '.hd{display:flex;align-items:center;gap:12px;padding:14px 14px 14px 16px;background:linear-gradient(180deg,#E4EEFF,#F5F0E6)}' +
    '.hd img{width:42px;height:42px;border-radius:50%;object-fit:cover;background:#dbe6fb}' +
    '.hd .t{flex:1;min-width:0}.hd .n{font-family:"Instrument Serif",Georgia,serif;font-size:22px;line-height:1.05}' +
    '.hd .s{font-size:12.5px;color:#475467;margin-top:3px;display:flex;align-items:center;gap:6px}.hd .s i{width:8px;height:8px;border-radius:50%;background:#22C55E;display:inline-block}' +
    '.ib{width:36px;height:36px;border-radius:50%;border:0;background:rgba(11,27,58,.06);color:' + INK + ';font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center}.ib:hover{background:rgba(11,27,58,.12)}' +
    '.body{flex:1;overflow-y:auto;padding:16px 14px 8px;scroll-behavior:smooth;overscroll-behavior:contain}' +
    '.m{display:flex;margin:0 0 10px}.m.u{justify-content:flex-end}' +
    '.b{max-width:86%;padding:10px 14px;border-radius:18px;font-size:15px;line-height:1.5;white-space:pre-wrap;word-wrap:break-word;overflow-wrap:anywhere}' +
    '.m.a .b{background:#fff;border:1px solid rgba(11,27,58,.08);border-bottom-left-radius:6px}' +
    '.m.u .b{background:' + BLUE + ';color:#fff;border-bottom-right-radius:6px}' +
    '.b a{color:' + BLUE + ';text-decoration:underline;text-underline-offset:2px}.m.u .b a{color:#fff}' +
    '.typing{display:flex;align-items:center;gap:10px;margin:0 0 10px;font-size:13px;color:#667085}' +
    '.dots{display:flex;gap:4px;padding:12px 14px;background:#fff;border:1px solid rgba(11,27,58,.08);border-radius:18px;border-bottom-left-radius:6px}' +
    '.dots span{width:7px;height:7px;border-radius:50%;background:#98A2B3;animation:bl 1.2s infinite}.dots span:nth-child(2){animation-delay:.15s}.dots span:nth-child(3){animation-delay:.3s}' +
    '@keyframes bl{0%,60%,100%{opacity:.3;transform:none}30%{opacity:1;transform:translateY(-3px)}}' +
    '.chips{display:flex;flex-wrap:wrap;gap:8px;margin:2px 0 12px}' +
    '.chip{border:1px solid rgba(21,83,214,.35);background:#fff;color:' + BLUE + ';border-radius:999px;padding:8px 13px;font-size:13.5px;font-weight:500;cursor:pointer;font-family:inherit;text-align:left}.chip:hover{background:#EEF3FF}' +
    '.err{font-size:13px;color:#B42318;margin:0 0 10px}.err button{margin-left:6px;border:0;background:none;color:' + BLUE + ';text-decoration:underline;cursor:pointer;font:inherit}' +
    '.ft{padding:10px 12px 12px;background:' + CREAM + ';border-top:1px solid rgba(11,27,58,.07)}' +
    '.row{display:flex;align-items:flex-end;gap:8px;background:#fff;border:1px solid rgba(11,27,58,.14);border-radius:18px;padding:6px 6px 6px 14px}.row:focus-within{border-color:' + BLUE + ';box-shadow:0 0 0 3px rgba(21,83,214,.12)}' +
    'textarea{flex:1;border:0;outline:0;resize:none;font:inherit;font-size:16px;line-height:1.4;max-height:120px;min-height:24px;padding:6px 0;background:transparent;color:' + INK + '}' +
    '.send{width:38px;height:38px;border-radius:50%;border:0;background:' + BLUE + ';color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;flex:none}.send:disabled{opacity:.4;cursor:default}' +
    '.note{font-size:11.5px;color:#667085;text-align:center;margin-top:8px}.note a{color:#475467}' +
    '.hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}' +
    '@media (max-width:640px){.panel{right:0;bottom:0;width:100%;height:100%;height:100dvh;border-radius:0;border:0}.launch{right:14px;bottom:14px;height:52px;width:52px;padding:0;justify-content:center}.launch .lbl{display:none}.launch img{width:44px;height:44px}.dot{left:36px;top:3px}.tease{right:14px;bottom:76px;max-width:calc(100vw - 28px)}}' +
    '@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}';
  var st = document.createElement('style'); st.textContent = css; root.appendChild(st);
  var wrap = document.createElement('div'); wrap.className = 'f'; root.appendChild(wrap);

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function linkify(t) {
    return esc(t).replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)\]'"])/g, function (u) {
      var internal = /^https?:\/\/(www\.)?ekaistone\.com/i.test(u);
      return '<a href="' + u + '"' + (internal ? '' : ' target="_blank" rel="noopener"') + '>' + u.replace(/^https?:\/\/(www\.)?/, '') + '</a>';
    }).replace(/([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g, '<a href="mailto:$1">$1</a>');
  }

  var open = ss(K_OPEN) === '1', busy = false, chips = log.length ? [] : STARTERS.slice(), lastErr = null, pending = null, statusTimer = null;
  var el = {};

  function render() {
    if (HIDE.test(location.pathname)) { wrap.innerHTML = ''; return; }
    if (!open) {
      wrap.innerHTML = '<button class="launch" aria-label="Chat with Ekai\'s AI assistant"><img alt="" src="' + AVATAR + '"><span class="dot"></span><span class="lbl">Ask me anything</span></button>' + (el.tease ? '<div class="tease" role="button" tabindex="0">' + esc(el.tease) + '<button class="x" aria-label="Dismiss">×</button></div>' : '');
      wrap.querySelector('.launch').onclick = function () { setOpen(true); };
      var t = wrap.querySelector('.tease');
      if (t) { t.onclick = function (e) { if (e.target.className === 'x') { el.tease = null; render(); return; } el.tease = null; setOpen(true); }; }
      return;
    }
    wrap.innerHTML =
      '<div class="panel" role="dialog" aria-label="Chat with Ekai\'s AI assistant">' +
      '<div class="hd"><img alt="Ekai Stone" src="' + AVATAR + '"><div class="t"><div class="n">Ekai\'s AI assistant</div><div class="s"><i></i>Replies in seconds. Ekai sees every chat.</div></div>' +
      '<button class="ib" data-a="close" aria-label="Close chat">×</button></div>' +
      '<div class="body" aria-live="polite"></div>' +
      '<div class="ft"><div class="row"><input class="hp" tabindex="-1" autocomplete="off" aria-hidden="true" name="website_url"><textarea rows="1" placeholder="Type your question…" aria-label="Your message" maxlength="4000"></textarea>' +
      '<button class="send" aria-label="Send"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>' +
      '<div class="note">AI assistant for Ekai Stone. <a href="https://ekaistone.com/privacy">Privacy</a></div></div></div>';
    el.body = wrap.querySelector('.body'); el.ta = wrap.querySelector('textarea'); el.send = wrap.querySelector('.send'); el.hp = wrap.querySelector('.hp');
    wrap.querySelector('[data-a=close]').onclick = function () { setOpen(false); };
    el.send.onclick = function () { submit(); };
    el.ta.oninput = function () { grow(); el.send.disabled = !el.ta.value.trim() || busy; };
    el.ta.onkeydown = function (e) { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); submit(); } if (e.key === 'Escape') setOpen(false); };
    if (pending) { el.ta.value = pending; pending = null; }
    el.send.disabled = !el.ta.value.trim() || busy;
    drawBody();
    setTimeout(function () { try { el.ta.focus({ preventScroll: true }); grow(); } catch (e) {} }, 60);
  }
  function grow() { if (!el.ta) return; el.ta.style.height = 'auto'; el.ta.style.height = Math.min(el.ta.scrollHeight, 120) + 'px'; }
  function drawBody() {
    if (!el.body || !open) return;
    var h = '<div class="m a"><div class="b">' + linkify(WELCOME) + '</div></div>';
    log.forEach(function (m) { h += '<div class="m ' + (m.r === 'u' ? 'u' : 'a') + '"><div class="b">' + linkify(m.t) + '</div></div>'; });
    if (busy) h += '<div class="typing"><div class="dots"><span></span><span></span><span></span></div><span class="stat">' + esc(el.stat || '') + '</span></div>';
    if (lastErr) h += '<div class="err">' + esc(lastErr) + '<button data-a="retry">Try again</button></div>';
    if (!busy && !lastErr && chips.length) h += '<div class="chips">' + chips.map(function (c) { return '<button class="chip">' + esc(c) + '</button>'; }).join('') + '</div>';
    el.body.innerHTML = h;
    Array.prototype.forEach.call(el.body.querySelectorAll('.chip'), function (b) { b.onclick = function () { submit(b.textContent); }; });
    var r = el.body.querySelector('[data-a=retry]'); if (r) r.onclick = function () { retry(); };
    el.body.scrollTop = el.body.scrollHeight;
  }
  function setOpen(v) {
    open = v; ss(K_OPEN, v ? '1' : null); el.tease = null; ss(K_TEASE, '1'); render();
    if (v) track('chat_open');
  }
  function track(name, extra) {
    try { if (window.gtag) window.gtag('event', name, Object.assign({ event_category: 'site_chat' }, extra || {})); } catch (e) {}
  }
  function fireLead() {
    if (ls(K_LEAD)) return; ls(K_LEAD, '1');
    try { if (window.fbq) window.fbq('track', 'Lead', { content_name: 'site_chat' }, { eventID: 'chat_' + sid }); } catch (e) {}
    track('generate_lead', { method: 'site_chat' });
  }
  var STATUS = ['Reading your message', 'Checking what fits you', 'Writing your answer', 'Almost there'];
  function startStatus() {
    var i = 0; el.stat = ''; clearInterval(statusTimer);
    statusTimer = setInterval(function () { el.stat = STATUS[Math.min(i, STATUS.length - 1)]; i++; var s = el.body && el.body.querySelector('.stat'); if (s) s.textContent = el.stat; }, 2600);
  }
  var lastSent = null;
  function submit(text) {
    if (busy) return;
    var t = (text != null ? text : (el.ta ? el.ta.value : '')).trim();
    if (!t) return;
    if (el.ta) { el.ta.value = ''; grow(); }
    log.push({ r: 'u', t: t }); saveLog(); chips = []; lastErr = null;
    if (/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(t) || /(\+?\d[\d\s().-]{8,}\d)/.test(t)) fireLead();
    if (log.filter(function (m) { return m.r === 'u'; }).length === 1) track('chat_first_message');
    lastSent = t; post(t);
  }
  function retry() { if (lastSent) { lastErr = null; post(lastSent); } }
  function post(t) {
    busy = true; startStatus(); drawBody(); if (el.send) el.send.disabled = true;
    var utm = {}; try { utm = JSON.parse(ls(K_UTM) || '{}'); } catch (e) {}
    var ctl = window.AbortController ? new AbortController() : null;
    var to = setTimeout(function () { if (ctl) ctl.abort(); }, 110000);
    var body = { session_id: sid, message: t, page: location.pathname + location.search.replace(/([?&])(email|phone)=[^&]*/g, '$1'), referrer: utm.ref || '', utm: utm, tz: (Intl.DateTimeFormat().resolvedOptions().timeZone || ''), lang: navigator.language || '', website_url: el.hp ? el.hp.value : '' };
    if (isTest) body.test = true;
    fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ctl ? ctl.signal : undefined })
      .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function (d) {
        clearTimeout(to); clearInterval(statusTimer); busy = false;
        var msgs = (d && d.messages) || [];
        if (!msgs.length) throw new Error('empty');
        msgs.forEach(function (m) { log.push({ r: 'a', t: String(m) }); });
        saveLog(); chips = (d.chips || []).slice(0, 3); lastSent = null;
        if (d.intent === 'hot') track('chat_hot');
        if (!open) { el.tease = msgs[0].slice(0, 140); }
        render();
      })
      .catch(function () {
        clearTimeout(to); clearInterval(statusTimer); busy = false;
        lastErr = 'That one didn\'t go through. Your message is saved.';
        render();
      });
  }

  function mount() {
    if (!document.body) return setTimeout(mount, 50);
    document.body.appendChild(host);
    render();
    var lastPath = location.pathname;
    setInterval(function () {
      if (!document.body.contains(host)) document.body.appendChild(host);
      if (location.pathname !== lastPath) { lastPath = location.pathname; render(); }
    }, 700);
    if (!open && !log.length && !ss(K_TEASE) && !HIDE.test(location.pathname)) {
      setTimeout(function () {
        if (open || ss(K_TEASE)) return;
        el.tease = /ig-sales-agent|aria/.test(location.pathname) ? 'Want to know what an IG sales agent would cost for you? Ask me, I answer in seconds.'
          : /websites|funnel|seven-star|build/.test(location.pathname) ? 'Questions about a build or pricing? Ask me, I answer in seconds.'
          : 'Have a question? Ask me anything, I answer in seconds.';
        ss(K_TEASE, '1'); render();
      }, 25000);
    }
  }
  window.JRSChat = {
    open: function (prefill) { if (prefill) pending = String(prefill); setOpen(true); },
    send: function (t) { if (!open) setOpen(true); submit(t); },
    version: '2026-12-14.1'
  };
  mount();
})();
