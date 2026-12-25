(() => {
  'use strict';
  const id = 'G-86VDXHDM8J';
  const key = 'amir_analytics_consent_v1';
  let choice = null, loaded = false;
  try { choice = localStorage.getItem(key); } catch (_) { }
  const canonical = document.querySelector('link[rel="canonical"]');
  const page = new URL(canonical.href);
  const safePage = page.origin + page.pathname;
  const privacyLink = document.querySelector('.amir-privacy-footer a');
  function load() {
    if (loaded || choice !== 'yes' || location.protocol !== 'https:') return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, page_location: safePage, page_referrer: '', page_title: document.title });
    window.gtag('event', 'page_view', { page_location: safePage, page_referrer: '' });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }
  window.amirTrack = function (name, source) {
    if (choice !== 'yes' || !loaded || !['whatsapp_click', 'generate_lead'].includes(name)) return;
    window.gtag('event', name, { contact_source: source, page_location: safePage, page_referrer: '' });
  };
  document.addEventListener('click', e => {
    const a = e.target.closest?.('a[href]');
    if (!a) return;
    try { if (['wa.me', 'api.whatsapp.com', 'web.whatsapp.com'].includes(new URL(a.href).hostname)) window.amirTrack('whatsapp_click', 'whatsapp'); } catch (_) { }
  }, true);
  const panel = document.createElement('section');
  panel.className = 'amir-cookie-panel';
  panel.setAttribute('aria-label', 'Preferencias de cookies analíticas');
  panel.innerHTML = '<h2>Cookies analíticas</h2><p>Usamos Google Analytics, solo si aceptás, para conocer las visitas y los contactos. Podés rechazar sin afectar el sitio o cambiar tu decisión cuando quieras. <a href="https://policies.google.com/privacy?hl=es" target="_blank" rel="noopener noreferrer">Privacidad de Google</a>.</p><div class="amir-cookie-actions"><button type="button" data-choice="no">Rechazar</button><button type="button" data-choice="yes">Aceptar</button></div>';
  if (privacyLink) {
    const link = document.createElement('a');
    link.href = privacyLink.href;
    link.textContent = 'Política de privacidad y cookies';
    panel.querySelector('p').append(' ', link, '.');
  }
  const settings = document.createElement('button');
  settings.type = 'button'; settings.className = 'amir-cookie-settings'; settings.textContent = 'Preferencias de cookies';
  settings.setAttribute('aria-expanded', 'false');
  function show(open) { panel.hidden = !open; settings.setAttribute('aria-expanded', String(open)); }
  function save(value) {
    const revoke = loaded && value === 'no';
    choice = value;
    try { localStorage.setItem(key, value); } catch (_) { }
    if (value === 'no') {
      window['ga-disable-' + id] = true;
      for (const item of document.cookie.split(';')) {
        const name = item.split('=')[0].trim();
        if (!/^_ga(?:_|$)/.test(name)) continue;
        for (const domain of ['', '; domain=' + location.hostname, '; domain=.desarrollowebamir.com.ar']) document.cookie = name + '=; Max-Age=0; path=/' + domain;
      }
    } else { window['ga-disable-' + id] = false; load(); }
    show(false); settings.focus({ preventScroll: true });
    if (revoke) location.reload();
  }
  panel.querySelectorAll('button').forEach(b => b.addEventListener('click', () => save(b.dataset.choice)));
  settings.addEventListener('click', () => { show(panel.hidden); if (!panel.hidden) panel.querySelector('button').focus(); });
  const footer = document.querySelector('footer');
  const settingsRow = document.createElement('div');
  settingsRow.className = 'amir-cookie-footer';
  settingsRow.append(settings);
  (footer || document.body).append(settingsRow);
  document.body.append(panel);
  show(choice !== 'yes' && choice !== 'no');
  load();
})();
