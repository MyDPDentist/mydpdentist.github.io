/* "See where I stand" — a short 1-to-5 quiz that places the reader on the
   Pyramid of No Dental Problems (Learn page).

   Questions, the point rules and the result wording come from the "Quiz" and
   "Quiz settings" tabs of the Interacts Google Sheet (SITE.interactsUrl?action=quiz).
   If the sheet can't be reached, the built-in copy below is used.

   Nothing the reader answers leaves their browser.

   How the placement works ("foundation first"):
     1. Every question belongs to one level of the pyramid (1 = gums ... 5 = cosmetic).
     2. Each level gets the average of its answers (1 = not an issue, 5 = pressing),
        weighted by the question's Weight.
     3. A level counts as a concern when its average is at least `flag_average`
        (default 3), or when any one of its answers is `pressing_answer` (default 5).
     4. The reader is placed on the LOWEST level that is a concern, because each level
        holds up the ones above it. No concerns at all = "on solid ground" (top).
*/
(function(){
  // ---------- Built-in copy (same as the sheet's starting rows) ----------
  var DEFAULT = {
    questions: [
      { level:1, text:'My gums bleed when I brush or floss.' },
      { level:1, text:'My gums feel sore or puffy, or look red.' },
      { level:1, text:'My gums seem to be pulling back, or a tooth feels loose.' },
      { level:1, text:'I have bad breath or a bad taste that won\u2019t go away.' },
      { level:2, text:'I get new cavities, or have been told I have some.' },
      { level:2, text:'My teeth are sensitive to sweets, hot, or cold.' },
      { level:2, text:'I sip sugary, sour, or acidic drinks through the day (soda, sports drinks, sweet coffee, citrus).' },
      { level:2, text:'I have a dry mouth or acid reflux.' },
      { level:3, text:'I grind or clench my teeth, or wake up with a sore jaw.' },
      { level:3, text:'I have chipped, cracked, or worn-down teeth.' },
      { level:3, text:'My bite feels off: an overbite, underbite, or teeth that don\u2019t meet evenly.' },
      { level:3, text:'I have large, old, or broken fillings or crowns that worry me.' },
      { level:4, text:'I want stronger teeth I can rely on to chew anything.' },
      { level:4, text:'I avoid chewing on one side, or avoid certain foods.' },
      { level:4, text:'A tooth hurts when I bite, or a filling or crown keeps failing.' },
      { level:5, text:'I\u2019d like my smile to look better (color, shape, or gaps).' },
      { level:5, text:'I feel self-conscious about my teeth in photos or when I talk.' }
    ],
    settings: {
      flag_average: 3, pressing_answer: 5,
      scale_low: 'Not an issue', scale_high: 'A pressing issue',
      level1_title: 'Healthy gums', level1_text: 'Your answers point to your gums first. Gums are the foundation: when they are inflamed, everything built on top of them is at risk. The good news is that gum problems often improve quickly once the cause is found.',
      level2_title: 'Protection from decay', level2_text: 'Your gums sound like they are in decent shape, but your answers point to decay or chemical damage: cavities, sensitivity, sugary or acidic habits, or a dry mouth. Finding the cause is how we stop the cycle of new cavities.',
      level3_title: 'Protection from wear & cracks', level3_text: 'Your answers point to physical forces on your teeth: grinding or clenching, cracks and chips, a bite that is off, or old fillings and crowns under stress. Protecting teeth from these forces keeps small cracks from becoming big repairs.',
      level4_title: 'Biomimetic restorations', level4_text: 'Your foundation sounds solid, and what you are after is strong, reliable teeth you can chew with. That is where biomimetic restorations come in: repairing a tooth so it works like the natural tooth, keeping as much of it as possible.',
      level5_title: 'Cosmetic treatment', level5_text: 'Your foundation sounds solid and your main goal is a smile you love. Cosmetic treatment sits at the top of the pyramid, built on healthy gums and strong teeth so it lasts.',
      healthy_title: 'On solid ground', healthy_text: 'Nothing you told us stands out as a concern. Keep doing what you are doing, and we are here for check-ups or whenever you want to talk about your smile.'
    }
  };
  var LEVEL_SHORT = { 1:'Healthy gums', 2:'Decay', 3:'Wear & cracks', 4:'Repair', 5:'Cosmetic' };
  var LEVEL_KICKER = { 1:'About your gums', 2:'About decay & sensitivity', 3:'About wear, cracks & bite', 4:'About strength & chewing', 5:'About your smile' };

  // ---------- Styles (kept here so style.css needs no changes) ----------
  var css = '\
.stand-cta{display:flex; flex-wrap:wrap; gap:10px; justify-content:center; margin:14px 0 4px}\
.stand-cta .btn{min-height:46px; padding:10px 22px; font-size:.98rem}\
.stand-cta .btn svg{width:18px; height:18px}\
.tier .num{position:relative}\
.tier.stand-here .band, .tier.stand-here .tooth{outline:3px solid #1E3D72; outline-offset:2px; border-radius:6px}\
.tier.stand-here .num{background:#1E3D72; border-color:#1E3D72; color:#fff; transform:scale(1.25); animation:standNum 2s ease-in-out infinite}\
@keyframes standNum{0%,100%{box-shadow:0 0 0 4px rgba(30,61,114,.18)} 50%{box-shadow:0 0 0 9px rgba(30,61,114,.08)}}\
.tier.stand-here .band small{display:none}\
.stand-ar{position:absolute; left:-17px; top:50%; width:0; height:0; margin-top:-8px; border-top:8px solid transparent; border-bottom:8px solid transparent; border-left:11px solid #1E3D72; animation:standNudge 1.4s ease-in-out infinite}\
.stand-pill{display:inline-flex; align-items:center; gap:5px; margin-top:4px; background:#1E3D72; color:#fff; font-size:.66rem; font-weight:700; letter-spacing:.06em; text-transform:uppercase; white-space:nowrap; padding:3px 9px; border-radius:999px; box-shadow:0 4px 10px -4px rgba(30,61,114,.7); animation:standIn .5s cubic-bezier(.3,1.5,.5,1) both}\
@keyframes standIn{from{opacity:0; transform:scale(.6)} to{opacity:1; transform:scale(1)}}\
@keyframes standNudge{0%,100%{transform:translateX(0)} 50%{transform:translateX(4px)}}\
.sq-back{position:fixed; inset:0; z-index:200; background:rgba(16,30,27,.55); display:flex; align-items:center; justify-content:center; padding:12px; overscroll-behavior:contain; animation:sqFade .2s ease both}\
.sq{position:relative; display:flex; flex-direction:column; width:100%; max-width:540px; max-height:calc(100vh - 24px); max-height:calc(100dvh - 24px); background:#fff; border-radius:20px; box-shadow:0 30px 60px -20px rgba(0,0,0,.5); font-family:var(--sans,system-ui); color:var(--ink,#1C2433); animation:sqUp .25s cubic-bezier(.2,.8,.2,1) both}\
.sq-in{overflow-y:auto; overflow-x:hidden; -webkit-overflow-scrolling:touch; overscroll-behavior:contain; padding:22px 22px 18px; border-radius:20px}\
@media (max-width:640px){ .sq-in{padding:18px 16px 16px} .sq h3{font-size:1.2rem; margin-bottom:14px} .sq-scale{gap:6px} .sq-scale button{min-height:52px} }\
@keyframes sqFade{from{opacity:0}} @keyframes sqUp{from{opacity:0; transform:translateY(24px)}}\
.sq-x{position:absolute; top:10px; right:10px; z-index:2; width:44px; height:44px; border-radius:50%; border:0; background:#EEF3FA; color:#1E3D72; font-size:1.5rem; cursor:pointer; line-height:1; box-shadow:0 2px 8px -2px rgba(0,0,0,.2)}\
.sq-prog{height:6px; border-radius:6px; background:#D9E2EF; overflow:hidden; margin:4px 48px 16px 0}\
.sq-prog i{display:block; height:100%; width:0; background:#1E3D72; border-radius:6px; transition:width .3s ease}\
.sq-kick{font-size:.74rem; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:#3F6CB0; margin:0 0 6px}\
.sq h3{font-family:var(--serif,Georgia,serif); font-weight:500; font-size:1.35rem; line-height:1.3; margin:0 0 18px}\
.sq-scale{display:grid; grid-template-columns:repeat(5,1fr); gap:8px}\
.sq-scale button{min-height:56px; border-radius:14px; border:2px solid #D9E2EF; background:#fff; color:#1C2433; font:inherit; font-size:1.15rem; font-weight:700; cursor:pointer; transition:all .15s}\
.sq-scale button:hover{border-color:#3F6CB0; background:#EEF3FA}\
.sq-scale button.on{background:#1E3D72; border-color:#1E3D72; color:#fff}\
.sq-ends{display:flex; justify-content:space-between; font-size:.78rem; color:#5A6475; margin:6px 2px 0}\
.sq-foot{display:flex; justify-content:space-between; align-items:center; margin-top:18px; font-size:.8rem; color:#5A6475}\
.sq-foot button{background:none; border:0; color:#1E3D72; font:inherit; font-weight:700; cursor:pointer; padding:8px 0}\
.sq-intro p{margin:0 0 10px; line-height:1.5} .sq-intro .note{font-size:.82rem; color:#5A6475}\
.sq-btns{display:flex; flex-wrap:wrap; gap:10px; margin-top:14px}\
.sq-btns .btn{flex:1 1 auto}\
.sq-res .sq-here{display:inline-block; background:#1E3D72; color:#fff; font-size:.72rem; font-weight:700; letter-spacing:.06em; text-transform:uppercase; padding:4px 10px; border-radius:999px; margin-bottom:8px}\
.sq-res p{line-height:1.5; margin:0 0 12px}\
.sq-bars{list-style:none; padding:0; margin:6px 0 10px; display:grid; gap:6px}\
.sq-bars li{display:grid; grid-template-columns:22px 108px 1fr; align-items:center; gap:8px; font-size:.82rem}\
.sq-bars .n{width:22px; height:22px; border-radius:50%; border:2px solid #C9707F; color:#9C4555; font-weight:700; font-size:.72rem; display:grid; place-items:center}\
.sq-bars .sq-bar{display:block; height:10px; border-radius:6px; background:#EEF1F6; overflow:hidden}\
.sq-bars .sq-bar i{display:block; height:100%; border-radius:6px; background:#B9D0EE; transition:width .6s ease}\
.sq-bars li.flag .sq-bar i{background:#E9A06F} .sq-bars li.here .sq-bar i{background:#1E3D72} .sq-bars li.here{font-weight:700}\
.sq-note{font-size:.78rem; color:#5A6475; margin-top:8px !important}\
';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // ---------- Data ----------
  var data = null, loading = null;
  function load(){
    if (data) return Promise.resolve(data);
    if (loading) return loading;
    var url = window.SITE && window.SITE.interactsUrl;
    var fallback = function(){ data = DEFAULT; return data; };
    if (!url || url.indexOf('PASTE_') === 0) return Promise.resolve(fallback());
    var timeout = new Promise(function(res){ setTimeout(function(){ res(null); }, 5000); });
    loading = Promise.race([fetch(url + '?action=quiz').then(function(r){ return r.json(); }).catch(function(){ return null; }), timeout])
      .then(function(res){
        if (res && res.ok && res.questions && res.questions.length){
          var s = {}; for (var k in DEFAULT.settings) s[k] = DEFAULT.settings[k];
          for (var k2 in (res.settings || {})) if (res.settings[k2] !== '' && res.settings[k2] != null) s[k2] = res.settings[k2];
          data = { questions: res.questions, settings: s };
          return data;
        }
        return fallback();
      });
    return loading;
  }

  // ---------- Scoring ----------
  function score(qs, answers, cfg){
    var flagAt = Number(cfg.flag_average) || 3, pressing = Number(cfg.pressing_answer) || 5;
    var lv = {};
    for (var l = 1; l <= 5; l++) lv[l] = { sum:0, w:0, max:0, avg:0, flag:false, asked:false };
    qs.forEach(function(q, i){
      var a = answers[i]; if (!a) return;
      var L = lv[q.level], w = Number(q.weight) > 0 ? Number(q.weight) : 1;
      L.sum += a * w; L.w += w; L.asked = true; if (a > L.max) L.max = a;
    });
    var here = 0;
    for (var t = 1; t <= 5; t++){
      var L2 = lv[t]; L2.avg = L2.w ? L2.sum / L2.w : 1;
      L2.flag = L2.asked && (L2.avg >= flagAt || L2.max >= pressing);
      if (L2.flag && !here) here = t;
    }
    return { here: here || 5, healthy: !here, levels: lv };
  }

  // ---------- Modal ----------
  var back, box, qs, cfg, answers, idx, lastPyr, onDone = null;
  function el(tag, cls, html){ var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

  var lockY = 0;
  function lockPage(){
    lockY = window.scrollY;
    var b = document.body.style; b.position = 'fixed'; b.top = -lockY + 'px'; b.left = '0'; b.right = '0'; b.width = '100%';
  }
  function unlockPage(){
    var b = document.body.style; b.position = ''; b.top = ''; b.left = ''; b.right = ''; b.width = '';
    var h = document.documentElement, sb = h.style.scrollBehavior; h.style.scrollBehavior = 'auto';
    window.scrollTo(0, lockY); h.style.scrollBehavior = sb;
  }
  function open(pyr, done){
    lastPyr = pyr; onDone = done || null;
    back = el('div', 'sq-back'); box = el('div', 'sq'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'See where I stand');
    back.appendChild(box); document.body.appendChild(back);
    lockPage();
    back.addEventListener('click', function(e){ if (e.target === back) close(); });
    document.addEventListener('keydown', onKey);
    shell('<p class="sq-kick">See where I stand</p><h3>Loading the questions\u2026</h3>');
    load().then(function(d){
      qs = d.questions.slice().sort(function(a, b){ return a.level - b.level; }); cfg = d.settings; answers = []; idx = -1; render();
    });
  }
  function close(){
    if (!back) return;
    document.removeEventListener('keydown', onKey);
    back.remove(); back = null; unlockPage();
  }
  function onKey(e){
    if (e.key === 'Escape') close();
    if (idx >= 0 && idx < qs.length && /^[1-5]$/.test(e.key)) pick(+e.key);
  }
  function shell(inner){
    box.innerHTML = '<button type="button" class="sq-x" aria-label="Close">&times;</button><div class="sq-in">' + inner + '</div>';
    box.querySelector('.sq-x').addEventListener('click', close);
  }
  function render(){
    if (idx < 0){
      shell('<p class="sq-kick">See where I stand</p><h3>' + qs.length + ' quick questions</h3><div class="sq-intro">' +
        '<p>Rate each one from <b>1</b> (' + esc(cfg.scale_low) + ') to <b>5</b> (' + esc(cfg.scale_high) + '). It takes about a minute.</p>' +
        '<p class="note">Your answers stay on this device and are not sent anywhere. This is a quick guide to start a conversation, not a diagnosis.</p></div>' +
        '<div class="sq-btns"><button type="button" class="btn btn-deep" data-go>Start</button></div>');
      box.querySelector('[data-go]').addEventListener('click', function(){ idx = 0; render(); });
      box.querySelector('[data-go]').focus({ preventScroll:true });
      return;
    }
    if (idx >= qs.length) return result();
    var q = qs[idx], h = '<div class="sq-prog"><i style="width:' + (idx / qs.length * 100) + '%"></i></div>' +
      '<p class="sq-kick">' + esc(LEVEL_KICKER[q.level] || '') + ' &middot; ' + (idx + 1) + ' of ' + qs.length + '</p>' +
      '<h3>' + esc(q.text) + '</h3><div class="sq-scale" role="radiogroup" aria-label="1 is ' + esc(cfg.scale_low) + ', 5 is ' + esc(cfg.scale_high) + '">';
    for (var n = 1; n <= 5; n++) h += '<button type="button" role="radio" aria-checked="' + (answers[idx] === n) + '" class="' + (answers[idx] === n ? 'on' : '') + '" data-v="' + n + '">' + n + '</button>';
    h += '</div><div class="sq-ends"><span>1 &middot; ' + esc(cfg.scale_low) + '</span><span>' + esc(cfg.scale_high) + ' &middot; 5</span></div>' +
      '<div class="sq-foot"><button type="button" data-back>' + (idx ? '&#8592; Back' : '') + '</button><span>Tap a number</span></div>';
    shell(h);
    requestAnimationFrame(function(){ var bar = box.querySelector('.sq-prog i'); if (bar) bar.style.width = ((idx + (answers[idx] ? 1 : 0)) / qs.length * 100) + '%'; });
    box.querySelectorAll('[data-v]').forEach(function(b){ b.addEventListener('click', function(){ pick(+b.getAttribute('data-v')); }); });
    var bk = box.querySelector('[data-back]'); bk.addEventListener('click', function(){ if (idx > 0){ idx--; render(); } });
    var first = box.querySelector('[data-v="' + (answers[idx] || 1) + '"]'); if (first) first.focus({ preventScroll:true });
  }
  var picking = false;
  function pick(v){
    if (picking) return; picking = true;
    answers[idx] = v;
    box.querySelectorAll('[data-v]').forEach(function(b){ var on = +b.getAttribute('data-v') === v; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); });
    setTimeout(function(){ picking = false; idx++; render(); }, 220);
  }
  function result(){
    var r = score(qs, answers, cfg), key = r.healthy ? 'healthy' : 'level' + r.here;
    var h = '<div class="sq-res"><div class="sq-prog"><i style="width:100%"></i></div>' +
      '<span class="sq-here">' + (r.healthy ? 'You are on top' : 'You are here: level ' + r.here) + '</span>' +
      '<h3>' + esc(cfg[key + '_title']) + '</h3><p>' + esc(cfg[key + '_text']) + '</p><ul class="sq-bars">';
    for (var t = 5; t >= 1; t--){
      var L = r.levels[t], pct = L.asked ? Math.round((L.avg - 1) / 4 * 100) : 0;
      h += '<li class="' + (L.flag ? 'flag ' : '') + (!r.healthy && t === r.here ? 'here' : '') + '"><span class="n">' + t + '</span><span>' + esc(LEVEL_SHORT[t]) + '</span><span class="sq-bar"><i style="width:' + Math.max(4, pct) + '%"></i></span></li>';
    }
    h += '</ul><p class="sq-note">The pyramid is built from the bottom up, so the lowest level with a concern is where to start. This is a quick guide, not a diagnosis: an exam tells us for sure.</p>' +
      (onDone ? '<div class="sq-btns"><button type="button" class="btn btn-deep" data-use>Add this to my request</button></div>'
              : '<div class="sq-btns"><button type="button" class="btn btn-deep" data-show>Show me on the pyramid</button><a class="btn btn-line" href="index.html#contact">Book a visit</a></div>') +
      '<div class="sq-foot"><button type="button" data-again>&#8634; Start over</button><span></span></div></div>';
    shell(h);
    save(r);
    var bs = box.querySelector('[data-show]'); if (bs) bs.addEventListener('click', function(){ mark(r); close(); });
    var bu = box.querySelector('[data-use]'); if (bu) bu.addEventListener('click', function(){ var cb = onDone; close(); cb(loadSaved()); });
    box.querySelector('[data-again]').addEventListener('click', function(){ answers = []; idx = 0; render(); });
    window.__standResult = r;
  }

  // ---------- "You are here" arrow on the pyramid ----------
  function mark(r, quiet){
    var pyrs = document.querySelectorAll('.pyr');
    pyrs.forEach(function(p){
      p.querySelectorAll('.stand-pill').forEach(function(m){ m.remove(); });
      p.querySelectorAll('.stand-here').forEach(function(t){ t.classList.remove('stand-here'); });
      var tier = p.querySelector('.tier.t' + r.here); if (!tier) return;
      tier.classList.add('stand-here');
      var spot = tier.querySelector('.band') || tier.querySelector('.tooth-text');
      if (spot) spot.appendChild(el('span', 'stand-pill', r.healthy ? 'You\u2019re on top' : 'You are here'));
    });
    document.querySelectorAll('.stand-cta').forEach(function(c){
      c.innerHTML = '<a class="btn btn-deep" href="index.html#contact">Book now</a><button type="button" class="btn btn-line" data-stand>Check again</button>';
    });
    if (quiet) return;
    var target = (lastPyr && document.body.contains(lastPyr)) ? lastPyr : pyrs[0];
    if (target) target.scrollIntoView({ behavior:'smooth', block:'center' });
  }
  // The Learn deck rebuilds its cards on resize; put the arrow back if it disappears.
  var redo = 0;
  new MutationObserver(function(){
    if (!window.__standResult || redo) return;
    redo = requestAnimationFrame(function(){ redo = 0;
      var p = document.querySelector('.pyr'); if (p && !p.querySelector('.stand-pill')) mark(window.__standResult, true);
    });
  }).observe(document.body, { childList:true, subtree:true });

  // ---------- Keep the latest result on this device only (30 days) ----------
  var KEY = 'standResult';
  function save(r){
    var avg = [], flag = [];
    for (var t = 1; t <= 5; t++){ var L = r.levels[t]; avg.push(L.asked ? Math.round(L.avg * 10) / 10 : null); flag.push(L.flag ? 1 : 0); }
    var key = r.healthy ? 'healthy' : 'level' + r.here;
    var rec = { v:1, level:r.here, healthy:r.healthy, title:String(cfg[key + '_title'] || ''), avg:avg, flag:flag, taken:(function(d){ return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); })(new Date()) };
    var j = JSON.stringify(rec);
    try { sessionStorage.setItem(KEY, j); } catch (e) {}
    try { localStorage.setItem(KEY, j); } catch (e) {}
    renderAttach();
  }
  function loadSaved(){
    try {
      var raw = null;
      try { raw = sessionStorage.getItem(KEY); } catch (e) {}
      if (!raw) try { raw = localStorage.getItem(KEY); } catch (e) {}
      var r = JSON.parse(raw || 'null');
      if (!r || !r.taken || (Date.now() - new Date(r.taken).getTime()) > 30 * 864e5) return null;
      return r;
    } catch (e) { return null; }
  }

  // ---------- Appointment form: "Include my Where I stand result" ----------
  var PYR_ICON = '<svg class="pyr-ic" width="18" height="18" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2.5c-2.2 0-3.4 1.1-3.4 3 0 1.4.5 2.6 1.2 3.6.4.6.7.9 1 .9s.5-.6.8-1.4c.1-.3.3-.5.4-.5s.3.2.4.5c.3.8.5 1.4.8 1.4s.6-.3 1-.9c.7-1 1.2-2.2 1.2-3.6 0-1.9-1.2-3-3.4-3z" fill="#FFFCF5" stroke="#B89A6A" stroke-width="1"/><path d="M12.3 12h7.4l1.6 4H10.7z" fill="#F4D6D2"/><path d="M10.3 17h11.4l1.6 4H8.7z" fill="#EFB8BF"/><path d="M8.3 22h15.4l1.6 4H6.7z" fill="#E89AA7"/><path d="M6.3 27h19.4l1.3 3H5z" fill="#E07F90"/></svg>';
  var css2 = '\
.stand-attach{text-align:left; margin:4px 0 14px; padding:12px 14px; border:1px solid #D9E2EF; border-radius:14px; background:#F7F9FD}\
.stand-attach .check{margin:0; align-items:center}\
.stand-attach .check input:disabled + .pyr-ic, .stand-attach .check input:disabled ~ span{opacity:.5}\
.stand-attach .pyr-ic{flex-shrink:0}\
.stand-attach .sa-sum{margin:6px 0 0 0; font-size:.84rem; color:#5A6475; line-height:1.4}\
.stand-attach .sa-sum b{color:#1E3D72}\
.stand-attach .sa-btn{display:inline-flex; align-items:center; gap:6px; margin:8px 0 0 0; min-height:40px; padding:6px 14px; border-radius:999px; border:1.5px solid #1E3D72; background:#fff; color:#1E3D72; font:inherit; font-size:.88rem; font-weight:700; cursor:pointer}\
.stand-attach .sa-btn .pyr-ic{width:16px; height:16px}\
.stand-attach .sa-link{background:none; border:0; padding:0; color:#1E3D72; font:inherit; font-weight:700; text-decoration:underline; cursor:pointer}\
';
  var st2 = document.createElement('style'); st2.textContent = css2; document.head.appendChild(st2);
  var NAMES = ['Gums', 'Decay', 'Wear & cracks', 'Repair', 'Cosmetic'];
  // Pyramid icon for the form. With a result, their level is highlighted and an arrow
  // points at it (level 5: the tooth glows gold).
  function pyrIcon(level, size){
    var on = '#1E3D72';
    var bands = {
      5: { d:'M16 2.5c-2.2 0-3.4 1.1-3.4 3 0 1.4.5 2.6 1.2 3.6.4.6.7.9 1 .9s.5-.6.8-1.4c.1-.3.3-.5.4-.5s.3.2.4.5c.3.8.5 1.4.8 1.4s.6-.3 1-.9c.7-1 1.2-2.2 1.2-3.6 0-1.9-1.2-3-3.4-3z', fill:'#FFFCF5', y:6.5, x:19.8 },
      4: { d:'M12.3 12h7.4l1.6 4H10.7z', fill:'#F4D6D2', y:14, x:21.6 },
      3: { d:'M10.3 17h11.4l1.6 4H8.7z', fill:'#EFB8BF', y:19, x:23.6 },
      2: { d:'M8.3 22h15.4l1.6 4H6.7z', fill:'#E89AA7', y:24, x:25.6 },
      1: { d:'M6.3 27h19.4l1.3 3H5z', fill:'#E07F90', y:28.5, x:27.3 }
    };
    var w = level ? 46 : 32;
    var h = '<svg class="pyr-ic" width="' + Math.round(size * w / 32) + '" height="' + size + '" viewBox="0 0 ' + w + ' 32" style="flex-shrink:0;overflow:visible" aria-hidden="true">' +
      '<defs><filter id="pyrGlow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.6" result="b"/><feFlood flood-color="#F2B33D"/><feComposite in2="b" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
    for (var lv = 5; lv >= 1; lv--){
      var B = bands[lv], hit = level === lv;
      if (lv === 5) h += '<path d="' + B.d + '" fill="' + (hit ? '#FFF6DA' : B.fill) + '" stroke="' + (hit ? '#E0A23A' : '#B89A6A') + '" stroke-width="' + (hit ? 1.4 : 1) + '"' + (hit ? ' filter="url(#pyrGlow)"' : '') + (level && !hit ? ' opacity=".5"' : '') + '/>';
      else h += '<path d="' + B.d + '" fill="' + (hit ? on : B.fill) + '"' + (level && !hit ? ' opacity=".5"' : '') + '/>';
    }
    if (level){
      var T = bands[level], x = T.x + 1.2, y = T.y;
      h += '<path d="M' + x + ',' + y + ' l5,-3.6 v2.3 h8 v2.6 h-8 v2.3 z" fill="' + on + '"><animateTransform attributeName="transform" type="translate" values="0 0;1.6 0;0 0" dur="1.4s" repeatCount="indefinite"/></path>';
    }
    return h + '</svg>';
  }
  function renderAttach(){
    document.querySelectorAll('[data-stand-attach]').forEach(function(box){
      var cb = box.querySelector('input[type=checkbox]');
      if (!cb) return;
      cb.name = cb.name || 'include_stand';
      // the form's HTML may be missing a piece: add what the result needs instead of silently doing nothing
      var sum = box.querySelector('.sa-sum');
      if (!sum) { sum = document.createElement('div'); sum.className = 'sa-sum'; (cb.closest('label') || cb).insertAdjacentElement('afterend', sum); }
      var hid = box.querySelector('input[name=stand_result]');
      if (!hid) { hid = document.createElement('input'); hid.type = 'hidden'; hid.name = 'stand_result'; box.appendChild(hid); }
      if (!box.querySelector('label .pyr-ic')) { var lab = cb.closest('label'); if (lab) cb.insertAdjacentHTML('afterend', '<svg class="pyr-ic"></svg>'); }
      var r = loadSaved();
      var ic = box.querySelector('label .pyr-ic');
      if (ic) ic.outerHTML = pyrIcon(r ? r.level : 0, r ? 58 : 40);
      if (r){
        cb.disabled = false;
        var d = new Date(r.taken + 'T12:00:00').toLocaleDateString(undefined, { month:'short', day:'numeric' });
        sum.innerHTML = (r.healthy ? '<b>On solid ground</b>' : '<b>Level ' + r.level + ': ' + esc(r.title) + '</b>') + ' &middot; taken ' + esc(d) + ' &middot; <button type="button" class="sa-link" data-stand-retake>Retake</button> &middot; <button type="button" class="sa-link" data-pyr-peek>What is this?</button>';
      } else {
        cb.checked = false; cb.disabled = true;
        sum.innerHTML = 'Not taken yet. It takes about a minute. <button type="button" class="sa-link" data-pyr-peek>What is the pyramid?</button><br><button type="button" class="sa-btn" data-stand-take>' + PYR_ICON + 'Find out where I stand</button>';
      }
      hid.value = (r && cb.checked) ? JSON.stringify(r) : '';
    });
  }
  document.addEventListener('change', function(e){ if (e.target.closest && e.target.closest('[data-stand-attach]')) renderAttach(); });
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-stand-take], [data-stand-retake]'); if (!b) return;
    e.preventDefault();
    var box = b.closest('[data-stand-attach]');
    open(null, function(){ var cb = box.querySelector('input[type=checkbox]'); renderAttach(); if (cb && !cb.disabled){ cb.checked = true; renderAttach(); } });
  });
  document.addEventListener('submit', function(e){
    var box = e.target.querySelector && e.target.querySelector('[data-stand-attach]'); if (!box) return; renderAttach();
    var r = loadSaved(), cb = box.querySelector('input[type=checkbox]'), hid = box.querySelector('input[name=stand_result]');
    if (hid) hid.value = (r && cb && cb.checked) ? JSON.stringify(r) : '';
  }, true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', renderAttach); else renderAttach();
  // ---------- Peek at the pyramid card without leaving the page ----------
  // Borrows "The Pyramid of No Dental Problems" card straight from learn.html, so it always
  // matches the Learn page, and shows it in the same pop-up as the quiz.
  var peekCard = null;
  function getPeekCard(){
    if (peekCard) return Promise.resolve(peekCard);
    return fetch('learn.html', { cache:'no-cache' }).then(function(r){ return r.text(); }).then(function(html){
      var doc = new DOMParser().parseFromString(html, 'text/html');
      var card = doc.querySelector('article[data-id="solution-2"]'); if (!card || !card.querySelector('.pyr')) throw new Error('no card');
      // keep only the heading, the words and the pyramid: no deck bits (splits, beats, pills, buttons, page footers)
      card.querySelectorAll('.part, .cont, hr, .split, .beat, .stand-cta, .share, .card-foot, .read-line, .full-read, [hidden], script').forEach(function(n){ n.remove(); });
      [].slice.call(card.children).forEach(function(n){
        if (!n.textContent.trim() && !n.querySelector('svg, img')) n.remove();   // nothing to see: no blank gaps
      });
      peekCard = card.innerHTML; return peekCard;
    });
  }
  function peek(){
    back = el('div', 'sq-back'); box = el('div', 'sq sq-peek'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'The Pyramid of No Dental Problems');
    back.appendChild(box); document.body.appendChild(back);
    lockPage();
    back.addEventListener('click', function(e){ if (e.target === back) close(); });
    idx = -1; qs = qs || []; document.addEventListener('keydown', onKey);
    shell('<p class="sq-kick">Quick look</p><h3>Loading\u2026</h3>');
    getPeekCard().then(function(inner){
      shell('<p class="sq-kick">Quick look &middot; from our Learn page</p><div class="peek-body">' + inner + '</div>' +
        '<div class="sq-btns"><button type="button" class="btn btn-deep" data-peek-close>Back to my form</button>' +
        '<a class="btn btn-line" href="learn.html#solution" target="_blank" rel="noopener">Read the whole section &#8599;</a></div>');
      var r = loadSaved();
      if (r){
        var tier = box.querySelector('.tier.t' + r.level);
        if (tier){ tier.classList.add('stand-here'); var spot = tier.querySelector('.band') || tier.querySelector('.tooth-text');
          if (spot) spot.appendChild(el('span', 'stand-pill', r.healthy ? 'You\u2019re on top' : 'You are here')); }
      }
      box.querySelector('[data-peek-close]').addEventListener('click', close);
    }).catch(function(){
      shell('<p class="sq-kick">Quick look</p><h3>The Pyramid of No Dental Problems</h3><p>We couldn\u2019t load it here. You can open it in a new tab without losing your form.</p>' +
        '<div class="sq-btns"><a class="btn btn-deep" href="learn.html#solution" target="_blank" rel="noopener">Open in a new tab &#8599;</a></div>');
    });
  }
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-pyr-peek]'); if (!b) return;
    e.preventDefault(); peek();
  });
  if (document.querySelector('[data-stand-attach]')) setTimeout(function(){ getPeekCard().catch(function(){}); }, 2500);   // warm it up
  var css3 = '.sq-peek{max-width:600px}.sq-peek .peek-body h3{margin:0 0 8px}.sq-peek .peek-body p{line-height:1.55; margin:0 0 .6em}.sq-peek .pyr{margin:18px 0 22px}.sq-peek .tooth-art svg{overflow:hidden}.sq-peek .peek-body > :last-child{margin-bottom:0}.sq-peek .sq-btns{margin-top:16px}';
  var st3 = document.createElement('style'); st3.textContent = css3; document.head.appendChild(st3);

  window.StandQuiz = { open: open, saved: loadSaved, peek: peek };

  // ---------- TEMPORARY: "Clear saved data" button for testing ----------
  // Shows a small button in the bottom-left corner of any page that loads quiz.js.
  // It wipes everything this site saved in the browser (quiz result, reading progress,
  // visitor ID, the "Hear it" voice) and reloads the page. Set to false to hide it.
  var SHOW_CLEAR_BUTTON = false;
  if (SHOW_CLEAR_BUTTON) {
    var cbtn = el('button', 'dev-clear', '&#x1F9F9; Clear saved data');
    cbtn.type = 'button';
    cbtn.setAttribute('style', 'position:fixed;left:10px;bottom:10px;z-index:150;padding:8px 12px;border-radius:999px;border:1px solid #D9E2EF;background:#fff;color:#5A6475;font:700 12px/1 system-ui,sans-serif;box-shadow:0 6px 16px -8px rgba(0,0,0,.35);cursor:pointer;opacity:.85');
    cbtn.addEventListener('click', function(){
      try { localStorage.clear(); } catch (e) {}
      try { sessionStorage.clear(); } catch (e) {}
      window.__standResult = null;
      cbtn.textContent = 'Cleared \u2713';
      setTimeout(function(){ location.reload(); }, 500);
    });
    var addBtn = function(){ document.body.appendChild(cbtn); };
    if (document.body) addBtn(); else document.addEventListener('DOMContentLoaded', addBtn);
  }

  // ---------- Button ----------
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-stand]'); if (!b) return;
    e.preventDefault();
    var card = b.closest('.card') || document, pyr = card.querySelector('.pyr') || document.querySelector('.pyr');
    open(pyr);
  });
  // Load the questions early so the quiz opens instantly
  if ('requestIdleCallback' in window) requestIdleCallback(function(){ load(); }); else setTimeout(load, 1500);
})();
