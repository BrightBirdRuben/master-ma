(()=>{
 const group=document.querySelector('.wbuttons'),buttons=[...group.children];
 function show(button){
   for(const b of buttons){
     b.setAttribute('aria-pressed',String(b===button));
     document.getElementById(b.getAttribute('aria-controls')).hidden=b!==button;
   }
 }
 buttons.forEach(b=>b.onclick=()=>show(b));
 show(buttons[0]);
 group.hidden=false;
})();
(()=>{
 const toggle=document.querySelector('.switch31'),vote=document.querySelector('.vote31'),result=document.querySelector('#result31')
 function choose(group,pick){
   for(const b of group.children)b.setAttribute('aria-pressed',String(b===pick))
 }
 const tracks=[...document.querySelectorAll('.track31')]
 for(const b of toggle.children)b.onclick=()=>{
   choose(toggle,b)
   for(const t of tracks)t.hidden=t.id!==b.getAttribute('aria-controls')
 }
 toggle.children[location.hash==='#eigen31'?1:0].click()
 toggle.hidden=false
 const feedback=['U kiest voor de hoogste mogelijke prijs. Hoe haalbaar zijn de doelen voor de earn-out en wie bepaalt straks het commerciële beleid?','U kiest voor meer geld bij de overdracht. Lukt het om uw taken in zes maanden over te dragen?','Welke voorwaarde weegt voor u het zwaarst? Vergelijk eerst wat u ontvangt als de earn-out volledig wegvalt.']
 result.hidden=true
 Array.from(vote.children).forEach((b,i)=>{
   b.setAttribute('aria-pressed','false')
   b.setAttribute('aria-controls','result31')
   b.onclick=()=>{choose(vote,b);result.hidden=false;document.querySelector('#answer31').textContent=feedback[i]}
 })
 vote.hidden=false
})()
