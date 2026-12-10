/*
  Site settings — the only file you need to edit to connect the forms.

  appointmentsUrl : Web app URL from the Apps Script in the "2026-12-appointments" sheet
  testimonialsUrl : Web app URL from the Apps Script in the "2026-12-testimonials" sheet
  turnstileSiteKey: Cloudflare Turnstile SITE key (the public one, not the secret)

  Site addresses: the site currently runs at https://mydpdentist.github.io
  mydpdentist.com and www.mydpdentist.com are already allowed in both Apps Scripts
  and should be listed as hostnames in the Turnstile widget, ready for a future switch.
  All page links are relative, so nothing else needs to change when the domain moves.
*/
window.SITE = {
  appointmentsUrl: 'PASTE_APPOINTMENTS_WEB_APP_URL',
  testimonialsUrl: 'PASTE_TESTIMONIALS_WEB_APP_URL',
  turnstileSiteKey: 'PASTE_TURNSTILE_SITE_KEY'
};
