(()=>{
 const button=document.querySelector('#copy-reply'),text=document.querySelector('#reply'),status=document.querySelector('#copied');
 button.hidden=false;
 button.onclick=async()=>{
   try{await navigator.clipboard.writeText(text.innerText);status.textContent='Voorbeeldtekst gekopieerd.'}
   catch{
     const range=document.createRange();range.selectNodeContents(text);
     const selection=getSelection();selection.removeAllRanges();selection.addRange(range);
     status.textContent='Kopieer de geselecteerde tekst via het menu van uw toestel of met Ctrl+C (Mac: ⌘C).'
   }
 };
})();