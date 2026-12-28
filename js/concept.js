const menus=document.querySelectorAll('.nav-menu details'),toggle=document.querySelector('.nav-toggle');
document.addEventListener('click',e=>{
menus.forEach(m=>{if(!m.contains(e.target)||e.target.closest('a'))m.open=false});
if(e.target.closest('.nav-menu a'))toggle.setAttribute('aria-expanded','false');
if(!e.target.closest('.site-nav')&&toggle.getAttribute('aria-expanded')==='true')toggle.click();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){menus.forEach(m=>m.open=false);if(toggle.getAttribute('aria-expanded')==='true')toggle.click();toggle.focus()}});
const links=[...document.querySelectorAll('.chooser>div:first-child a')];
function showChoice(){
if(!links.length)return;
let active=links.find(a=>a.hash===location.hash);
if(!active&&links.some(a=>a.hasAttribute('aria-current')))return;
links.forEach(a=>{let chosen=a===(active||links[0]);document.querySelector(a.hash).hidden=!chosen;if(chosen)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
if(active)document.querySelector(innerWidth>760?'#keuze':'.answer').scrollIntoView();
}
window.addEventListener('hashchange',showChoice);
window.addEventListener('load',showChoice);
showChoice();
links.forEach(a=>a.addEventListener('click',e=>{if(location.hash===a.hash){e.preventDefault();showChoice()}}));
