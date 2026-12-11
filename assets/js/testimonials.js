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
  // Yelp's official embed: used when a Yelp row's Review link has the review id (?hrid=...)
  var yelpLoaded = false;
  function yelpId(link){ var m = /^https:\/\/(www\.)?yelp\.com\/biz\/[^?#]+\?(?:[^#]*&)?hrid=([A-Za-z0-9_-]{10,40})/.exec(link || ''); return m ? m[2] : ''; }
  function yelpCard(t, id){
    var c = document.createElement('figure'); c.className = 't-card t-yelp-embed';
    var span = document.createElement('span'); span.className = 'yelp-review';
    span.setAttribute('data-review-id', id); span.setAttribute('data-hostname', 'www.yelp.com');
    // shown until Yelp's script draws the review (and if it can't load)
    var a = document.createElement('a'); a.href = t.link; a.target = '_blank'; a.rel = 'nofollow noopener';
    a.textContent = 'Read ' + (t.name || 'this patient') + '\u2019s review on Yelp \u2192';
    span.appendChild(a);
    var fit = document.createElement('div'); fit.className = 'yelp-fit';
    fit.appendChild(span); c.appendChild(fit);
    fitYelp(fit);
    if (!yelpLoaded) { yelpLoaded = true; var sc = document.createElement('script'); sc.src = 'https://www.yelp.com/embed/widgets.js'; sc.async = true; document.body.appendChild(sc); }
    return c;
  }
  // Yelp draws a fixed-width box; shrink it (never enlarge) so it fits the card, and keep the height right
  function fitYelp(fit){
    var span = fit.firstChild, busy = false;
    function apply(){
      if (busy) return; busy = true;
      span.style.transform = 'none'; fit.style.height = 'auto';
      var natural = span.scrollWidth, room = fit.clientWidth;
      if (natural && room && span.firstElementChild && span.firstElementChild.tagName !== 'A') {
        var k = Math.min(1, room / natural);
        if (k < 1) { span.style.transform = 'scale(' + k + ')'; fit.style.height = Math.ceil(span.offsetHeight * k) + 'px'; }
      }
      requestAnimationFrame(function(){ busy = false; });
    }
    new MutationObserver(apply).observe(span, { childList: true });          // Yelp swapped in its box
    if (window.ResizeObserver) new ResizeObserver(function(){ requestAnimationFrame(apply); }).observe(fit);
  }
  function card(t){
    var yid = t.source === 'Yelp' && !String(t.text || '').trim() ? yelpId(t.link) : '';
    if (yid) return yelpCard(t, yid);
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
      if (src) {
        var tag = document.createElement('span'); tag.className = 't-src t-' + src.toLowerCase();
        if (src === 'Yelp') { tag.innerHTML = '<svg aria-hidden="true"><use href="#s-yelp"/></svg>'; tag.appendChild(document.createTextNode('Yelp')); tag.setAttribute('aria-label', 'Review from Yelp'); }
        else tag.textContent = 'via ' + src;
        meta.appendChild(tag);
      }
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

  (function yelpBadge(){
    var box = document.getElementById('tBadges'); if (!box) return;
    var S = window.SITE || {}, rating = S.yelpRating || 5, count = S.yelpReviews || 27,
        href = S.yelpUrl || 'https://www.yelp.com/biz/shawn-o-berry-dds-dana-point';
    var a = document.createElement('a'); a.className = 'yelp-badge'; a.href = href; a.target = '_blank'; a.rel = 'noopener';
    a.innerHTML = '<svg aria-hidden="true"><use href="#s-yelp"/></svg>';
    var st = document.createElement('span'); st.className = 'yb-stars'; st.textContent = '\u2605\u2605\u2605\u2605\u2605'.slice(0, Math.round(rating)); a.appendChild(st);
    var tx = document.createElement('span'); tx.textContent = Number(rating).toFixed(1) + ' \u00b7 ' + count + ' reviews on Yelp'; a.appendChild(tx);
    box.appendChild(a);
  })();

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
