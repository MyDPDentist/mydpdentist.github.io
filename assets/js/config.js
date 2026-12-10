/*
  Site settings — the only file you need to edit to connect the forms.

  appointmentsUrl : Web app URL from the Apps Script in the "appointments" sheet
  testimonialsUrl : Web app URL from the Apps Script in the "testimonials" sheet
  turnstileSiteKey: Cloudflare Turnstile SITE key (the public one, not the secret)
  interactsUrl: Web app URL from the Apps Script in the interactsUrl sheet. Tracks web interactions.

  Site addresses: the site currently runs at https://mydpdentist.github.io
  mydpdentist.com and www.mydpdentist.com are already allowed in both Apps Scripts
  and should be listed as hostnames in the Turnstile widget, ready for a future switch.
  All page links are relative, so nothing else needs to change when the domain moves.
*/
window.SITE = {
  appointmentsUrl: 'https://script.google.com/macros/s/AKfycbwtq1aGARGZ4qNkUxp045C6597aBGOGdJ2v30UlRkLfcHnDBXVnolXhe2ezTRroqf0W/exec',
  testimonialsUrl: 'https://script.google.com/macros/s/AKfycbx191VZ7qrZETJDVeV809pD2YsI9cGXuOlIHBDa17beZX9RaywxnKlsZ4esYl8Z02pAkw/exec',
  turnstileSiteKey: '0x4AAAAAAGovdpxShPcSwkI4',
  interactsUrl: 'https://script.google.com/macros/s/AKfycby_EQweUNnj7qnEHmiLXp5Pp9NSa6Dk2xbKYnSYw_NN2fr1ejWDqL1Kv_mxnjOJPS__TQ/exec'
};
