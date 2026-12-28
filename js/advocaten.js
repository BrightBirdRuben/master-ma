(()=>{
 const rail=document.querySelector('.rail'),buttons=[...rail.children];
 function show(current){
  for(const button of buttons){
   button.setAttribute('aria-pressed',String(current===button));
   document.getElementById(button.getAttribute('aria-controls')).hidden=current!==button;
  }
 }
 for(const button of buttons)button.onclick=()=>show(button);
 show(buttons[0]);
 rail.hidden=false;
})();