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
  };
  window.resetCaptcha = function(form){
    var slot = form.querySelector('[data-captcha]');
    if (slot && window.turnstile && slot._wid !== undefined) window.turnstile.reset(slot._wid);
  };
})();
