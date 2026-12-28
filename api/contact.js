const contacts = 'https://api.brevo.com/v3/contacts';
const allowed = (value, options, fallback) => options.includes(value) ? value : fallback;
async function sync(d) {
  const key = process.env.BREVO_API_KEY;
  if (!key) throw Error('missing_key');
  const headers = {'api-key':key,'Content-Type':'application/json'};
  const signal = AbortSignal.timeout(5500);
  const preference = allowed(d.contactvoorkeur,['Telefonisch','Per e-mail','Eerst per e-mail een belmoment afspreken'],'Geen voorkeur');
  const choices = [preference];
  for (const [field,label] of Object.entries({geen_voicemail:'geen voicemail',alleen_privenummer:'enkel privénummer',neutrale_mail:'neutrale mail',eerst_email:'eerst mailen'}))
    if(d[field]==='ja') choices.push(label);
  const attributes = {
    MMA_INTERESSE:allowed(d.topic,'verkopen waarde onderhandeling eigen-koper bod kopen financiering aandeelhouders continuiteit groei advies samenwerking anders'.split(' '),'Niet opgegeven'),
    MMA_CONTACTVOORKEUR:choices.join(' / '),
    MMA_AANVRAAGDATUM:new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Brussels'}),
    MMA_BRON:allowed(d.bron,['Google','LinkedIn','VLAIO','Overnamemarkt','Bing','Andere verwijzer'],'Onbekend'),
    MMA_PAGINA:allowed(d.pagina,'index verkopen waarde kopen aandeelhouders continuiteit diensten referenties inzichten over-ons werkwijze master-advocaten beslissingscentrum overnamebod-ontvangen overnamefinanciering bedrijfswaarde-verhogen'.split(' ').map(x=>x+'.html'),'contact.html')
  };
  const url=contacts+'/'+encodeURIComponent(d.email);
  const lookup=await fetch(url,{headers,signal});
  const fresh=lookup.status===404;
  if(!fresh && !lookup.ok) throw Error('lookup');
  const body={attributes,listIds:[9]};
  if(fresh){
    body.email=d.email;
    attributes.NAAM=d.name.slice(0,100);
    attributes.MMA_STATUS='Nieuw';
  } else {
    const current=await lookup.json();
    if(!current.attributes?.MMA_STATUS) attributes.MMA_STATUS='Nieuw';
  }
  const result=await fetch(fresh?contacts:url,{method:fresh?'POST':'PUT',headers,signal,body:JSON.stringify(body)});
  if(!result.ok) throw Error('write');
}
module.exports=async function handler(req,res){
  res.setHeader('Cache-Control','no-store');
  const fail=code=>res.status(code).json({ok:false});
  if(req.method!=='POST') return fail(405);
  if(!['https://masterma.be','https://www.masterma.be'].includes(req.headers.origin)) return fail(403);
  if(!req.headers['content-type']?.startsWith('application/json')) return fail(415);
  const d=req.body;
  if(!d || Object.values(d).some(v=>typeof v!=='string'||v.length>10000)) return fail(400);
  if(d._gotcha || !d.name?.trim() || d.privacy_consent!=='on' || !(d.email?.trim()||d.phone?.trim())) return fail(400);
  if(d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return fail(400);
  const form=new URLSearchParams();
  for(const k of 'name email phone topic message contactvoorkeur contactmoment eerst_email geen_voicemail alleen_privenummer neutrale_mail privacy_consent'.split(' '))
    if(d[k]) form.set(k,d[k]);
  try {
    const result=await fetch('https://formspree.io/f/mgaelydl',{method:'POST',headers:{Accept:'application/json',Referer:req.headers.origin+'/contact.html'},body:form,signal:AbortSignal.timeout(10500)});
    if(!result.ok || (await result.json()).ok!==true) return fail(502);
  } catch {return fail(502)}
  if(d.email){
    try {await sync(d)} catch {console.warn('MMA_BREVO_SYNC_FAILED - controleer Formspree')}
  }
  return res.status(200).json({ok:true});
};
