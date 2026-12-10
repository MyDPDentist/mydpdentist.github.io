/* Anonymous reading stats for the Learn page -> "Interacts" Google Sheet.
   - A random visitor ID is kept in this browser only (no name, email or IP is collected).
   - Sends the furthest card reached in each section, and Yes/No poll answers.
   - Does nothing until SITE.interactsUrl is filled in (assets/js/config.js). */
(function(){
  var url = window.SITE && window.SITE.interactsUrl;
  var on = url && url.indexOf('PASTE_') !== 0;

  function rid(){
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'v-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }
  var vid;
  try { vid = localStorage.getItem('vid'); if (!vid) { vid = rid(); localStorage.setItem('vid', vid); } }
  catch (e) { vid = rid(); }

  function send(params){
    if (!on) return;
    params.vid = vid;
    try {
      fetch(url, { method: 'POST', mode: 'no-cors', keepalive: true, body: new URLSearchParams(params) });
    } catch (e) {}
  }

  var best = {}, dirty = {}, timer;
  try { best = JSON.parse(localStorage.getItem('progress') || '{}'); } catch (e) {}

  function flush(){
    clearTimeout(timer);
    var items = Object.keys(dirty).map(function(k){ return best[k]; });
    if (!items.length) return;
    dirty = {};
    send({ type: 'progress', items: JSON.stringify(items) });
  }

  window.track = {
    // called by the card decks whenever the visible card changes
    progress: function(deck, cardNo, total, cardId, device){
      if (cardNo < 2) return;                                      // only count readers who actually swiped
      var b = best[deck];
      if (b && b.card >= cardNo && b.device === device) return;   // only report new furthest points
      best[deck] = { deck: deck, card: cardNo, of: total, id: cardId, device: device };
      try { localStorage.setItem('progress', JSON.stringify(best)); } catch (e) {}
      dirty[deck] = true;
      clearTimeout(timer); timer = setTimeout(flush, 15000);       // batch: send 15s after the last move
    },
    poll: function(pollId, answer){ send({ type: 'poll', poll: pollId, answer: answer }); }
  };

  // always send before the visitor leaves or switches apps
  document.addEventListener('visibilitychange', function(){ if (document.visibilityState === 'hidden') flush(); });
  window.addEventListener('pagehide', flush);
})();
