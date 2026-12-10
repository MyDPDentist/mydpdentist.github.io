/* Shared behaviour for every page: phone menu, toast messages, CAPTCHA widgets */
(function(){
  // Phone menu
  var header = document.querySelector('header'), btn = document.querySelector('.menu-btn');
  if (btn) btn.addEventListener('click', function(){
    var open = header.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.querySelectorAll('nav a').forEach(function(a){
    a.addEventListener('click', function(){ header.classList.remove('open'); btn && btn.setAttribute('aria-expanded','false'); });
  });

  // Small pop-up message ("Link copied")
  var toastEl = document.querySelector('[data-toast]'), t;
  window.siteToast = function(msg){
    if (!toastEl) return;
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(t); t = setTimeout(function(){ toastEl.classList.remove('show'); }, 1800);
  };

  // Cloudflare Turnstile: draw a "verify you are human" box in every [data-captcha] slot
  window.onTurnstileLoad = function(){
    document.querySelectorAll('[data-captcha]').forEach(function(slot){
      slot._wid = window.turnstile.render(slot, { sitekey: window.SITE.turnstileSiteKey, theme: 'light', size: 'flexible' });
    });
    // Learn page: a hidden human check. It only appears if Cloudflare needs the visitor to tick a box.
    document.querySelectorAll('[data-captcha-quiet]').forEach(function(slot){
      if (!window.track || !window.track.needsCheck()) return;
      window.turnstile.render(slot, {
        sitekey: window.SITE.turnstileSiteKey, appearance: 'interaction-only', theme: 'light',
        callback: function(token){ window.track.verified(token); }
      });
    });
  };
  window.resetCaptcha = function(form){
    var slot = form.querySelector('[data-captcha]');
    if (slot && window.turnstile && slot._wid !== undefined) window.turnstile.reset(slot._wid);
  };

  // "Hear it" buttons: each tap plays the next voice (file names must match exactly, capital B)
  var SAY_FILES = ['Biomimetic.mp3', 'Biomimetic1.mp3', 'Biomimetic2.mp3', 'Biomimetic3.mp3', 'Biomimetic4.mp3'];
  var sayAudio = null, sayIdx = 0;
  try { sayIdx = parseInt(localStorage.getItem('sayIdx') || '0', 10) % SAY_FILES.length || 0; } catch (e) {}
  function stopWaves(){ document.querySelectorAll('[data-say].playing').forEach(function(x){ x.classList.remove('playing'); }); }
  function playNext(btn, tries){
    if (tries >= SAY_FILES.length) { stopWaves(); window.siteToast && window.siteToast('Sound could not play'); return; }
    var file = SAY_FILES[sayIdx];
    sayIdx = (sayIdx + 1) % SAY_FILES.length;
    try { localStorage.setItem('sayIdx', String(sayIdx)); } catch (e) {}
    if (sayAudio) { sayAudio.pause(); sayAudio.onended = sayAudio.onerror = null; }
    sayAudio = new Audio(file);
    sayAudio.onended = stopWaves;
    sayAudio.onerror = function(){ playNext(btn, tries + 1); };      // missing file: try the next voice
    btn.classList.add('playing');
    var p = sayAudio.play();
    if (p && p.catch) p.catch(function(err){ if (err && err.name === 'NotAllowedError') stopWaves(); });
  }
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-say]');
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    stopWaves();
    playNext(b, 0);
  });
})();
