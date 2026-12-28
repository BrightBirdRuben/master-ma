(()=>{
const find=s=>document.querySelector(s),bar=find('#zoek29'),box=find('.kbfilters'),grid=find('#kbitems'),term=find('#term29'),order=find('#order29'),cards=[...grid.children],buttons=[...box.children]
let tag=-1
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
const texts=cards.map(a=>norm(a.textContent+' '+a.dataset.search))
function update(){
 const words=norm(term.value.trim()).split(/\s+/)
 const sorted=cards.slice()
 if(order.value==='az')sorted.sort((a,b)=>a.querySelector('h3').textContent.localeCompare(b.querySelector('h3').textContent,'nl'))
 if(order.value==='datum')sorted.sort((a,b)=>(b.dataset.date||'').localeCompare(a.dataset.date||''))
 let n=0
 for(const a of sorted){
 a.hidden=(tag>=0&&!a.dataset.tags.includes(tag))||!words.every(w=>texts[cards.indexOf(a)].includes(w))
 if(!a.hidden)n++
 grid.append(a)
 }
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===tag+1))
 find('#kbcount').textContent=n+(n===1?' artikel':' artikels')+(order.value==='datum'?' · Artikels zonder publicatiedatum staan achteraan in redactionele volgorde.':'')
 const tip=find('#tip29'),link=tip.querySelector('a'),q=norm(term.value)
 const route=/ebitda|multiple|waarder/.test(q)?['waarde','Hoe wordt uw bedrijf gewaardeerd?']:/uitkoop|uitkopen|vennoot/.test(q)?['aandeelhouders','Wat als u uw vennoot wilt uitkopen?']:/financier|pmv/.test(q)?['overnamefinanciering','Hoe financiert u een overname?']:null
 tip.hidden=!route
 if(route){link.href=route[0]+'.html';link.textContent='Op de dienstenpagina · '+route[1]+' →'}
 find('#empty29').hidden=n!==0
}
buttons.forEach((b,i)=>b.onclick=()=>{tag=i-1;update()})
term.oninput=order.onchange=update
bar.querySelector('button').onclick=()=>{term.value='';order.value='redactie';tag=-1;update();term.focus()}
bar.hidden=box.hidden=false
update()
})()
