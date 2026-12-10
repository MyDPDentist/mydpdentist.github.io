/* Appointment request form -> Google Sheet (2026-12-appointments) */
(function(){
  var form = document.getElementById('apptForm'); if (!form) return;
  var msg = document.getElementById('formMsg'), btn = document.getElementById('formBtn');
  var d1 = form.preferred_date, d2 = form.backup_date;
  function iso(d){ return new Date(d.getTime() - d.getTimezoneOffset()*60000).toISOString().slice(0,10); }
  var tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
  d1.min = d2.min = iso(tomorrow);
  function say(t, ok){ msg.textContent = t; msg.className = 'form-msg ' + (ok ? 'ok' : 'err'); }
  form.addEventListener('submit', function(e){
    e.preventDefault();
    Array.prototype.forEach.call(form.elements, function(el){ el.classList && el.classList.add('touched'); });
    if (!form.checkValidity()) { say('Please fill in the required fields (marked *).'); form.reportValidity(); return; }
    var url = window.SITE && window.SITE.appointmentsUrl;
    if (!url || url.indexOf('PASTE_') === 0) { say('Online requests are not switched on yet. Please call (949) 496-6413.'); return; }
    var data = new URLSearchParams(new FormData(form));
    if (!data.get('cf-turnstile-response')) { say('Please complete the "verify you are human" check.'); return; }
    btn.disabled = true; btn.textContent = 'Sending…'; say('', true);
    fetch(url, { method: 'POST', body: data })
      .then(function(r){ return r.json(); })
      .then(function(res){
        if (!res.ok) throw new Error(res.error || 'error');
        form.innerHTML = '<div class="form-done"><b>Thank you!</b>We received your request. Our team will reach out during business hours (M–F 8am–5pm) to confirm your appointment.</div>';
      })
      .catch(function(err){
        btn.disabled = false; btn.textContent = 'Request appointment';
        window.resetCaptcha && window.resetCaptcha(form);
        say(String(err.message) === 'captcha' ? 'The human check expired. Please try it again.' : 'Sorry, something went wrong. Please call (949) 496-6413 or try again.');
      });
  });
})();
