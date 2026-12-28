(() => {
  const page=document.querySelector('.fees');
  const select=page.querySelector('#dienst');
  const buttons=page.querySelectorAll('[data-filter]');
  const track=(name,service)=>document.dispatchEvent(new CustomEvent('masterma:pricing',{detail:{name,service}}));
  function display(){
    page.querySelectorAll('[data-card]').forEach(card=>card.hidden=card.dataset.card!==select.value);
  }
  display();
  page.querySelector('[data-wizard]').hidden=false;
  select.addEventListener('change',()=>{
    display();
    track('pricing_service_select',select.value);
  });
  function filter(id){
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===id)));
    page.querySelectorAll('[data-group]').forEach(g=>g.hidden=id!=='0'&&g.dataset.group!==id);
  }
  buttons.forEach(b=>b.addEventListener('click',()=>filter(b.dataset.filter)));
  page.querySelector('.filters26').hidden=false;
  function showTarget(){
    const target=document.getElementById(location.hash.slice(1));
    if(target?.closest('[data-group]')?.hidden){filter('0');target.scrollIntoView()}
  }
  window.addEventListener('hashchange',showTarget);
  page.addEventListener('click',event=>{
    const a=event.target.closest('a');
    if(!a)return;
    const href=a.getAttribute('href');
    if(href.startsWith('#')&&document.getElementById(href.slice(1))?.closest('[data-group]')?.hidden)filter('0');
    const service=a.closest('[data-card]')?.dataset.card||a.closest('.fee')?.id||a.closest('section')?.id||'intro';
    if(['slimmestartup.be','www.slimmestartup.be'].includes(a.hostname))track('slimme_startup_click',service);
    else if(['mandaat','eigen','zoeken','volledig','verkoop','maatwerk'].includes(service))track('pricing_mandate_click',service);
    else if(href.startsWith('contact.html'))track('pricing_quote_click',service);
    else if(a.closest('.fee,[data-card],#begin'))track('pricing_details_view',service);
  });
})();
