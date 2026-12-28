(() => {
  const page = document.querySelector('.buy');
  const track = detail => document.dispatchEvent(new CustomEvent('masterma:purchase',{detail}));
  function select(mode) {
    page.querySelectorAll('[data-flow]').forEach(panel => panel.hidden = panel.dataset.flow !== mode);
    page.querySelectorAll('button[data-mode]').forEach(btn => btn.setAttribute('aria-pressed',String(btn.dataset.mode===mode)));
    const final=page.querySelector('[data-final]');
    const link=page.querySelector('[data-flow]:not([hidden]) a');
    final.href=link.href;
    final.textContent=link.textContent;
  }
  page.querySelector('.switch23').hidden=false;
  select(location.hash==='#check'?'concreet':'zoeken');
  page.querySelectorAll('[data-choice],[data-slice]').forEach(el => el.addEventListener('toggle',()=>{
    if(!el.open)return;
    const topic=el.dataset.choice;
    const mode=topic==='zoeken'||topic==='groeien'||topic==='eerste'?'zoeken':'concreet';
    if(topic)select(mode);
    track(topic?'situatie_'+topic:'dealpie_'+el.dataset.slice);
    if(el.getBoundingClientRect().top<95)el.scrollIntoView({block:'start'});
  }));
  page.addEventListener('click',event=>{
    const a=event.target.closest('a,button');
    if(!a)return;
    if(a.dataset.mode){select(a.dataset.mode);track('traject_'+a.dataset.mode)}
    if(['slimmestartup.be','www.slimmestartup.be'].includes(a.hostname))track('platform');
    if(a.hostname==='www.pmv.eu')track('pmv_voorwaarden');
    if(a.search?.includes('aankoop='))track('contact_'+new URL(a.href).searchParams.get('aankoop'));
  });
})();
