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

  // "Hear it" buttons: play biomimetic.mp3 (top folder of the site)
  var sayAudio = null;
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-say]');
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    if (!sayAudio) {
      sayAudio = new Audio('biomimetic.mp3');
      sayAudio.addEventListener('ended', function(){ document.querySelectorAll('[data-say].playing').forEach(function(x){ x.classList.remove('playing'); }); });
    }
    document.querySelectorAll('[data-say].playing').forEach(function(x){ x.classList.remove('playing'); });
    sayAudio.currentTime = 0;
    var p = sayAudio.play();
    b.classList.add('playing');
    if (p && p.catch) p.catch(function(){ b.classList.remove('playing'); window.siteToast && window.siteToast('Sound could not play'); });
  });
})();
