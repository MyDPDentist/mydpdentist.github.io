/* Anonymous reading stats for the Learn page -> "Interacts" Google Sheet.
   - A random visitor ID is kept in this browser only (no name, email or IP is collected).
   - Sends the furthest card reached in each section, and Yes/No poll answers.
   - Bots are left out: obvious robots are skipped here, and everyone else must pass a hidden
     Cloudflare Turnstile check once (re-checked every 30 days). The sheet script only saves
     data from visitors who passed.
   - Does nothing until SITE.interactsUrl is filled in (assets/js/config.js). */
(function(){
  var url = window.SITE && window.SITE.interactsUrl;
  var on = url && url.indexOf('PASTE_') !== 0;

  // 1) Obvious robots and automated browsers: never track
  var ua = navigator.userAgent || '';
  if (navigator.webdriver || /bot|crawl|spider|slurp|preview|fetch|monitor|headless|lighthouse|pagespeed|facebookexternalhit|embedly|quora link|whatsapp|telegram|discord|skype|curl|wget|python|httpclient|java\//i.test(ua)) on = false;

  function rid(){
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'v-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }
  function getLS(k){ try { return localStorage.getItem(k); } catch (e) { return null; } }
  function setLS(k, v){ try { localStorage.setItem(k, v); } catch (e) {} }

  var vid = getLS('vid'); if (!vid) { vid = rid(); setLS('vid', vid); }
  var DAY = 864e5, checkedAt = parseInt(getLS('humanCheck') || '0', 10);
  var verified = Date.now() - checkedAt < 30 * DAY;     // passed the human check recently
  var queue = [];

  function post(params){
    params.vid = vid;
    try { fetch(url, { method: 'POST', mode: 'no-cors', keepalive: true, body: new URLSearchParams(params) }); } catch (e) {}
  }
  function send(params){
    if (!on) return;
    if (verified) post(params); else queue.push(params);  // hold data until the human check passes
  }

  var best = {}, dirty = {}, timer;
  try { best = JSON.parse(getLS('progress') || '{}'); } catch (e) {}

  function flush(){
    clearTimeout(timer);
    var items = Object.keys(dirty).map(function(k){ return best[k]; });
    if (!items.length || !verified) return;              // unverified visitors: nothing leaves the browser
    dirty = {};
    send({ type: 'progress', items: JSON.stringify(items) });
  }

  window.track = {
    needsCheck: function(){ return on && !verified; },
    // Turnstile says this is a person: tell the sheet once, then release anything waiting
    verified: function(token){
      post({ type: 'verify', token: token });
      verified = true; setLS('humanCheck', String(Date.now()));
      var q = queue; queue = []; q.forEach(post);
      clearTimeout(timer); timer = setTimeout(flush, 3000);
    },
    // called by the card decks whenever the visible card changes
    progress: function(deck, cardNo, total, cardId, device){
      if (!on || cardNo < 2) return;                      // only count readers who actually swiped
      var b = best[deck];
      if (b && b.card >= cardNo && b.device === device) return;
      best[deck] = { deck: deck, card: cardNo, of: total, id: cardId, device: device };
      setLS('progress', JSON.stringify(best));
      dirty[deck] = true;
      clearTimeout(timer); timer = setTimeout(flush, 15000);       // batch: send 15s after the last move
    },
    poll: function(pollId, answer){ send({ type: 'poll', poll: pollId, answer: answer }); }
  };

  document.addEventListener('visibilitychange', function(){ if (document.visibilityState === 'hidden') flush(); });
  window.addEventListener('pagehide', flush);
})();
