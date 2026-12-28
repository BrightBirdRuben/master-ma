// Lokale previews openen index.html rechtstreeks.
if(location.protocol==='https:') document.querySelectorAll('a[href="index.html"],a[href="../index.html"]').forEach(a=>a.href='/');
// MASTER M&A — Gedeelde JavaScript
// Mobiel menu + scroll-reveal + year

(function() {
  'use strict';

  // Mobiel menu toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function() {
      navMenu.classList.toggle('is-open');
      const isOpen = navMenu.classList.contains('is-open');
      navToggle.setAttribute('aria-expanded', isOpen);
      navToggle.textContent = isOpen ? '✕' : '☰';
    });
    
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        navToggle.textContent = '☰';
      });
    });
  }

  // Scroll-reveal animatie
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });
    
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
  }
  
  // Jaartal in footer
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
})();

// Statistieken: Google wordt pas geladen na toestemming (basic consent mode).
(function () {
  'use strict';
  const measurementId = 'G-965FR30X92';
  const storageKey = 'masterma-analytics-consent-v1';
  const lifetime = 180 * 24 * 60 * 60 * 1000;
  let choice = null;
  let loaded = false;
  let returnFocus = null;
  const scriptUrl = document.currentScript && document.currentScript.src;
  const cookieUrl = scriptUrl ? new URL('../cookies.html', scriptUrl).href : '/cookies.html';

  function readChoice() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      return saved && saved.expires > Date.now() && ['granted', 'denied'].includes(saved.value)
        ? saved.value : null;
    } catch (_) { return null; }
  }

  function cleanUrl(value) {
    try { const url = new URL(value); return url.origin + url.pathname; }
    catch (_) { return ''; }
  }

  function startAnalytics() {
    // Lokale bestanden en Vercel-previews tellen niet mee in productiestatistieken.
    if (loaded || choice !== 'granted' || !['masterma.be', 'www.masterma.be'].includes(location.hostname)) return;
    loaded = true;
    window['ga-disable-' + measurementId] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'denied', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: 180 * 24 * 60 * 60,
      cookie_update: false,
      page_location: cleanUrl(location.href),
      page_referrer: cleanUrl(document.referrer)
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.appendChild(tag);
  }

  function removeAnalyticsCookies() {
    const parts = location.hostname.split('.');
    const domains = [''];
    for (let i = 0; i < parts.length - 1; i++) {
      domains.push('; domain=' + parts.slice(i).join('.'));
      domains.push('; domain=.' + parts.slice(i).join('.'));
    }
    document.cookie.split(';').forEach(function (item) {
      const name = item.split('=')[0].trim();
      if (name === '_ga' || name.startsWith('_ga_')) {
        domains.forEach(function (domain) {
          document.cookie = name + '=; Max-Age=0; path=/' + domain;
        });
      }
    });
  }

  const panel = document.createElement('section');
  panel.className = 'analytics-consent';
  panel.setAttribute('aria-labelledby', 'analytics-consent-title');
  panel.hidden = true;
  panel.innerHTML = '<h2 id="analytics-consent-title">Uw keuze voor statistieken</h2>' +
    '<p>Met uw toestemming gebruiken we Google Analytics om bezoeken, keuzes op de website, contactklikken, formuliergebruik en klikken op boeklinks te meten. ' +
    'U kunt de website ook zonder deze statistieken gebruiken. Uw keuze kunt u onderaan elke pagina wijzigen.</p>' +
    '<a class="analytics-policy">Meer over cookies</a>' +
    '<div class="analytics-consent-actions"><button type="button" data-consent="denied">Statistieken weigeren</button>' +
    '<button type="button" data-consent="granted">Statistieken aanvaarden</button></div>';
  panel.querySelector('.analytics-policy').href = cookieUrl;
  document.body.appendChild(panel);

  function saveChoice(value) {
    choice = value;
    try { localStorage.setItem(storageKey, JSON.stringify({ value: value, expires: Date.now() + lifetime })); }
    catch (_) { /* De keuze geldt voor deze pagina als opslag niet beschikbaar is. */ }
    panel.hidden = true;
    attribution(); if (value === 'granted') startAnalytics();
    else {
      window['ga-disable-' + measurementId] = true;
      removeAnalyticsCookies();
      // Verwijder ook reeds geladen automatische metingen uit deze pagina.
      if (loaded) { location.reload(); return; }
    }
    if (returnFocus) returnFocus.focus();
  }
  panel.querySelectorAll('[data-consent]').forEach(function (button) {
    button.addEventListener('click', function () { saveChoice(button.dataset.consent); });
  });

  const settings = document.createElement('button');
  settings.type = 'button';
  settings.className = 'analytics-settings';
  settings.textContent = 'Cookievoorkeuren';
  settings.addEventListener('click', function () {
    returnFocus = settings;
    panel.hidden = false;
    panel.querySelector('button').focus();
  });
  const footerLinks = document.querySelector('.footer-bottom-links') || document.querySelector('footer') || document.body;
  footerLinks.appendChild(settings);

  document.addEventListener('click', function (event) {
    if (choice !== 'granted' || !loaded) return;
    const link = event.target.closest && event.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href');
    const method = /^mailto:/i.test(href) ? 'email' : /^tel:/i.test(href) ? 'phone' : null;
    if (method) window.gtag('event', 'contact_click', { contact_method: method });
  });

  document.addEventListener('masterma:decision',function(e){
    if(choice!=='granted'||!loaded||window['ga-disable-'+measurementId])return;
    const {type,id}=e.detail;
    if(!["verkopen","waarde","bod","kopen","financiering","groei","uitkoop","continuiteit","algemeen"].includes(id))return;
    const name={select:'decision_select',contact:'decision_contact_click',service:'decision_service_click'}[type];
    if(name)window.gtag('event',name,{decision_topic:id});
  });
  document.addEventListener('click',function(e){
    if(choice!=='granted'||!loaded||window['ga-disable-'+measurementId])return;
    const link=e.target.closest('.deal a');
    if(!link)return;
    const action={'contact.html?topic=bod':'gesprek','contact.html#tarief-bod':'offerte','verkopen.html#traject':'verkoopmandaat'}[link.getAttribute('href')];
    if(action)window.gtag('event','deal_check_click',{action});
  });
  document.addEventListener('click',function(e){
    if(choice!=='granted'||!loaded||window['ga-disable-'+measurementId])return;
    const link=e.target.closest('.finance a');
    if(!link)return;
    const action={'#mix':'dealpie','#pmv':'pmv','contact.html?topic=financiering':link.closest('#pmv')?'pmv_contact':'contact','contact.html#tarief-financiering':'offerte','inzichten.html#slimme-startup':'boek','kopen.html#check':'overnamecheck','kopen.html#traject':'aankoopmandaat'}[link.getAttribute('href')];
    if(action)window.gtag('event','financing_click',{action});
  });
  document.addEventListener('click',function(e){
    if(choice!=='granted'||!loaded||window['ga-disable-'+measurementId])return;
    const link=e.target.closest('.growth a');
    if(!link)return;
    const action={'contact.html?topic=groei':'contact','waarde.html#scan':'waardering','waarde.html#exit-scan':'exit_scan','inzichten.html#the-sellable-company':'boek','#master-value':'traject','#effect':'berekening'}[link.getAttribute('href')];
    if(action)window.gtag('event','value_growth_click',{action});
  });
  document.addEventListener('click',function(e){
    if(choice!=='granted'||!loaded||window['ga-disable-'+measurementId]||!document.querySelector('.routes'))return;
    const href=e.target.closest('a')?.getAttribute('href');
    const topic=new Map([['verkopen.html','verkoop'],['contact.html?topic=verkopen','gesprek_verkoop'],['#eigen-koper','eigen_koper'],['contact.html?topic=eigen-koper','gesprek_eigen_koper'],['overnamebod-ontvangen.html','deal_check'],['#master-value','master_value'],['bedrijfswaarde-verhogen.html','waardecreatie']]).get(href);
    if(topic)window.gtag('event','homepage_click',{interest:topic});
  });
  document.addEventListener('click',function(e){
    if(choice!=='granted'||!loaded||window['ga-disable-'+measurementId])return;
    const link=e.target.closest('main.sale a,main.sale button');
    if(!link)return;
    const href=link.getAttribute('href')||'';
    const action=link.dataset.route||{'#eigen-koper':'eigen-koper','overnamebod-ontvangen.html':'deal_check','bedrijfswaarde-verhogen.html':'master_value','contact.html?topic=verkopen':'contact_verkoop','contact.html?topic=eigen-koper':'contact_eigen_koper','contact.html?topic=onderhandeling':'contact_onderhandeling'}[href];
    if(action)window.gtag('event','sale_interest',{action});
  });
  document.addEventListener('masterma:valuation',function(e){
    if(choice!=='granted'||!loaded||window['ga-disable-'+measurementId])return;
    window.gtag('event','valuation_interest',{action:e.detail});
  });
  document.addEventListener('masterma:purchase',function(e){
    if(choice!=='granted'||!loaded||window['ga-disable-'+measurementId])return;
    window.gtag('event','purchase_interest',{action:e.detail});
  });
  document.addEventListener('click',function(e){
    if(choice!=='granted'||!loaded||window['ga-disable-'+measurementId])return;
    const link=e.target.closest('a[href]');
    if (link) {
      const book = link.origin === 'https://www.slimmestartup.be' && link.pathname === '/gratis-boek' ? 'slimme-startup'
        : link.origin === 'https://www.mastervalue.be' && link.pathname === '/the-sellable-company/' ? 'the-sellable-company' : '';
      if(book)window.gtag('event','book_click',{book_id:book});
    }
    if(link?.hostname==='www.mastervalue.be'){
      window.gtag('event','master_value_click',{destination:link.pathname+link.hash});
    }
  });
  document.addEventListener('masterma:pricing',function(e){
    if(choice!=='granted'||!loaded||window['ga-disable-'+measurementId])return;
    const {name,service}=e.detail;
    if(['pricing_service_select','slimme_startup_click','pricing_mandate_click','pricing_quote_click','pricing_details_view'].includes(name))window.gtag('event',name,{service});
  });
  const sourcePages = ["/beslissingscentrum.html","/aandeelhouders.html","/algemene-voorwaarden.html","/bedrijfswaarde-verhogen.html","/contact.html","/continuiteit.html","/cookies.html","/diensten.html","/disclaimer.html","/index.html","/inzichten.html","/kopen.html","/master-advocaten.html","/over-ons.html","/overnamebod-ontvangen.html","/overnamefinanciering.html","/privacy.html","/referenties.html","/verkopen.html","/waarde.html","/werkwijze.html","/inzichten/5-alarmsignalen-dat-je-onderneming-kwetsbaar-wordt.html","/inzichten/5-obstakels-die-een-verkoop-vertragen-of-blokkeren.html","/inzichten/bestuurdersaansprakelijkheid-wanneer-wordt-het-echt-gevaarlijk.html","/inzichten/de-10-meest-voorkomende-cognitieve-valkuilen-voor-bedrijfskopers.html","/inzichten/hoe-maak-je-je-onderneming-exit-ready-zonder-te-verkopen.html","/inzichten/waarom-tijdige-exit-voorbereiding-het-verschil-maakt.html","/inzichten/wanneer-is-een-bedrijf-juridisch-verkoopbaar.html","/inzichten/wanneer-loop-je-als-zaakvoerder-persoonlijk-risico.html","/inzichten/wat-als-je-te-laat-reageert-op-signalen-van-stress.html","/inzichten/wat-betekent-continuiteit-juridisch-voor-een-kmo.html","/inzichten/wat-ondernemers-onderschatten-bij-een-overname.html"];
  for(const [key,eventName] of Object.entries({callback:'callback_request',start:'contact_form_start',error:'contact_form_error',success:'generate_lead'})){
    document.addEventListener('masterma:contact-'+key,function(e){
      if(choice!=='granted'||!loaded||window['ga-disable-'+measurementId])return;
      const source=e.detail==='/'?'/index.html':e.detail;
      const interest=document.getElementById('topic')?.value;
      const purchase=new URLSearchParams(location.search).get('aankoop');
      const category=['eerste','zoeken','concreet','mbo','familie','groeien','mandaat','gevonden','pmv','mix','check'].includes(purchase)&&['kopen','financiering'].includes(interest)?{purchase_topic:purchase}:{};
      const sale=['verkopen','eigen-koper','onderhandeling','bod','groei'].includes(interest)?{sale_topic:interest}:{};
      window.gtag('event',eventName,{...category,...sale,contact_topic:['verkopen','waarde','onderhandeling','eigen-koper','bod','kopen','financiering','aandeelhouders','continuiteit','groei','advies','samenwerking','anders'].includes(interest)?interest:'onbekend',contact_preference:['geen','telefoon','email','afspreken'][document.getElementById('voorkeur')?.selectedIndex]||'geen',form_id:'contact',method:'contact_form',source_page:sourcePages.includes(source)?source:'onbekend'});
    });
  }

  window.addEventListener('storage', function (event) {
    if (event.key !== storageKey && event.key !== null) return;
    choice = readChoice();
    if (choice !== 'granted') {
      window['ga-disable-' + measurementId] = true;
      removeAnalyticsCookies();
      if (loaded) { location.reload(); return; }
    } else startAnalytics();
    panel.hidden = choice !== null;
  });

  choice = readChoice();
  function attribution(page) {
    try {
      if(choice!=='granted'){sessionStorage.removeItem('mma-source');return {}}
      const host=document.referrer && new URL(document.referrer).hostname.replace(/^www\./,'');
      const labels=new Map([['google.be','Google'],['google.com','Google'],['linkedin.com','LinkedIn'],['vlaio.be','VLAIO'],['overnamemarkt.be','Overnamemarkt'],['bing.com','Bing']]);
      if(host && host!=='masterma.be')sessionStorage.setItem('mma-source',labels.get(host)||'Andere verwijzer');
      return {bron:sessionStorage.getItem('mma-source')||'Onbekend',pagina:page==='/'?'index.html':page?.split('/').pop()||'contact.html'};
    } catch {return {}}
  }
  window.mmaSource=attribution;
  attribution();
  if (choice === 'granted') startAnalytics();
  else removeAnalyticsCookies();
  panel.hidden = choice !== null;
})();
