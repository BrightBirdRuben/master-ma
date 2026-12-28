document.querySelectorAll('.deck27').forEach(deck=>{
  const picker=deck.querySelector('.pick27');
  const buttons=[...picker.querySelectorAll('button')];
  function show(button){
    buttons.forEach(item=>{
      item.setAttribute('aria-pressed',String(item===button));
      document.getElementById(item.getAttribute('aria-controls')).hidden=item!==button;
    });
  }
  buttons.forEach((button,index)=>{
    button.addEventListener('click',()=>show(button));
    button.addEventListener('keydown',event=>{
      const next={ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:buttons.length-1}[event.key];
      if(typeof next!=='number')return;
      event.preventDefault();
      const target=buttons[(next+buttons.length)%buttons.length];
      target.focus();
      show(target);
    });
  });
  show(buttons[0]);
  picker.hidden=false;
});
