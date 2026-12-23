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
  function yelpLinkCard(t){
    var c = document.createElement('figure'); c.className = 't-card t-yelp-link';
    var a = document.createElement('a'); a.href = t.link || 'https://www.yelp.com/biz/shawn-o-berry-dds-dana-point'; a.target = '_blank'; a.rel = 'nofollow noopener';
    a.innerHTML = '<svg aria-hidden="true"><use href="#s-yelp"/></svg>';
    var txt = document.createElement('span');
    var b = document.createElement('b'); b.textContent = (t.name || 'A patient') + '\u2019s review'; txt.appendChild(b);
    var sm = document.createElement('small'); sm.textContent = (t.date ? t.date + ' \u00b7 ' : '') + 'Read it on Yelp \u2192'; txt.appendChild(sm);
    a.appendChild(txt); c.appendChild(a);
    return c;
  }
  function card(t){
    // Yelp row with no text pasted yet: a small, tidy link card (Yelp's own widget is no longer used)
    if (t.source === 'Yelp' && !String(t.text || '').trim()) return yelpLinkCard(t);
    var c = document.createElement('figure'); c.className = 't-card' + (t.source === 'Yelp' || t.source === 'Google' ? ' t-from-' + t.source.toLowerCase() : '');
    if (/biomim[ae]tic/i.test(t.text || '')) c.className += ' t-bio';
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
        else if (src === 'Google') { tag.innerHTML = '<svg aria-hidden="true"><use href="#s-google-color"/></svg>'; tag.appendChild(document.createTextNode('Google')); tag.setAttribute('aria-label', 'Review from Google'); }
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

  // Rating summary badges (numbers can be updated in config.js: yelpRating, yelpReviews, googleRating, googleReviews)
  function badge(kind){
    var S = window.SITE || {}, isYelp = kind === 'Yelp';
    var rating = isYelp ? (S.yelpRating || 5) : (S.googleRating || 4.9),
        count  = isYelp ? (S.yelpReviews || 27) : (S.googleReviews || 41),
        href   = isYelp ? (S.yelpUrl || 'https://www.yelp.com/biz/shawn-o-berry-dds-dana-point')
                        : (S.googleUrl || 'https://www.google.com/maps/search/?api=1&query=Shawn%20O%27Berry%20DDS%2C%2033493%20Del%20Obispo%20St%2C%20Dana%20Point%2C%20CA');
    var a = document.createElement('a'); a.className = 'rating-badge rb-' + kind.toLowerCase(); a.href = href; a.target = '_blank'; a.rel = 'noopener';
    a.innerHTML = '<svg aria-hidden="true"><use href="#s-' + (isYelp ? 'yelp' : 'google-color') + '"/></svg>';
    var st = document.createElement('span'); st.className = 'rb-stars'; st.textContent = '\u2605\u2605\u2605\u2605\u2605'.slice(0, Math.round(rating)); a.appendChild(st);
    var tx = document.createElement('span'); tx.textContent = Number(rating).toFixed(1) + ' \u00b7 ' + count + ' reviews'; a.appendChild(tx);
    a.setAttribute('aria-label', Number(rating).toFixed(1) + ' out of 5 stars from ' + count + ' reviews on ' + kind);
    return a;
  }

  // ---- Three swipe rows: website, Yelp, Google ----
  var ROWS = [
    { key: 'Website', title: 'From our patients', sub: 'Shared on this website' },
    { key: 'Yelp',    title: 'On Yelp',           sub: 'Reviews from Yelp' },
    { key: 'Google',  title: 'On Google',         sub: 'Reviews from Google' }
  ];
  function inviteCard(key){
    var c = document.createElement('figure'); c.className = 't-card t-invite';
    if (key === 'Website') c.innerHTML = '<b>Be the first to share your story</b><span>Tell others what your visit was like.</span><a class="next-link" href="#share">Leave a testimonial &#8595;</a>';
    else { c.innerHTML = '<b>Read our reviews on ' + key + '</b><span>See what patients are saying.</span>'; var l = badge(key); l.className += ' next-link'; c.appendChild(l); }
    return c;
  }
  // Yelp / Google with no reviews copied here: one centred panel with a link to each site
  function elsewherePanel(keys){
    var box = document.createElement('section'); box.className = 't-elsewhere';
    box.innerHTML = '<h2>' + (keys.length > 1 ? 'More reviews' : 'More reviews on ' + keys[0]) + '</h2><p>Read what patients say on ' + keys.join(' and ') + '.</p>';
    var wrap = document.createElement('div'); wrap.className = 't-badges';
    keys.forEach(function(k){ wrap.appendChild(badge(k)); });
    box.appendChild(wrap);
    return box;
  }
  function buildRow(def, items){
    var row = document.createElement('section'); row.className = 't-row t-row-' + def.key.toLowerCase();
    var head = document.createElement('div'); head.className = 't-row-head';
    var left = document.createElement('div');
    var h = document.createElement('h2'); h.textContent = def.title; left.appendChild(h);
    var sub = document.createElement('p'); sub.className = 't-row-sub';
    sub.textContent = items.length ? items.length + (items.length === 1 ? ' review' : ' reviews') + ' \u00b7 ' + def.sub : def.sub;
    left.appendChild(sub);
    if (def.key === 'Yelp' || def.key === 'Google') left.appendChild(badge(def.key));
    head.appendChild(left);
    var arrows = document.createElement('div'); arrows.className = 'arrows';
    arrows.innerHTML = '<button class="arrow" type="button" aria-label="Previous review">&#8592;</button><button class="arrow" type="button" aria-label="Next review">&#8594;</button>';
    head.appendChild(arrows); row.appendChild(head);
    var track = document.createElement('div'); track.className = 't-track'; track.tabIndex = 0;
    track.setAttribute('aria-roledescription', 'carousel'); track.setAttribute('aria-label', def.title);
    var cards = items.length ? items.map(card) : [inviteCard(def.key)];
    cards.forEach(function(c, i){ c.setAttribute('aria-label', (i + 1) + ' of ' + cards.length); track.appendChild(c); });
    row.appendChild(track);
    var dots = document.createElement('ol'); dots.className = 'dots'; row.appendChild(dots);
    var hint = document.createElement('p'); hint.className = 'swipe-hint'; row.appendChild(hint);
    var n = cards.length, cur = -1, seen = 0, raf = 0;
    cards.forEach(function(c, i){ var li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Go to review ' + (i + 1)); b.addEventListener('click', function(){ go(i); }); li.appendChild(b); dots.appendChild(li); });
    var dotBtns = dots.querySelectorAll('button'), prev = arrows.children[0], next = arrows.children[1];
    function step(){ return n > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : 1; }
    function perView(){ return Math.max(1, Math.round(track.clientWidth / step())); }
    function go(i){ track.scrollTo({ left: Math.max(0, Math.min(n - 1, i)) * step(), behavior: 'smooth' }); }
    function fit(a, b){
      // Track is only as tall as the card(s) on screen, not the longest review in the row
      var h = 0; for (var k = a; k <= b; k++) h = Math.max(h, cards[k].offsetHeight);
      var cs = getComputedStyle(track);
      track.style.height = (h + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom)) + 'px';
    }
    function set(i){
      if (i === cur) return; cur = i;
      var last = Math.min(n - 1, i + perView() - 1); if (last > seen) seen = last;
      for (var k = 0; k < n; k++) dotBtns[k].className = (k <= seen ? 'seen' : '') + (k >= i && k <= last ? ' current' : '');
      prev.disabled = i <= 0; next.disabled = last >= n - 1;
      var left = n - 1 - last;
      fit(i, last);
      hint.innerHTML = left > 0 ? 'Swipe for ' + left + ' more <span>&#8594;</span>' : (n > 1 ? 'That\u2019s all for now' : '');
    }
    track.addEventListener('scroll', function(){ if (!raf) raf = requestAnimationFrame(function(){ raf = 0; set(Math.round(track.scrollLeft / step())); }); }, { passive: true });
    prev.addEventListener('click', function(){ go(cur - 1); });
    next.addEventListener('click', function(){ go(cur + 1); });
    track.addEventListener('keydown', function(e){ if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); } });
    function refit(){ cur = -1; set(Math.round(track.scrollLeft / step())); }
    window.addEventListener('resize', refit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);
    requestAnimationFrame(function(){ set(0); });
    if (n < 2) { dots.style.display = 'none'; arrows.style.display = 'none'; row.classList.add('t-single'); }
    return row;
  }

  if (!configured) message('Testimonials are coming soon.');
  else fetch(url + '?action=list')
    .then(function(r){ return r.json(); })
    .then(function(res){
      var items = (res && res.items) || [];
      list.innerHTML = '';
      var elsewhere = [];
      ROWS.forEach(function(def){
        var mine = items.filter(function(t){ return (t.source || 'Website') === def.key; });
        if (!mine.length && def.key !== 'Website') { elsewhere.push(def.key); return; }   // no reviews shown here: just link out
        list.appendChild(buildRow(def, mine));
      });
      if (elsewhere.length) list.appendChild(elsewherePanel(elsewhere));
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
