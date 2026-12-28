(() => {
  const page=document.querySelector('.shares');
  const buttons=page.querySelectorAll('[data-side]');
  function select(side) {
    for(const button of buttons)button.setAttribute('aria-pressed',String(button.dataset.side===side));
    for(const view of page.querySelectorAll('[data-view]'))view.hidden=view.dataset.view!==side;
    const final=page.querySelector('[data-final]');
    final.textContent=side==='koper'?'Bespreek mijn uitkoopplan':'Bespreek mijn vertrek';
  }
  for(const button of buttons)button.addEventListener('click',()=>select(button.dataset.side));
  page.querySelector('.switch24').hidden=false;
  select(location.hash==='#pakket'?'verkoper':'koper');
  page.querySelector('[data-final]').textContent='Vraag een discreet gesprek aan';
  page.querySelectorAll('details[name]').forEach(item=>item.addEventListener('toggle',()=>{
    if(!item.open)return;
    const group=page.querySelectorAll('details[name="'+item.getAttribute('name')+'"]');
    group.forEach(other=>{if(other!==item)other.open=false});
    if(item.getAttribute('name')==='keuze'){
      if(item===group[0])select('koper');
      if(item===group[1])select('verkoper');
    }
    if(item.getBoundingClientRect().top<95)item.scrollIntoView({block:'start'});
  }));
})();
