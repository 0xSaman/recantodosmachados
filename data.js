/* Recanto dos Machados · camada de dados
   Tudo fica no banco (Supabase, ver config.js). Sem conexão com o banco o site
   não aceita reservas e orienta o hóspede a chamar no WhatsApp. */
window.RDM=(()=>{
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const add=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return iso(d)};
const today=()=>iso(new Date());
const nights=(a,b)=>Math.round((parse(b)-parse(a))/864e5);
const br=s=>s?s.split('-').reverse().join('/'):'';
const brl=v=>'R$ '+Math.round(v).toLocaleString('pt-BR');
const WD=['dom','seg','ter','qua','qui','sex','sáb'],MO=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const nice=s=>{const d=parse(s);return WD[d.getDay()]+', '+d.getDate()+' '+MO[d.getMonth()]};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=p=>p+'-'+Math.random().toString(36).slice(2,6).toUpperCase()+Date.now().toString(36).slice(-3).toUpperCase();

const SOURCES={site:{n:'Site',c:'#ff6a2b'},booking:{n:'Booking.com',c:'#003b95'},direto:{n:'WhatsApp / direto',c:'#12a150'},bloqueio:{n:'Bloqueio',c:'#8a8f98'}};
const STATUS={pendente:{n:'Pendente',c:'#e8a200'},confirmada:{n:'Confirmada',c:'#12a150'},hospedado:{n:'Hospedado',c:'#0a7c8a'},concluida:{n:'Concluída',c:'#6b7280'},cancelada:{n:'Cancelada',c:'#d1173d'},recusada:{n:'Recusada',c:'#d1173d'}};
const EVSTATUS={novo:{n:'Novo pedido',c:'#e8a200'},orcamento:{n:'Orçamento enviado',c:'#7c3aed'},confirmado:{n:'Confirmado',c:'#12a150'},realizado:{n:'Realizado',c:'#6b7280'},perdido:{n:'Perdido',c:'#d1173d'}};
const ACTIVE=['pendente','confirmada','hospedado'];

let mem=null;
const OFF='Sem conexão com o banco de dados';
/* ---------- modo banco de dados (Supabase) ---------- */
const CFG=window.RDM_CONFIG||null,remote=!!(CFG&&CFG.url&&CFG.anon&&window.supabase);
const sb=remote?window.supabase.createClient(CFG.url,CFG.anon):null;
const MAP={bookings:{kidAges:'kid_ages',created:'created_at'},events:{created:'created_at'},channels:{last:'last_sync'},rooms:{},blocks:{}};
const COLS={rooms:['id','name','short','beds','size','cap','base','price','single','extra','units','photo','feats','sample','sort'],
 bookings:['id','room','unit','ci','co','adults','children','kidAges','source','status','guest','phone','email','notes','arrival','total','ext','ics','created'],
 blocks:['id','room','unit','ci','co','reason'],events:['id','type','date','guests','name','phone','email','space','notes','value','status','created'],channels:['id','name','urls','last']};
const toRow=(t,o)=>{const r={};for(const k of COLS[t]){let v=o[k];if(v===undefined)continue;if(t==='events'&&k==='date'&&!v)v=null;r[MAP[t][k]||k]=v}return r};
const fromRow=(t,r)=>{const o={};for(const k of COLS[t]){const c=MAP[t][k]||k;if(c in r)o[k]=r[c]}if(t==='bookings'){o.kidAges=o.kidAges||[];o.total=+o.total||0}if(t==='rooms')['cap','base','price','single','extra'].forEach(k=>o[k]=+o[k]);if(t==='events')o.value=+o.value||0;return o};
let snap={},snapSettings='',snapCmb='',mode=null;
const SET=r=>({checkin:r.checkin,checkout:r.checkout,cancelDays:r.cancel_days,notifyOn:r.notify_on||{}});
async function ready(m){mode=m;if(!remote)throw new Error(OFF)
 const ord=(q)=>q;const from=today(),to=add(from,420);
 const [{data:rooms,error:e1},{data:st}]=await Promise.all([sb.from('rooms').select('*').order('sort'),sb.from('settings').select('*').eq('id',1).maybeSingle()]);
 if(e1)throw e1;
 mem={v:1,rooms:(rooms||[]).map(r=>fromRow('rooms',r)),bookings:[],blocks:[],events:[],channels:[],notifs:[],settings:{...SET(st||{}),pin:'',cmb:{phone:'',key:''}}};
 if(m==='admin'){
  const [b,k,e,c,n,w]=await Promise.all([sb.from('bookings').select('*').order('ci'),sb.from('blocks').select('*'),sb.from('events').select('*'),sb.from('channels').select('*'),sb.from('notifs').select('*').order('at',{ascending:false}).limit(60),sb.rpc('get_whatsapp')]);
  for(const x of [b,k,e,c,n])if(x.error)throw x.error;
  mem.bookings=b.data.map(r=>fromRow('bookings',r));mem.blocks=k.data.map(r=>fromRow('blocks',r));mem.events=e.data.map(r=>fromRow('events',r));mem.channels=c.data.map(r=>fromRow('channels',r));mem.notifs=n.data;
  mem.settings.cmb={phone:w.data?.phone||'',key:'',hasKey:!!w.data?.has_key};
  snap={};for(const t of ['rooms','bookings','blocks','events','channels'])snap[t]=new Map(mem[t].map(o=>[o.id,JSON.stringify(toRow(t,o))]));
  snapSettings=JSON.stringify(SET2(mem.settings));snapCmb=JSON.stringify(mem.settings.cmb);
 }else{
  const {data:av}=await sb.rpc('public_availability',{p_from:from,p_to:to});
  mem.bookings=(av||[]).map((r,i)=>({id:'occ'+i,room:r.room,unit:r.unit,ci:r.ci,co:r.co,status:'confirmada',source:'site'}));
 }
 return mem}
const SET2=s=>({checkin:s.checkin,checkout:s.checkout,cancel_days:s.cancelDays,notify_on:s.notifyOn});
let saving=Promise.resolve();
function sync(){if(!remote||mode!=='admin'||!mem)return Promise.resolve();
 saving=saving.then(async()=>{const errs=[];
  for(const t of ['rooms','channels','bookings','blocks','events']){const cur=new Map(mem[t].map(o=>[o.id,JSON.stringify(toRow(t,o))])),old=snap[t]||new Map();
   const up=[...cur].filter(([id,j])=>old.get(id)!==j).map(([,j])=>JSON.parse(j)),del=[...old.keys()].filter(id=>!cur.has(id));
   if(up.length){const {error}=await sb.from(t).upsert(up);if(error)errs.push(t+': '+error.message)}
   if(del.length){const {error}=await sb.from(t).delete().in('id',del);if(error)errs.push(t+': '+error.message)}
   if(!errs.length)snap[t]=cur}
  const s2=JSON.stringify(SET2(mem.settings));if(s2!==snapSettings){const {error}=await sb.from('settings').update(JSON.parse(s2)).eq('id',1);if(error)errs.push(error.message);else snapSettings=s2}
  const c2=JSON.stringify(mem.settings.cmb);if(c2!==snapCmb){const {error}=await sb.rpc('set_whatsapp',{p_phone:mem.settings.cmb.phone,p_key:mem.settings.cmb.key||''});if(error)errs.push(error.message);else{if(mem.settings.cmb.key)mem.settings.cmb.hasKey=true;mem.settings.cmb.key='';snapCmb=JSON.stringify(mem.settings.cmb)}}
  if(errs.length&&RDM.onError)RDM.onError(errs.join(' · '))});
 return saving}
const EMPTY=()=>({v:1,rooms:[],bookings:[],blocks:[],events:[],channels:[],notifs:[],settings:{cmb:{},notifyOn:{},cancelDays:2,checkin:'',checkout:''}});
function load(){return mem||EMPTY()}
function save(){return sync()}
function reload(){return load()}
async function createBooking(b){if(!remote)throw new Error(OFF);
 const {data,error}=await sb.rpc('create_booking',{p_room:b.room,p_ci:b.ci,p_co:b.co,p_adults:b.adults,p_kid_ages:b.kidAges||[],p_guest:b.guest,p_phone:b.phone,p_email:b.email,p_arrival:b.arrival,p_notes:b.notes});
 if(error)throw new Error(error.message);return data}
async function createEvent(e){if(!remote)throw new Error(OFF);
 const {data,error}=await sb.rpc('create_event_request',{p_type:e.type,p_date:e.date||null,p_guests:e.guests||0,p_name:e.name,p_phone:e.phone,p_email:e.email,p_space:e.space,p_notes:e.notes});
 if(error)throw new Error(error.message);return data}

/* preço: diária base cobre até 2 pessoas; crianças a partir de 6 anos contam como adulto */
function quote(room,ci,co,adults,childrenPaying){const n=nights(ci,co),ppl=adults+childrenPaying;
 let nightly=ppl<=1?room.single:room.price;if(ppl>room.base)nightly+=(ppl-room.base)*room.extra;
 return {n,nightly,total:nightly*n}}

const overlap=(a1,a2,b1,b2)=>a1<b2&&b1<a2;
function unitFree(d,room,unit,ci,co,ignore){
 return !d.bookings.some(b=>b.id!==ignore&&b.room===room&&b.unit===unit&&ACTIVE.includes(b.status)&&overlap(ci,co,b.ci,b.co))
  &&!d.blocks.some(b=>b.room===room&&b.unit===unit&&overlap(ci,co,b.ci,b.co))}
function freeUnits(d,room,ci,co,ignore){const r=d.rooms.find(x=>x.id===room);return r?r.units.filter(u=>unitFree(d,room,u,ci,co,ignore)):[]}
/* noites em que nenhum quarto está livre (para o calendário do cliente) */
function fullNights(d,from,days){const out=new Set();for(let i=0;i<days;i++){const s=add(from,i),e=add(s,1);if(!d.rooms.some(r=>freeUnits(d,r.id,s,e).length))out.add(s)}return out}

/* WhatsApp do administrador via CallMeBot: os avisos saem do servidor (a chave fica no banco) */
function notify(d,kind,msg){const entry={at:new Date().toISOString(),msg,status:'registrado'};
 if(remote&&kind==='test'){entry.status='enviando';sb.rpc('notify_test').then(({data,error})=>{entry.status=error?'falhou':data})}
 return entry}

/* iCal: leitura (Booking, Airbnb...) e exportação */
function parseICS(text){const ev=[];const un=text.replace(/\r?\n[ \t]/g,'');let cur=null;
 for(const line of un.split(/\r?\n/)){if(line==='BEGIN:VEVENT')cur={};else if(line==='END:VEVENT'){if(cur&&cur.start&&cur.end)ev.push(cur);cur=null}
  else if(cur){const i=line.indexOf(':');if(i<0)continue;const k=line.slice(0,i).split(';')[0],v=line.slice(i+1);
   const dt=v=>{const m=v.match(/^(\d{4})(\d{2})(\d{2})/);return m?m[1]+'-'+m[2]+'-'+m[3]:null};
   if(k==='DTSTART')cur.start=dt(v);else if(k==='DTEND')cur.end=dt(v);else if(k==='UID')cur.uid=v;else if(k==='SUMMARY')cur.summary=v.replace(/\\,/g,',')}}
 return ev}
function importICS(d,channel,room,unit,text){const evs=parseICS(text),plat=channel;let added=0,updated=0;const seen=new Set();
 for(const e of evs){if(e.end<=e.start)continue;const ext=plat+'-'+(e.uid||e.start+e.end);seen.add(ext);
  const ex=d.bookings.find(b=>b.ext===ext);
  if(ex){if(ex.ci!==e.start||ex.co!==e.end){ex.ci=e.start;ex.co=e.end;updated++}continue}
  d.bookings.push({id:uid(plat.slice(0,2).toUpperCase()),room,unit,ci:e.start,co:e.end,adults:2,children:0,source:plat,status:e.end<today()?'concluida':'confirmada',guest:'Hóspede '+(SOURCES[plat]?.n||plat)+' (iCal)',phone:'',email:'',notes:e.summary||'Importado do calendário',arrival:'',total:0,created:new Date().toISOString(),ext,ics:true});added++}
 let removed=0;for(const b of d.bookings)if(b.source===plat&&b.room===room&&b.unit===unit&&b.ics&&!seen.has(b.ext)&&b.status==='confirmada'&&b.ci>=today()){b.status='cancelada';removed++}
 return {found:evs.length,added,updated,removed}}
function exportICS(d,room){const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Recanto dos Machados//Reservas//PT-BR','CALSCALE:GREGORIAN'];
 const st=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
 d.bookings.filter(b=>b.room===room&&ACTIVE.includes(b.status)&&!['booking','airbnb'].includes(b.source)).forEach(b=>L.push('BEGIN:VEVENT','UID:'+b.id+'@recantodosmachados','DTSTAMP:'+st,'DTSTART;VALUE=DATE:'+b.ci.replace(/-/g,''),'DTEND;VALUE=DATE:'+b.co.replace(/-/g,''),'SUMMARY:Reservado ('+SOURCES[b.source].n+')','END:VEVENT'));
 d.blocks.filter(b=>b.room===room).forEach(b=>L.push('BEGIN:VEVENT','UID:'+b.id+'@recantodosmachados','DTSTAMP:'+st,'DTSTART;VALUE=DATE:'+b.ci.replace(/-/g,''),'DTEND;VALUE=DATE:'+b.co.replace(/-/g,''),'SUMMARY:Bloqueado','END:VEVENT'));
 L.push('END:VCALENDAR');return L.join('\r\n')}

return {remote,sb,cfg:CFG,ready,createBooking,createEvent,load,save,reload,quote,unitFree,freeUnits,fullNights,notify,parseICS,importICS,exportICS,iso,parse,add,today,nights,br,brl,nice,esc,uid,SOURCES,STATUS,EVSTATUS,ACTIVE,WD,MO,WA:'5548996958608'};
})();
