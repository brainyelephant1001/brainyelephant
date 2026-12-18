/* Brainy Elephant: optional website measurement, never required for access. */
(() => {
  'use strict';
  const ID = 'G-FD0QDPBPBL';
  const KEY = 'be_analytics_consent_v1';
  const MAX_AGE = 180 * 24 * 60 * 60 * 1000;
  const DISABLE = 'ga-disable-' + ID;
  const denied = {analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'};
  let started = false;
  let choice = readChoice();
  window[DISABLE] = true;

  function readChoice() {
    try {
      const value = JSON.parse(localStorage.getItem(KEY));
      if (value && ['allow', 'reject'].includes(value.choice) && Number.isFinite(value.time) && Date.now() - value.time >= 0 && Date.now() - value.time < MAX_AGE) return value.choice;
    } catch (_) { /* Storage may be blocked. Default to no tracking. */ }
    return null;
  }

  function remember(value) {
    choice = value;
    try { localStorage.setItem(KEY, JSON.stringify({choice: value, time: Date.now()})); } catch (_) {}
  }

  function clearAnalyticsCookies() {
    // Clear only the first-party Google Analytics cookies, not authentication or course storage.
    document.cookie.split(';').forEach(part => {
      const name = part.split('=')[0].trim();
      if (!/^_ga(?:_|$)|^_gid$|^_gat(?:_|$)/.test(name)) return;
      const expire = name + '=; Max-Age=0; Path=/; SameSite=Lax';
      document.cookie = expire;
      document.cookie = expire + '; Domain=' + location.hostname;
      if (/(^|\.)brainyelephant\.com$/.test(location.hostname)) document.cookie = expire + '; Domain=brainyelephant.com';
    });
  }

  function safePage() {
    // No query strings, authentication fragments, user accounts, private learning, or test routes.
    const path = location.pathname.replace(/\/index\.html$/i, '/');
    if (location.search || /^#(?![a-z][a-z0-9-]*$)/i.test(location.hash)) return false;
    return ['/', '/library/', '/esol-terms/', '/privacy-policy/', '/great-british-test/', '/dictionary/', '/dictionary/about/', '/dictionary/sources/'].includes(path) ||
      /^\/dictionary\/word\/[a-z0-9-]+\/$/i.test(path) ||
      /^\/apps\/(?:great-british-test-2|scientific-roots|word-roots|wordmaster-classic|wordmaster-living)\/$/.test(path);
  }

  function begin() {
    if (started || choice !== 'allow' || !safePage()) return;
    started = true;
    window[DISABLE] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    const gtag = window.gtag;
    gtag('consent', 'default', denied);
    gtag('consent', 'update', {...denied, analytics_storage: 'granted'});
    gtag('js', new Date());
    let referrer = '';
    try { if (document.referrer) referrer = new URL(document.referrer).origin + '/'; } catch (_) {}
    const page = location.origin + location.pathname;
    gtag('set', {allow_google_signals: false, allow_ad_personalization_signals: false, page_location: page, page_referrer: referrer});
    gtag('config', ID, {allow_google_signals: false, allow_ad_personalization_signals: false, send_page_view: false, cookie_expires: 15552000, cookie_update: false, page_location: page, page_referrer: referrer});
    gtag('event', 'page_view', {send_to: ID, page_location: page, page_referrer: referrer, page_title: document.title});
    const tag = document.createElement('script');
    tag.async = true;
    tag.referrerPolicy = 'no-referrer';
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.append(tag);
  }

  // These are interest signals on the public homepage, NOT confirmed registrations or sales.
  document.addEventListener('click', event => {
    if (!started || choice !== 'allow' || window[DISABLE] || !['/', '/index.html'].includes(location.pathname)) return;
    const link = event.target.closest?.('#esol-offer a');
    if (!link) return;
    let url;
    try { url = new URL(link.href); } catch (_) { return; }
    if (url.origin === location.origin && url.pathname === '/esol/account/') window.gtag('event', 'esol_account_click', {send_to: ID});
    else if (url.origin === 'https://pay.tide.co') window.gtag('event', 'esol_checkout_click', {send_to: ID});
  });

  function stop() {
    window[DISABLE] = true;
    clearAnalyticsCookies();
    // Unload previously running third-party code when consent is withdrawn.
    if (started) { location.reload(); return; }
  }

  // An inline, non-blocking banner with equal prominence for both choices.
  const panel = document.createElement('aside');
  panel.className = 'be-analytics-panel';
  panel.setAttribute('aria-label', 'Optional website analytics');
  panel.innerHTML = '<div class="be-analytics-copy"><strong>Optional analytics cookies</strong><p>May we use Google Analytics to understand visits and improve this website? You can refuse or change your choice at any time. This does not affect access to our services. <a href="/privacy-policy/">Privacy policy</a></p></div><div class="be-analytics-actions"><button type="button" data-choice="allow">Accept analytics</button><button type="button" data-choice="reject">Reject analytics</button></div>';
  const settings = document.createElement('button');
  settings.type = 'button';
  settings.className = 'be-analytics-settings';
  settings.textContent = 'Cookie settings';
  settings.setAttribute('aria-expanded', 'false');
  panel.id = 'be-analytics-panel';
  settings.setAttribute('aria-controls', panel.id);
  const holder = document.createElement('div');
  holder.className = 'be-analytics-footer';
  holder.append(settings);
  document.body.prepend(panel);
  document.body.append(holder);

  function setPanel(open) {
    panel.hidden = !open;
    settings.setAttribute('aria-expanded', String(open));
  }
  panel.addEventListener('click', event => {
    const button = event.target.closest?.('button[data-choice]');
    if (!button) return;
    remember(button.dataset.choice);
    setPanel(false);
    settings.focus({preventScroll: true});
    if (choice === 'allow') begin(); else stop();
  });
  settings.addEventListener('click', () => {
    const open = panel.hidden;
    setPanel(open);
    if (open) { panel.scrollIntoView({block: 'start'}); panel.querySelector('button').focus({preventScroll: true}); }
  });
  window.addEventListener('storage', event => {
    if (event.key !== KEY && event.key !== null) return;
    const next = readChoice();
    if (next === choice) return;
    choice = next;
    setPanel(!choice);
    if (choice === 'allow') begin(); else stop();
  });
  setPanel(!choice);
  if (choice === 'allow') begin(); else clearAnalyticsCookies();
})();
