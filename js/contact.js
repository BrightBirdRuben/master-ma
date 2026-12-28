// Ontvangstbevestiging door Formspree, onafhankelijk van toestemming voor statistieken.
(function () {
  'use strict';
  const form = document.getElementById('contact-form');
  if (!form || !window.fetch || !window.FormData || !window.AbortController) return;
  const button = form.querySelector('button[type="submit"]');
  const status = document.getElementById('contact-status');
  const fallback = document.getElementById('contact-fallback');

  const choice={"#tarief-waarde":["waarde","MASTER Bedrijfswaardering"],"#tarief-bod":["bod","MASTER Deal Check"],"#tarief-koper":["kopen","MASTER Overnamecheck"],"#tarief-aandelen":["aandeelhouders","MASTER Aandeelhoudersscan"],"#tarief-krediet":["continuiteit","MASTER Financieringsscan"],"#tarief-exit":["verkopen","MASTER Exit Readiness"],"#tarief-uitkoop":["aandeelhouders","MASTER Uitkoopbegeleiding"],"#tarief-financiering":["financiering","MASTER Overnamefinanciering"],"#tarief-cash":["continuiteit","MASTER Continuïteitsscan"],"#tarief-plan":["kopen","MASTER 100-Day Plan"]}[location.hash];
  const get=id=>document.getElementById(id);
  const email=get('email'),phone=get('phone'),pref=get('voorkeur'),topic=get('topic'),msg=get('message');
  const param=new URLSearchParams(location.search).get('topic');
  const cases22={"verkoop": ["waarde", "Ik overweeg mijn bedrijf te verkopen"], "bod": ["bod", "Is het bod op mijn bedrijf correct?"], "uitkoop": ["aandeelhouders", "Ik wil een vennoot uitkopen"], "instap": ["aandeelhouders", "Een nieuwe aandeelhouder stapt in"], "familie": ["waarde", "Mijn kinderen nemen de onderneming over"], "aankoop": ["kopen", "Ik wil een bedrijf overnemen"], "groei": ["waarde", "Is mijn onderneming meer waard geworden?"], "later": ["verkopen", "Ik wil over enkele jaren verkopen"]};
  const purchase=new URLSearchParams(location.search).get("aankoop");
  const purchaseTopics={"eerste": ["kopen", "Ik wil voor het eerst ondernemen."], "zoeken": ["kopen", "Ik zoek een bedrijf om over te nemen."], "concreet": ["kopen", "Ik wil een bod voorbereiden."], "mbo": ["kopen", "Ik wil mijn werkgever overnemen."], "familie": ["kopen", "Ik wil het familiebedrijf overnemen."], "groeien": ["kopen", "Ik wil een concurrent overnemen."], "mandaat": ["kopen", "Ik wil een actief aankoopmandaat bespreken."], "gevonden": ["kopen", "Ik heb een bedrijf op het oog en wil begeleiding tot de overdracht."], "pmv": ["financiering", "Ik wil bespreken of PMV mijn overname kan helpen financieren."], "mix": ["financiering", "Ik wil mijn financieringsmix en terugbetalingscapaciteit laten onderzoeken."], "check": ["kopen", "Ik wil een MASTER Overnamecheck bespreken."]};
  const reason=Object.hasOwn(purchaseTopics,purchase)?'aankoop-'+purchase:new URLSearchParams(location.search).get("aanleiding");
  if(Object.hasOwn(purchaseTopics,purchase)) cases22[reason]=purchaseTopics[purchase];
  if(Object.hasOwn(cases22,reason)&&cases22[reason][0]===param&&!choice)msg.value=cases22[reason][1];
  const suggestion=choice?'Ik ontvang graag een voorstel voor '+choice[1]+'.':'';
  topic.value=choice?choice[0]:({'#verkoopgesprek':'verkopen','#aandeelhouders':'aandeelhouders','#continuiteit':'continuiteit'}[location.hash]||{'exit-readiness':'verkopen','overname-analyse':'kopen'}[param]||param||'');
  if(topic.selectedIndex<0)topic.selectedIndex=0;
  if(choice&&!msg.value)msg.value=suggestion;
  topic.onchange=()=>{if(Object.hasOwn(cases22,reason)&&topic.value!==param&&msg.value===cases22[reason][1])msg.value="";if(choice&&topic.value!==choice[0]&&msg.value===suggestion)msg.value=''};

  const intro=document.querySelector('.reach h1'),lead=document.querySelector('.intro p');
  const normal=[intro.innerHTML,lead.textContent,button.textContent];
  const routes={
    verkopen:['Overweegt u uw bedrijf te verkopen?','Ook als u pas over enkele jaren wilt verkopen, kunnen we samen bekijken wat u nu al kunt voorbereiden.','Bespreek mijn verkoopplannen'],
    waarde:['Wat is uw onderneming vandaag waard?','Vertel ons waarvoor u de waardering wilt gebruiken. Uw cijfers hoeft u nog niet te bezorgen.','Bespreek mijn waardering'],
    'eigen-koper':['U heeft al een koper. Hoe gaat u nu verder?','We bespreken waar u begeleiding wilt, van de waardering en de onderhandelingen tot de overdracht.','Bespreek mijn verkooptraject'],
    onderhandeling:['Hoe pakt u de onderhandelingen aan?','We bespreken welke voorwaarden voor u belangrijk zijn en waar u nog ruimte ziet.','Bespreek mijn onderhandelingen'],
    bod:['Twijfelt u over een overnamebod?','U hoeft het bod nog niet door te sturen. We bespreken welke vragen u het best stelt vóór u verdere afspraken maakt.','Bespreek mijn overnamebod'],
    kopen:['Wilt u een bedrijf overnemen?','Of u nog zoekt of al een onderneming op het oog heeft, we bespreken samen uw volgende stap.','Bespreek mijn aankoopplannen'],
    financiering:['Hoe financiert u uw overname?','We verkennen uw vragen over eigen inbreng, bankfinanciering en de mogelijke rol van PMV.','Bespreek mijn financieringsmix'],
    aandeelhouders:['Wilt u een uitkoop of een meningsverschil bespreken?','Vertel in alle discretie wat u wilt bereiken. De namen van uw vennoten mag u voorlopig voor uzelf houden.','Bespreek mijn situatie'],
    continuiteit:['Hoe krijgt u weer zicht op uw financiële mogelijkheden?','We bespreken waar de druk het grootst is en welke vragen eerst aandacht verdienen.','Bespreek mijn situatie'],
    groei:['Wilt u de waarde van uw onderneming verhogen?','We verkennen hoe MASTER VALUE kan helpen om uw onderneming sterker en beter overdraagbaar te maken.','Bespreek mijn groeiplannen'],
    advies:['Zoekt u een tweede mening?','Vertel waarover u twijfelt. We bespreken welke onafhankelijke beoordeling u verder kan helpen.','Vraag een gesprek aan'],
    samenwerking:['Samen een ondernemer begeleiden?','Bespreek hoe we uw expertise kunnen aanvullen. Namen van cliënten zijn niet nodig.','Bespreek een samenwerking']
  };
  const more=get('more30'),first=get('first30'),methods=get('method30');
  more.open=!!(topic.value||msg.value);
  function context(){
    const row=Object.hasOwn(routes,topic.value)?routes[topic.value]:normal;
    intro.innerHTML=row[0];lead.textContent=row[1];button.textContent=row[2];
    more.querySelector('summary').textContent=topic.value?'Onderwerp en toelichting (optioneel)':'Mijn vraag kort toelichten (optioneel)';
  }
  context();topic.addEventListener('change',context);
  pref.parentElement.hidden=true;methods.hidden=false;
  const mode=()=>Number(methods.querySelector(':checked').value);
  function display(el,visible){
    el.disabled=el.parentElement.hidden=!visible;
  }
  function sync(){
    const call=mode()===1,mail=mode()===2;
    display(first,call||mail);
    const plan=!first.disabled&&first.checked;
    pref.selectedIndex=plan?3:mode();
    display(phone,!mail);display(email,!call||plan);
    phone.required=call;email.required=mail||plan;
    for(const el of [email,phone])el.labels[0].textContent=(el===email?'E-mailadres':'Telefoonnummer')+(el.required?' *':'');
    phone.closest('.pair').classList.toggle('single',phone.disabled||email.disabled);
    get('moment').hidden=get('tijd').disabled=!(call||plan);
    const number=phone.disabled?'':phone.value.trim();
    display(get('vm30'),call||plan||!!number);
    display(get('private30'),call||!!number);
    display(get('neutral30'),mail||plan||(!email.disabled&&!!email.value));
    phone.setCustomValidity(number&&(!/^\+?[0-9 ().\/-]+$/.test(number)||number.replace(/\D/g,'').length<6)?'Vul een geldig telefoonnummer in.':'');
    email.setCustomValidity(!email.value&&!number&&!call?'Vul uw e-mailadres of telefoonnummer in.':'');
  }
  get('callback').onclick=()=>{methods.querySelector('[value="1"]').checked=true;sync();signal('callback');get('name').focus({preventScroll:true})};
  form.addEventListener('input',sync);
  form.addEventListener('change',sync);
  form.addEventListener('reset',()=>setTimeout(sync,0));
  sync();
  function thanks(local){
    const panel=get('thanks30'),link=panel.querySelector('a');
    const links={kopen:['inzichten.html#slimme-startup','Download Slimme Startup door Overname'],verkopen:['inzichten/5-obstakels-die-een-verkoop-vertragen-of-blokkeren.html','Vijf obstakels bij een verkoop'],waarde:['bedrijfswaarde-verhogen.html','Hoe verhoogt u uw bedrijfswaarde?'],groei:['inzichten.html#the-sellable-company','Ontdek The Sellable Company'],bod:['overnamebod-ontvangen.html','Ontdek de MASTER Deal Check'],financiering:['overnamefinanciering.html','Verken DEALPIE en PMV'],'eigen-koper':['verkopen.html','Verkoop met een eigen koper'],aandeelhouders:['aandeelhouders.html','Lees meer over uitkoop'],continuiteit:['continuiteit.html','Ontdek de MASTER Financieringsscan']};
    if(Object.hasOwn(links,topic.value)){const [url,title]=links[topic.value];link.href=url;link.textContent=title+' →'}
    if(local){
      panel.querySelector('span').textContent='Lokale test · niets verstuurd';
      panel.querySelector('h2').textContent='Uw formulier is correct ingevuld.';
      panel.querySelector('p').textContent='Dit is een voorbeeld. Er is geen aanvraag verstuurd en u wordt niet gecontacteerd.';
      const back=document.createElement('button');back.type='button';back.className='btn btn-primary';back.textContent='Terug naar het formulier';back.onclick=()=>{panel.hidden=true;back.remove();form.hidden=false;get('name').focus()};panel.append(document.createElement('br'),back);
    }
    form.hidden=true;panel.hidden=false;panel.focus();
  }
  let source='onbekend';
  if(document.referrer){
    const u=new URL(document.referrer);
    if(u.origin===location.origin)source=u.pathname;
  }
  function signal(name){document.dispatchEvent(new CustomEvent('masterma:contact-'+name,{detail:source}))}
  form.addEventListener('input',()=>signal('start'),{once:true});
  if(!['https://masterma.be','https://www.masterma.be'].includes(location.origin)){
    form.addEventListener('submit',e=>{
      e.preventDefault();
      thanks(true);
    });
    return;
  }
  let busy = false;
  let completed = false;
  form.addEventListener('submit', async function (event) {
    if (busy || completed) { event.preventDefault(); return; }
    if (event.submitter === fallback) return;
    event.preventDefault();
    if (!form.reportValidity()) return;
    busy = true;
    button.disabled = true;
    button.textContent = 'Bezig met versturen…';
    fallback.hidden = true;
    status.textContent = 'Uw bericht wordt verstuurd.';
    form.setAttribute('aria-busy', 'true');
    const controller = new AbortController();
    const timeout = setTimeout(function () { controller.abort(); }, 20000);
    try {
      const payload=new FormData(form);payload.delete("kanaal");
      const response = await fetch('/api/contact', {
        method: 'POST', body: JSON.stringify({...Object.fromEntries(payload),...window.mmaSource?.(source)}),
        headers: { 'Content-Type':'application/json', Accept: 'application/json' }, signal: controller.signal
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) {
        status.textContent = 'De verzending is niet bevestigd. Controleer uw gegevens en probeer via Formspree opnieuw, of neem telefonisch contact met ons op.';
        signal('error'); fallback.hidden = false;
        return;
      }
      completed = true;
      signal('success');thanks(false);
      form.reset();
      status.textContent = 'Bedankt voor uw aanvraag. Ruben neemt binnen twee werkdagen persoonlijk contact met u op. Indien gewenst spreken we samen een moment af.';
      button.textContent = 'Aanvraag ontvangen';

    } catch (_) {
      status.textContent = 'We konden de ontvangst niet bevestigen. Uw bericht kan toch verzonden zijn. Uw ingevulde gegevens blijven staan. Neem bij twijfel telefonisch contact op, of probeer via Formspree opnieuw.';
      signal('error'); fallback.hidden = false;
    } finally {
      clearTimeout(timeout);
      busy = false;
      form.removeAttribute('aria-busy');
      if (!completed) {
        button.disabled = false;
        context();
      }
      if (!completed) status.focus();
    }
  });
})();
