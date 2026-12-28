(()=>{
 const filters=document.querySelector('.filters'), cards=[...document.querySelectorAll('#lijst article')];
 filters.hidden=false;
 filters.addEventListener('click',e=>{
 const button=e.target.closest('button');
 if(!button)return;
 for(const el of filters.children)el.setAttribute('aria-pressed',el===button);
 for(const card of cards)card.hidden=button.dataset.key!=='-1'&&button.dataset.key!==card.dataset.group;
 for(const el of document.querySelectorAll('[data-info]')) el.hidden=el.dataset.info!==button.dataset.key;
 const n=cards.filter(c=>!c.hidden).length;
 document.getElementById('aantal').textContent=n+(n===1?' overdracht':' overdrachten')+' · '+button.textContent;
 });
})();
