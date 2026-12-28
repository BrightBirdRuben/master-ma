(()=>{
const items=[...document.querySelectorAll('.questions details')];
function report(type,id){document.dispatchEvent(new CustomEvent('masterma:decision',{detail:{type,id}}))}
function reveal(){
 const item=items.find(d=>'#'+d.id===location.hash);
 if(item){item.open=true;item.scrollIntoView()}
}
items.forEach(item=>item.addEventListener('toggle',()=>{
 if(item.open){items.forEach(other=>{if(other!==item)other.open=false});if(item.getBoundingClientRect().top<95)item.scrollIntoView();report('select',item.id)}
}));
document.querySelectorAll('.bc a[data-event]').forEach(a=>a.addEventListener('click',()=>report(a.dataset.event,a.closest('details')?.id||'algemeen')));
window.addEventListener('hashchange',reveal);
document.querySelectorAll('.bc .paths a').forEach(a=>a.onclick=()=>{if(a.hash===location.hash)reveal()});
reveal();
})();
