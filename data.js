/* Recanto dos Machados · camada de dados da DEMONSTRAÇÃO
   Tudo fica no navegador (localStorage). Na versão de produção esta camada
   é trocada por um banco (ex.: Supabase) sem mudar as telas. */
window.RDM=(()=>{
const KEY='rdm.demo.v1';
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

const SOURCES={site:{n:'Site',c:'#ff6a2b'},booking:{n:'Booking.com',c:'#003b95'},airbnb:{n:'Airbnb',c:'#ff385c'},direto:{n:'WhatsApp / direto',c:'#12a150'},bloqueio:{n:'Bloqueio',c:'#8a8f98'}};
const STATUS={pendente:{n:'Pendente',c:'#e8a200'},confirmada:{n:'Confirmada',c:'#12a150'},hospedado:{n:'Hospedado',c:'#0a7c8a'},concluida:{n:'Concluída',c:'#6b7280'},cancelada:{n:'Cancelada',c:'#d1173d'},recusada:{n:'Recusada',c:'#d1173d'}};
const EVSTATUS={novo:{n:'Novo pedido',c:'#e8a200'},orcamento:{n:'Orçamento enviado',c:'#7c3aed'},confirmado:{n:'Confirmado',c:'#12a150'},realizado:{n:'Realizado',c:'#6b7280'},perdido:{n:'Perdido',c:'#d1173d'}};
const ACTIVE=['pendente','confirmada','hospedado'];

function seed(){
 const t=today(),R=[
  {id:'deluxe',name:'Suíte Deluxe com Vista do Mar',short:'Deluxe Vista Mar',beds:'1 cama de casal + 1 de solteiro',size:'20 m²',cap:3,base:2,price:315,single:236,extra:90,units:['Deluxe 1'],photo:'img/suite.jpg',feats:['Varanda com rede','Vista do mar','Ar-condicionado','Frigobar','TV','Banheiro privativo'],sample:false},
  {id:'familia',name:'Suíte Família',short:'Suíte Família',beds:'2 camas de casal + 1 de solteiro',size:'',cap:5,base:2,price:480,single:480,extra:90,units:['Família 1'],photo:'img/quarto.jpg',feats:['Até 5 pessoas','Varanda','Ar-condicionado','Frigobar','TV','Banheiro privativo'],sample:true},
  {id:'estudio',name:'Apartamento Estúdio com Vista do Mar',short:'Estúdio Vista Mar',beds:'2 camas de casal + 1 de solteiro',size:'',cap:5,base:2,price:520,single:520,extra:90,units:['Estúdio 1'],photo:'img/corredor.jpg',feats:['Até 5 pessoas','Vista do mar','Geladeira','Ar-condicionado','TV','Banheiro privativo'],sample:true}];
 const B=[],mk=(room,unit,ci,n,source,status,guest,ad,ch,extra={})=>{const co=add(t,ci+n),c=add(t,ci);const r=R.find(x=>x.id===room);
  B.push({id:uid(source==='site'?'RM':source.slice(0,2).toUpperCase()),room,unit,ci:c,co,adults:ad,children:ch,source,status,guest,phone:extra.phone||'',email:extra.email||'',notes:extra.notes||'',arrival:extra.arrival||'',total:source==='booking'||source==='airbnb'?0:quote(r,c,co,ad,ch).total,created:new Date(Date.now()-864e5*(extra.ago||3)).toISOString(),ext:extra.ext||null,sample:true})};
 mk('deluxe','Deluxe 1',-2,3,'booking','hospedado','Hóspede Booking (iCal)',2,0,{ext:'booking-deluxe-001',notes:'Importado do calendário do Booking'});
 mk('familia','Família 1',0,2,'direto','confirmada','Carla Mendes',3,1,{phone:'(48) 99812-3344',arrival:'15h',ago:9});
 mk('estudio','Estúdio 1',1,4,'airbnb','confirmada','Hóspede Airbnb (iCal)',4,0,{ext:'airbnb-estudio-001'});
 mk('deluxe','Deluxe 1',3,2,'site','pendente','Marina Lopes',2,0,{phone:'(47) 99123-8899',email:'marina.l@exemplo.com',arrival:'17h',notes:'Aniversário de casamento',ago:0.2});
 mk('familia','Família 1',5,3,'site','pendente','Rafael Costa',2,2,{phone:'(41) 98877-1020',email:'rafa.costa@exemplo.com',arrival:'14h',ago:0.6});
 mk('deluxe','Deluxe 1',7,4,'booking','confirmada','Hóspede Booking (iCal)',2,0,{ext:'booking-deluxe-002'});
 mk('estudio','Estúdio 1',8,3,'site','confirmada','Juliana Prado',4,1,{phone:'(48) 99654-2211',email:'ju.prado@exemplo.com',ago:5});
 mk('familia','Família 1',12,5,'booking','confirmada','Hóspede Booking (iCal)',4,0,{ext:'booking-familia-001'});
 mk('deluxe','Deluxe 1',13,2,'direto','confirmada','Pedro e Lia',2,0,{phone:'(51) 99700-4455',ago:12});
 mk('estudio','Estúdio 1',15,6,'airbnb','confirmada','Hóspede Airbnb (iCal)',3,0,{ext:'airbnb-estudio-002'});
 mk('deluxe','Deluxe 1',-6,3,'site','concluida','Bruno Alves',2,0,{phone:'(11) 98111-2233',ago:20});
 mk('familia','Família 1',-5,3,'booking','concluida','Hóspede Booking (iCal)',3,0,{ext:'booking-familia-000'});
 const blocks=[{id:uid('BL'),room:'estudio',unit:'Estúdio 1',ci:add(t,24),co:add(t,27),reason:'Manutenção do ar-condicionado'}];
 const E=[
  {id:uid('EV'),type:'Casamento',date:add(t,46),guests:90,name:'Fernanda & Lucas',phone:'(48) 99911-7788',email:'fe.lucas@exemplo.com',space:'Jardim à beira-mar + Bistrô',notes:'Cerimônia na areia ao pôr do sol, buffet e hospedagem para os noivos',value:0,status:'novo',created:new Date(Date.now()-864e5*0.3).toISOString(),sample:true},
  {id:uid('EV'),type:'Reunião corporativa',date:add(t,20),guests:25,name:'Cooperativa Litoral',phone:'(48) 3333-4455',email:'eventos@exemplo.com',space:'Bistrô',notes:'Dia inteiro com coffee break e almoço',value:6800,status:'orcamento',created:new Date(Date.now()-864e5*4).toISOString(),sample:true},
  {id:uid('EV'),type:'Aniversário',date:add(t,9),guests:40,name:'Dona Lurdes, 70 anos',phone:'(48) 99600-1122',email:'',space:'Bistrô + varanda',notes:'Almoço com música ao vivo',value:5200,status:'confirmado',created:new Date(Date.now()-864e5*15).toISOString(),sample:true}];
 const channels=[
  {id:'booking',name:'Booking.com',url:'',last:new Date(Date.now()-36e5*0.4).toISOString(),count:5,status:'ok',demo:true},
  {id:'airbnb',name:'Airbnb',url:'',last:new Date(Date.now()-36e5*1.2).toISOString(),count:2,status:'ok',demo:true}];
 return {v:1,rooms:R,bookings:B,blocks,events:E,channels,
  settings:{pin:'1234',cmb:{phone:'',key:''},notifyOn:{site:true,event:true,sync:true,cancel:true},cancelDays:2,checkin:'14h às 22h',checkout:'6h às 12h'},
  notifs:[{at:new Date(Date.now()-36e5*5).toISOString(),msg:'Nova reserva pelo site: Rafael Costa, Suíte Família',status:'demo'},{at:new Date(Date.now()-36e5*7).toISOString(),msg:'Novo pedido de evento: Casamento, 90 convidados',status:'demo'}]};
}

let mem=null;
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
async function ready(m){mode=m;if(!remote){load();return mem}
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
function load(){if(mem)return mem;if(remote)return {v:1,rooms:[],bookings:[],blocks:[],events:[],channels:[],notifs:[],settings:{cmb:{},notifyOn:{},cancelDays:2,checkin:'',checkout:''}};try{const s=localStorage.getItem(KEY);if(s){mem=JSON.parse(s);return mem}}catch(e){}mem=seed();save();return mem}
function save(){if(remote)return sync();try{localStorage.setItem(KEY,JSON.stringify(mem))}catch(e){}}
function reset(){if(remote)return mem;mem=seed();save();return mem}
function reload(){if(remote)return mem;mem=null;return load()}
async function createBooking(b){if(!remote){mem.bookings.push(b);save();return {id:b.id,total:b.total}}
 const {data,error}=await sb.rpc('create_booking',{p_room:b.room,p_ci:b.ci,p_co:b.co,p_adults:b.adults,p_kid_ages:b.kidAges||[],p_guest:b.guest,p_phone:b.phone,p_email:b.email,p_arrival:b.arrival,p_notes:b.notes});
 if(error)throw new Error(error.message);return data}
async function createEvent(e){if(!remote){mem.events.push(e);save();return {id:e.id}}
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

/* WhatsApp do administrador via CallMeBot */
function notify(d,kind,msg){
 if(remote){const entry={at:new Date().toISOString(),msg,status:'registrado'};if(kind==='test'){entry.status='enviando';sb.rpc('notify_test').then(({data,error})=>{entry.status=error?'falhou':data})}return entry}
 const on=d.settings.notifyOn?.[kind]!==false;const entry={at:new Date().toISOString(),msg,status:'registrado'};
 const {phone,key}=d.settings.cmb||{};
 if(on&&phone&&key){const url='https://api.callmebot.com/whatsapp.php?phone='+encodeURIComponent(phone.replace(/\D/g,''))+'&text='+encodeURIComponent(msg)+'&apikey='+encodeURIComponent(key);
  try{const im=new Image();im.src=url;entry.status='enviado'}catch(e){entry.status='falhou'}}
 else if(!on)entry.status='desligado';else entry.status='sem WhatsApp configurado';
 d.notifs.unshift(entry);d.notifs=d.notifs.slice(0,60);return entry}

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

return {KEY,remote,sb,cfg:CFG,ready,createBooking,createEvent,load,save,reset,reload,seed,quote,unitFree,freeUnits,fullNights,notify,parseICS,importICS,exportICS,iso,parse,add,today,nights,br,brl,nice,esc,uid,SOURCES,STATUS,EVSTATUS,ACTIVE,WD,MO,WA:'5548996958608'};
})();
