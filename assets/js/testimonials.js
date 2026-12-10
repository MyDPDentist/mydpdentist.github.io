/* Testimonials page: shows approved testimonials and sends new ones to the
   "2026-12-testimonials" Google Sheet for review. */
(function(){
  var list = document.getElementById('tList');
  var url = window.SITE && window.SITE.testimonialsUrl;
  var configured = url && url.indexOf('PASTE_') !== 0;

  function stars(n){
    n = Math.max(0, Math.min(5, parseInt(n, 10) || 0));
    if (!n) return null;
    var s = document.createElement('div'); s.className = 'stars';
    s.setAttribute('aria-label', n + ' out of 5 stars');
    s.textContent = '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n);
    return s;
  }
  function card(t){
    var c = document.createElement('figure'); c.className = 't-card';
    var st = stars(t.rating); if (st) c.appendChild(st);
    var q = document.createElement('blockquote'); q.textContent = t.text; c.appendChild(q);
    var cap = document.createElement('figcaption');
    var who = document.createElement('div');
    var nm = document.createElement('b'); nm.textContent = t.name || 'Patient'; who.appendChild(nm);
    if (t.date) { var dt = document.createElement('span'); dt.textContent = t.date; who.appendChild(dt); }
    cap.appendChild(who);
    var src = t.source && t.source !== 'Website' ? t.source : '';
    if (src || t.link) {
      var meta = document.createElement('div'); meta.className = 't-meta';
      if (src) { var tag = document.createElement('span'); tag.className = 't-src t-' + src.toLowerCase(); tag.textContent = 'via ' + src; meta.appendChild(tag); }
      if (t.link && /^https:\/\//.test(t.link)) {
        var a = document.createElement('a'); a.href = t.link; a.target = '_blank'; a.rel = 'noopener nofollow';
        a.textContent = 'Read on ' + (src || 'original site') + ' \u2192'; meta.appendChild(a);
      }
      cap.appendChild(meta);
    }
    c.appendChild(cap);
    return c;
  }
  function message(text){ list.innerHTML = ''; var p = document.createElement('p'); p.className = 't-empty'; p.textContent = text; list.appendChild(p); }

  if (!configured) message('Testimonials are coming soon.');
  else fetch(url + '?action=list')
    .then(function(r){ return r.json(); })
    .then(function(res){
      var items = (res && res.items) || [];
      if (!items.length) return message('No testimonials yet. Be the first to share your experience below.');
      list.innerHTML = '';
      items.forEach(function(t){ list.appendChild(card(t)); });
    })
    .catch(function(){ message('Testimonials could not be loaded right now. Please try again later.'); });

  // Submission form
  var form = document.getElementById('tForm'); if (!form) return;
  var msg = document.getElementById('tMsg'), btn = document.getElementById('tBtn');
  var count = document.getElementById('tCount'), text = form.testimonial;
  text.addEventListener('input', function(){ count.textContent = text.value.length + ' / 1000'; });
  function say(t, ok){ msg.textContent = t; msg.className = 'form-msg ' + (ok ? 'ok' : 'err'); }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    Array.prototype.forEach.call(form.elements, function(el){ el.classList && el.classList.add('touched'); });
    if (!form.checkValidity()) { say('Please fill in the required fields (marked *) and tick the permission box.'); form.reportValidity(); return; }
    if (!configured) { say('Submissions are not switched on yet. Please check back soon.'); return; }
    var data = new URLSearchParams(new FormData(form));
    if (!data.get('cf-turnstile-response')) { say('Please complete the "verify you are human" check.'); return; }
    btn.disabled = true; btn.textContent = 'Sending…'; say('', true);
    fetch(url, { method: 'POST', body: data })
      .then(function(r){ return r.json(); })
      .then(function(res){
        if (!res.ok) throw new Error(res.error || 'error');
        form.innerHTML = '<div class="form-done"><b>Thank you!</b>Your testimonial was received. Our team reviews every submission before it appears on this page.</div>';
      })
      .catch(function(err){
        btn.disabled = false; btn.textContent = 'Submit testimonial';
        window.resetCaptcha && window.resetCaptcha(form);
        say(String(err.message) === 'captcha' ? 'The human check expired. Please try it again.' : 'Sorry, something went wrong. Please try again later.');
      });
  });
})();
