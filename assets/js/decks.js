/* Swipe-card decks on the Learn page */
(function(){
  var MOBILE = window.matchMedia('(max-width: 640px)');
  var toast = function(m){ window.siteToast && window.siteToast(m); };

  function shareCard(card){
    var url = location.href.split('#')[0] + '#' + card.dataset.id;
    var title = card.querySelector('h3') ? card.querySelector('h3').textContent : document.title;
    if (navigator.share) { navigator.share({title: title + ' | Shawn O\'Berry DDS', url: url}).catch(function(){}); return; }
    var done = function(){ toast('Link copied'); };
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function(){ prompt('Copy this link:', url); });
    else prompt('Copy this link:', url);
  }

  // ---- Two ways to read: "The gist" (just the headlines, bold lines and destinations) or everything ----
  var MODE = 'quick';
  try { MODE = localStorage.getItem('learnMode') || 'quick'; } catch (e) {}
  // Gist mode shows the short "gist" cards (his headlines, destinations and closing lines);
  // full mode shows every card. Each mode removes the other's cards before the deck is built.
  function gist(root, quick){
    var q = quick === undefined ? MODE === 'quick' : quick;
    root.querySelectorAll(q ? ':scope > .card:not(.gist-card)' : ':scope > .gist-card').forEach(function(c){ c.remove(); });
    return root;
  }
  function minsOf(html, quick){
    var tmp = document.createElement('div'); tmp.innerHTML = html; gist(tmp, !!quick);
    return Math.max(1, Math.round(((tmp.textContent.match(/\S+/g) || []).length) / 220));
  }
  document.body.classList.toggle('read-gist', MODE === 'quick');

  var BOOK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5C4.5 4 8 4 12 6c4-2 7.5-2 10-.5V19c-2.5-1.5-6-1.5-10 .5-4-2-7.5-2-10-.5z"/><path d="M12 6v13.5"/></svg>';
  var decks = [];
  document.querySelectorAll('[data-deck]').forEach(function(deck){
    var d = { name: deck.getAttribute('data-deck'), deck: deck, track: deck.querySelector('[data-track]'),
      dotsEl: deck.querySelector('[data-dots]'), countEl: deck.querySelector('[data-count]'), hintEl: deck.querySelector('[data-hint]'),
      prev: deck.querySelector('[data-prev]'), next: deck.querySelector('[data-next]'), cards: [], dots: [], current: -1, seen: 0, raf: 0 };
    d.src = d.track.innerHTML;
    d.minsFull = minsOf(d.src, false); d.minsQuick = minsOf(d.src, true);
    d.mins = MODE === 'quick' ? d.minsQuick : d.minsFull;
    decks.push(d);

    d.prev.addEventListener('click', function(){ back(d); });
    d.next.addEventListener('click', function(){ go(d, d.current + 1); });
    d.track.tabIndex = 0;
    d.track.addEventListener('keydown', function(e){
      if (e.key === 'ArrowRight'){ e.preventDefault(); go(d, d.current + 1); }
      if (e.key === 'ArrowLeft'){ e.preventDefault(); back(d); }
    });
    // Live indicator: update on every animation frame while scrolling
    d.track.addEventListener('scroll', function(){
      if (!d.raf) d.raf = requestAnimationFrame(function(){ d.raf = 0; setIndex(d, nearest(d)); });
      clearTimeout(d.settle); d.settle = setTimeout(function(){ settle(d); fit(d); }, 140);
    }, {passive:true});
  });

  // Cliffhangers: a <div class="beat"> ends the card with centred dots; the punchline opens the next card
  function splitBeats(d, cards){
    var out = [];
    cards.forEach(function(card){
      if (!card.querySelector(':scope > .beat')) { out.push(card); return; }
      var part = card.querySelector('.part'), h3 = card.querySelector('h3'), n = 0, cur = card;
      var nodes = Array.prototype.slice.call(card.childNodes);
      nodes.forEach(function(node){
        if (node.nodeType === 1 && node.classList.contains('beat')) {
          var dots = document.createElement('p'); dots.className = 'pause'; dots.setAttribute('aria-hidden', 'true');
          dots.innerHTML = '<span>&middot;</span><span>&middot;</span><span>&middot;</span>';
          cur.appendChild(dots); out.push(cur); n++;
          cur = document.createElement('article'); cur.className = 'card moment';
          cur.dataset.id = card.dataset.id + 'r' + n;
          if (card.dataset.full) cur.dataset.full = card.dataset.full;
          node.remove();
        } else if (cur !== card) cur.appendChild(node);
      });
      out.push(cur);
    });
    d.track.innerHTML = ''; out.forEach(function(c){ d.track.appendChild(c); });
    // a reveal card with little else on it is centred vertically
    out.forEach(function(c){ if (c.classList.contains('moment') && c.querySelectorAll(':scope > p, :scope > ul, :scope > ol, :scope > div').length <= 4) c.classList.add('moment-center'); });
    return out;
  }

  // Yes / No polls: record the answer (anonymously) and move on to the next card
  function wirePolls(d){
    d.track.querySelectorAll('.poll').forEach(function(poll){
      var id = poll.getAttribute('data-poll'), key = 'poll:' + id, prev = null;
      try { prev = localStorage.getItem(key); } catch (e) {}
      function mark(ans){
        poll.querySelectorAll('[data-answer]').forEach(function(b){ b.classList.toggle('chosen', b.getAttribute('data-answer') === ans); b.setAttribute('aria-pressed', b.getAttribute('data-answer') === ans ? 'true' : 'false'); });
        var t = poll.querySelector('.poll-thanks'); if (t) t.hidden = false;
      }
      if (prev) mark(prev);
      poll.querySelectorAll('[data-answer]').forEach(function(b){
        b.addEventListener('click', function(){
          var ans = b.getAttribute('data-answer');
          mark(ans);
          try { localStorage.setItem(key, ans); } catch (e) {}
          window.track && window.track.poll(id, ans);
          var card = poll.closest('.card'), k = d.cards.indexOf(card);
          setTimeout(function(){ go(d, (k > -1 ? k : d.current) + 1); }, 450);
        });
      });
    });
  }

  function readLine(d){
    var el = d.deck.querySelector('[data-read]'); if (!el) return;
    el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>' +
      (MODE === 'quick' ? 'The gist &middot; about ' + d.minsQuick + ' min &middot; <button type="button" class="mode-link" data-mode="full">Read everything</button>'
                        : 'About ' + d.minsFull + ' min read &middot; <button type="button" class="mode-link" data-mode="quick">Just the gist</button>');
  }
  function build(d, keepId){
    d.mins = MODE === 'quick' ? d.minsQuick : d.minsFull;
    readLine(d);
    d.track.innerHTML = d.src;
    gist(d.track);
    var cards = splitBeats(d, Array.prototype.slice.call(d.track.children));
    if (MOBILE.matches) {
      // Phones: re-flow each section into screen-sized cards (more, shorter cards)
      var maxH = Math.max(470, window.innerHeight - 240);
      var out = [];
      d.track.innerHTML = '';
      cards.forEach(function(card){
        card.querySelectorAll('hr.split').forEach(function(h){ h.remove(); });
        var part = card.querySelector('.part'), h3 = card.querySelector('h3') || card.querySelector('.cont');
        var blocks = Array.prototype.slice.call(card.children).filter(function(el){ return el !== part && el !== h3; });
        var pageNo = 0, page;
        function newPage(){
          page = document.createElement('article'); page.className = pageNo ? 'card' : card.className;
          page.dataset.id = card.dataset.id + (pageNo ? 'p' + (pageNo + 1) : '');
          if (pageNo === 0) { if (part) page.appendChild(part); if (h3) page.appendChild(h3); page._h = page.children.length; }
          else page._h = 0;
          if (card.dataset.full) page.dataset.full = card.dataset.full;
          pageNo++; d.track.appendChild(page); out.push(page); page._n = 0;
        }
        function tooTall(){ return page.offsetHeight > maxH; }
        function add(el){
          if (el.classList && el.classList.contains('pause')) { page.appendChild(el); return; }
          page.appendChild(el); page._n++;
          if (!tooTall() || page._n === 1) {
            // a single block that is still too tall: split lists item by item
            if (tooTall() && /^(UL|OL)$/.test(el.tagName) && el.children.length > 1) splitList(el);
            return;
          }
          page.removeChild(el); page._n--; newPage(); add(el);
        }
        function splitList(list){
          var items = Array.prototype.slice.call(list.children), start = 0;
          while (tooTall() && list.children.length > 1) {
            var moved = [];
            while (tooTall() && list.children.length > 1) moved.unshift(list.removeChild(list.lastElementChild));
            start += list.children.length;
            var rest = list.cloneNode(false);
            if (list.tagName === 'OL') { rest.setAttribute('start', start + 1); rest.style.counterReset = 'c ' + start; }
            moved.forEach(function(li){ rest.appendChild(li); });
            newPage(); page.appendChild(rest); page._n = 1; list = rest;
          }
        }
        newPage();
        var first = out.length - 1;
        blocks.forEach(add);
        // even out: don't leave a tiny last card for this section
        var pages = out.slice(first);
        while (pages.length > 1) {
          var last = pages[pages.length - 1], prev = pages[pages.length - 2];
          var prevBlocks = Array.prototype.slice.call(prev.children).slice(prev._h || 0);
          if (last.offsetHeight > maxH * 0.55 || prevBlocks.length < 2) break;
          var mv = prevBlocks[prevBlocks.length - 1];
          last.insertBefore(mv, last.children[last._h || 0] || null);
          if (last.offsetHeight > maxH) { prev.appendChild(mv); break; }
        }
      });
      cards = out;
    }
    var n = cards.length;
    d.cards = cards; d.dotsEl.innerHTML = ''; d.current = -1; d.seen = 0;
    cards.forEach(function(card, i){
      card.id = card.dataset.id;
      card.setAttribute('aria-roledescription','card');
      card.setAttribute('aria-label', (i+1) + ' of ' + n);
      var sb = document.createElement('button');
      sb.type = 'button'; sb.className = 'share'; sb.setAttribute('aria-label','Share this card');
      sb.innerHTML = '<svg aria-hidden="true"><use href="#i-share"/></svg>';
      sb.addEventListener('click', function(){ shareCard(card); });
      card.appendChild(sb);
      var full = (MODE === 'quick' && card.dataset.full) ? '<button type="button" class="full-read" data-goto="' + card.dataset.full + '" aria-label="Read this part in full">' + BOOK + 'Full read</button>' : '';
      if (i < n-1) {
        var foot = document.createElement('div'); foot.className = 'card-foot';
        var left = n-1-i;
        foot.innerHTML = full;
        var nb = document.createElement('button'); nb.type = 'button'; nb.className = 'next-link'; nb.innerHTML = 'Next card &#8594;';
        nb.addEventListener('click', function(){ go(d, i+1); });
        foot.appendChild(nb); card.appendChild(foot);
      } else if (full) {
        var ef = card.querySelector('.card-foot');
        if (ef) ef.insertAdjacentHTML('afterbegin', full);
        else { var f2 = document.createElement('div'); f2.className = 'card-foot'; f2.innerHTML = full; card.appendChild(f2); }
      }
      var li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button'; b.setAttribute('aria-label','Go to card ' + (i+1));
      b.addEventListener('click', function(){ go(d, i); });
      li.appendChild(b); d.dotsEl.appendChild(li);
    });
    d.dots = d.dotsEl.querySelectorAll('button');
    if (window.ResizeObserver) {
      if (d.ro) d.ro.disconnect();
      d.ro = new ResizeObserver(function(){ fit(d); });
      cards.forEach(function(c){ d.ro.observe(c); });
    }
    wirePolls(d);
    var label = document.querySelector('[data-chapter="' + d.name + '"]');
    if (label) label.innerHTML = n + ' cards &middot; ' + d.mins + ' min read';
    var start = 0;
    if (keepId) { var kb = keepId.replace(/(r\d+)?(p\d+)?$/, ''), hit = -1; cards.forEach(function(c, k){ if (c.dataset.id === keepId) hit = k; else if (hit < 0 && c.dataset.id === kb) start = k; }); if (hit >= 0) start = hit; }
    d.track.scrollLeft = start ? cards[start].offsetLeft - cards[0].offsetLeft : 0;
    setIndex(d, start);
  }

  function fit(d){
    var L = d.track.scrollLeft, W = d.track.clientWidth, h = 0, base = d.cards[0] ? d.cards[0].offsetLeft : 0;
    d.cards.forEach(function(c){ var x = c.offsetLeft - base; if (x < L + W - 20 && x + c.offsetWidth > L + 20) h = Math.max(h, c.offsetHeight); });
    if (!h && d.cards[d.current]) h = d.cards[d.current].offsetHeight;
    if (h) d.track.style.height = h + 14 + 'px';
  }
  function step(d){ return d.cards.length > 1 ? d.cards[1].offsetLeft - d.cards[0].offsetLeft : 1; }
  function nearest(d){
    var max = d.track.scrollWidth - d.track.clientWidth;
    if (d.cards.length > 1 && max > 0 && d.track.scrollLeft >= max - 4) return d.cards.length - 1;
    return Math.max(0, Math.min(d.cards.length - 1, Math.round(d.track.scrollLeft / step(d))));
  }
  function go(d, i){
    i = Math.max(0, Math.min(d.cards.length - 1, i));
    d.track.scrollTo({left: i * step(d), behavior: 'smooth'});
  }
  // Back one card from the LEFT-most card on screen (with two cards showing at the end, "current" is the right one)
  function back(d){ go(d, Math.round(d.track.scrollLeft / step(d)) - 1); }
  function setIndex(d, i){
    if (i === d.current) { fit(d); return; }
    d.current = i; if (i > d.seen) d.seen = i;
    var n = d.cards.length;
    for (var k = 0; k < n; k++) {
      var dot = d.dots[k];
      dot.className = (k <= d.seen ? 'seen' : '') + (k === i ? ' current' : '');
      if (k === i) dot.setAttribute('aria-current','step'); else dot.removeAttribute('aria-current');
    }
    // two cards on screen (desktop): show the pair, e.g. "2–3 / 3"
    var per = Math.max(1, Math.round(d.track.clientWidth / step(d))), last = Math.min(n - 1, i + per - 1), first = Math.max(0, last - per + 1);
    d.countEl.innerHTML = '<b>' + (first === last ? (i+1) : (first+1) + '\u2013' + (last+1)) + '</b> / ' + n;
    d.prev.disabled = first === 0; d.next.disabled = last >= n-1;
    var left = n-1-i;
    d.hintEl.innerHTML = left ? 'Swipe <span>&#8594;</span>' : '';
    fit(d);
    window.track && window.track.progress(d.name, i + 1, n, d.cards[i].dataset.id, MOBILE.matches ? 'phone' : 'desktop');
  }
  function settle(d){
    // after a swipe from deep inside a long card, bring the new card's top into view
    var top = d.deck.getBoundingClientRect().top;
    if (top < -40) window.scrollTo({top: window.scrollY + top - (MOBILE.matches ? 40 : 70), behavior: 'smooth'});
  }
  function fitHeights(){ decks.forEach(function(d){ if (d.cards.length) fit(d); }); }

  function openFromHash(){
    var id = location.hash.slice(1); if (!id) return;
    var base = id.replace(/(r\d+)?(p\d+)?$/, '');
    var found = decks.some(function(d){ return d.cards.some(function(c){ return c.dataset.id === id; }); });
    decks.forEach(function(d){
      d.cards.forEach(function(c, k){
        if (c.dataset.id === id || c.dataset.part === id || (!found && c.dataset.id === base)) { found = true;
          d.track.scrollLeft = k * step(d); setIndex(d, k);
          setTimeout(function(){ d.deck.scrollIntoView({behavior:'auto', block:'start'}); }, 50);
        }
      });
    });
  }

  decks.forEach(function(d){ build(d); });
  openFromHash();
  window.addEventListener('hashchange', openFromHash);
  window.addEventListener('load', fitHeights);
  var rT, lastW = window.innerWidth; window.addEventListener('resize', function(){ fitHeights(); clearTimeout(rT); rT = setTimeout(function(){ if (MOBILE.matches && window.innerWidth !== lastW) { lastW = window.innerWidth; onChange(); } }, 400); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitHeights);
  var onChange = function(){ decks.forEach(function(d){ var c = d.cards[d.current]; build(d, c && c.dataset.id); }); };
  if (MOBILE.addEventListener) MOBILE.addEventListener('change', onChange); else MOBILE.addListener(onChange);

  // Jump to a card by id (phones split cards into pages; the first page keeps the id)
  function jumpTo(id){
    var found = false;
    decks.forEach(function(d){ d.cards.forEach(function(c, k){
      if (!found && (c.dataset.id === id || c.dataset.part === id)) { found = true; d.track.scrollLeft = k * step(d); setIndex(d, k);
        setTimeout(function(){ d.deck.scrollIntoView({behavior:'smooth', block:'start'}); }, 30); }
    }); });
    return found;
  }
  function setMode(m){
    if (m === MODE) return;
    MODE = m; try { localStorage.setItem('learnMode', m); } catch (err) {}
    document.body.classList.toggle('read-gist', MODE === 'quick');
    showMode && showMode(); decks.forEach(function(d){ build(d); });
  }
  document.addEventListener('click', function(e){
    var g = e.target.closest && e.target.closest('[data-goto]');
    if (g) { e.preventDefault(); setMode('full'); jumpTo(g.getAttribute('data-goto')); return; }
    var p = e.target.closest && e.target.closest('[data-part-link]');
    if (p) { e.preventDefault(); var id = p.getAttribute('data-part-link'); if (!jumpTo(id)) jumpTo('g-' + id); history.replaceState(null, '', '#' + id); }
  });

  // Mode switch: under the chapter tiles, plus a link in each section's read-time line
  var intro = document.querySelector('.learn-intro .sections') || document.querySelector('.learn-intro .chapters');
  if (intro) {
    var sw = document.createElement('div'); sw.className = 'read-mode'; sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', 'How much do you want to read?');
    var q = 0, f = 0; decks.forEach(function(d){ q += d.minsQuick; f += d.minsFull; });
    sw.innerHTML = '<button type="button" data-mode="quick"><b>&#9889; Just the gist</b><span>about ' + q + ' min</span></button>' +
                   '<button type="button" data-mode="full"><b>&#128214; Read everything</b><span>about ' + f + ' min</span></button>';
    intro.parentNode.insertBefore(sw, intro.nextSibling);
  }
  function showMode(){ document.querySelectorAll('.read-mode [data-mode]').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-mode') === MODE); b.setAttribute('aria-pressed', b.getAttribute('data-mode') === MODE); }); }
  showMode();
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-mode]'); if (!b) return;
    var m = b.getAttribute('data-mode'); if (m === MODE) return;
    var keep = null; decks.forEach(function(d){ var c = d.cards[d.current]; if (!keep && c && c.getBoundingClientRect().top < innerHeight && c.getBoundingClientRect().bottom > 0) keep = c.dataset.part || null; });
    setMode(m); if (keep) jumpTo(keep);
  });
})();
