/* Assistente virtual da Pousada Recanto dos Machados
   Respostas prontas, sem servidor. Para editar respostas, mude a lista KB abaixo.
   Fonte das informações: página da pousada no Booking.com e Instagram (nov/2026). */
(()=>{
const WA='5548996958608';
const BOOKING='https://www.booking.com/hotel/br/recanto-dos-machados.html';
const MAPS='https://www.google.com/maps/search/?api=1&query=Rua+Bento+Francisco+1416+88160-000';

/* k: palavras-chave (sem acento, minúsculas). a: resposta (HTML simples). n: sugestões seguintes. */
const KB=[
 {id:'checkin',t:'Check-in e check-out',k:['check in','checkin','check-in','entrada','chegada','chegar','horario','hora','check out','checkout','saida','sair','late','cedo'],
  a:'<b>Check-in:</b> das 14h às 22h.<br><b>Check-out:</b> das 6h às 12h.<br>Se precisar de um horário diferente, combine com a equipe.',n:['cafe','estacionamento','reservar']},
 {id:'cafe',t:'Café da manhã',k:['cafe','manha','breakfast','refeicao','comida','incluso','incluido'],
  a:'Sim! O <b>café da manhã está incluso</b> na diária. É continental, com frutas, suco, bolo, pães, frios e queijos, servido no Bistrô de frente para o mar.',n:['bistro','checkin','reservar']},
 {id:'bistro',t:'Restaurante e bar',k:['restaurante','bistro','almoco','jantar','janta','bar','bebida','drink','petisco','vegetariano','vegano','servico de quarto','room service'],
  a:'Temos o <b>Bistrô do Recanto</b>, restaurante familiar com opções vegetarianas, além de bar e serviço de quarto. Ao lado da pousada também ficam os restaurantes Sombrero e Beira-Mar.',n:['cafe','eventos','local']},
 {id:'quartos',t:'Quartos e suítes',k:['quarto','suite','acomodacao','cama','casal','solteiro','varanda','sacada','rede','vista','ar condicionado','ar-condicionado','tv','frigobar','banheiro','m2','tamanho','capacidade','quantas pessoas'],
  a:'A <b>Suíte Deluxe com vista para o mar</b> tem 20 m², varanda com rede, 1 cama de casal + 1 de solteiro, ar-condicionado, banheiro privativo, TV, frigobar e Wi-Fi. Também temos quartos para família.<br>Para saber qual está livre nas suas datas, a equipe confirma.',n:['precos','criancas','reservar']},
 {id:'precos',t:'Preços e disponibilidade',k:['preco','valor','quanto','custa','diaria','tarifa','orcamento','disponivel','disponibilidade','vaga','vagas','promocao','desconto','pacote','feriado','reveillon','carnaval','natal'],
  a:'Os valores mudam conforme a data, o número de pessoas e a suíte. Na reserva online você escolhe as datas e já vê o valor na hora, sem precisar esperar resposta.',handoff:true,n:['reservar','booking']},
 {id:'pagamento',t:'Formas de pagamento',k:['pagamento','pagar','pix','cartao','credito','debito','dinheiro','transferencia','sinal','deposito','parcelar','parcela'],
  a:'Na pousada aceitamos <b>dinheiro</b>. O pré-pagamento é feito por <b>transferência bancária</b>, e a equipe envia as instruções depois da reserva. Para outras formas, fale com a equipe.',n:['cancelamento','reservar']},
 {id:'cancelamento',t:'Cancelamento',k:['cancelar','cancelamento','reembolso','devolucao','desistir','remarcar','alterar data','mudar data'],
  a:'As regras de cancelamento dependem da tarifa escolhida. Reservando pelo Booking, as condições aparecem antes de confirmar. Reservando direto, a equipe explica tudo no WhatsApp.',n:['pagamento','reservar']},
 {id:'pets',t:'Animais de estimação',k:['pet','pets','cachorro','cao','gato','animal','animais','cachorrinho'],
  a:'Infelizmente <b>não aceitamos pets</b>.',n:['criancas','quartos']},
 {id:'criancas',t:'Crianças',k:['crianca','criancas','filho','filha','filhos','bebe','berco','cama extra','idade','familia','menor'],
  a:'Crianças de qualquer idade são bem-vindas! A partir de <b>6 anos pagam como adulto</b>. Não temos berço nem cama extra, então escolha uma acomodação que comporte todos.',n:['quartos','precos','reservar']},
 {id:'estacionamento',t:'Estacionamento',k:['estacionamento','estacionar','carro','garagem','vaga carro','parking'],
  a:'Temos <b>estacionamento privativo e gratuito</b> na pousada.',n:['local','traslado']},
 {id:'wifi',t:'Wi-Fi',k:['wifi','wi-fi','internet','wi fi','sinal','trabalhar','home office'],
  a:'Sim, o <b>Wi-Fi é gratuito</b> e os hóspedes deram nota 10 para ele.',n:['quartos','checkin']},
 {id:'local',t:'Localização',k:['onde','endereco','localizacao','fica','mapa','como chegar','rua','cidade','praia','saudades','distancia','perto','longe','proximo'],
  a:'Ficamos na <b>Rua Bento Francisco, 1416, Saudades (SC), CEP 88160-000</b>, pé na areia, com acesso direto à praia.<br>Aeroporto de Florianópolis: 35 km · APA do Anhatomirim: 15 km.<br><a href="'+MAPS+'" target="_blank" rel="noopener">Abrir no mapa</a>',n:['traslado','estacionamento']},
 {id:'traslado',t:'Traslado do aeroporto',k:['traslado','transfer','aeroporto','buscar','transporte','onibus','uber','taxi','florianopolis','navegantes'],
  a:'Oferecemos <b>traslado do aeroporto</b> (serviço pago). O Aeroporto de Florianópolis fica a 35 km e o de Navegantes a 70 km. Combine horário e valor com a equipe.',handoff:true,n:['local','reservar']},
 {id:'praia',t:'Praia e lazer',k:['praia','mar','banho','nadar','piscina','caiaque','lazer','fazer','passeio','atividade','rede','jardim','nascer do sol','por do sol','piquenique'],
  a:'A pousada é <b>pé na areia</b>, com jardim, terraço, área de piquenique e redes. O nascer do sol sai do mar bem em frente. Sobre piscina e passeios específicos, confirme com a equipe.',n:['local','eventos']},
 {id:'eventos',t:'Eventos e casamentos',k:['evento','eventos','casamento','casar','festa','aniversario','confraternizacao','corporativo','empresa','reuniao','buffet','celebracao','bodas','noivado','retiro'],
  a:'Sim! Fazemos <b>casamentos, aniversários, reuniões corporativas e celebrações</b> à beira-mar, com o Bistrô, jardim e vista panorâmica do oceano. Me conte o tipo de evento, a data e quantos convidados que eu encaminho para um orçamento.',n:['orcamento_evento','bistro']},
 {id:'regras',t:'Regras da casa',k:['regra','regras','silencio','barulho','som','fumar','fumante','cigarro','visita','visitas','festa no quarto'],
  a:'Silêncio das <b>22h às 7h</b>. Todos os ambientes são para <b>não fumantes</b>. Não aceitamos pets.',n:['checkin','criancas']},
 {id:'acess',t:'Acessibilidade',k:['acessibilidade','acessivel','cadeirante','cadeira de rodas','mobilidade','rampa','idoso','deficiencia'],
  a:'Para garantir que a acomodação atende sua necessidade, a equipe confirma os detalhes de acesso antes da reserva.',handoff:true,n:['quartos','reservar']},
 {id:'avaliacoes',t:'Avaliações',k:['avaliacao','avaliacoes','nota','review','opiniao','recomenda','vale a pena','booking nota'],
  a:'Temos nota <b>9,4 (Excepcional)</b> em 79 avaliações no Booking.com. Equipe 9,7, Wi-Fi 10, Conforto 9,5 e Limpeza 9,4.',n:['quartos','reservar']},
 {id:'contato',t:'Falar com a equipe',k:['atendente','humano','pessoa','falar com','whatsapp','telefone','contato','ligar','numero','atendimento'],
  a:'Claro! A equipe atende pelo WhatsApp <b>(48) 99695-8608</b>.',handoff:true,n:['reservar']},
];
const MENU=['reservar','precos','quartos','cafe','checkin','local','eventos','pets'];
const byId=Object.fromEntries(KB.map(x=>[x.id,x]));
const LABEL={reservar:'Quero reservar',orcamento_evento:'Orçamento de evento',booking:'Ver no Booking',menu:'Ver todos os temas'};
const lab=id=>LABEL[id]||byId[id]?.t||id;

const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9\- ]/g,' ').replace(/\s+/g,' ').trim();
const GREET=/^(oi+|ola|bom dia|boa tarde|boa noite|e ai|hey|hello|opa|tudo bem)\b/;
const THANKS=/\b(obrigad|valeu|brigad|show|perfeito|otimo)\b/;
const BOOK=/\b(reserv|quero ficar|hospedar|fechar|agendar|marcar)\w*/;
const match=q=>{const t=' '+norm(q)+' ';let best=null,bs=0;
 for(const it of KB){let s=0;for(const k of it.k){if(t.includes(' '+k+' '))s+=k.length>4?3:2;else if(k.length>4&&t.includes(k))s+=1.5}
  if(s>bs){bs=s;best=it}}
 return bs>=1.5?best:null};

/* ---------- estilos ---------- */
const css=`
.rc-launch{position:fixed;right:max(18px,env(safe-area-inset-right,0px));bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:60;width:64px;height:64px;border-radius:50%;border:0;cursor:pointer;background:linear-gradient(135deg,#ff6a2b,#ff3d6e);color:#fff;display:grid;place-items:center;box-shadow:0 14px 34px -10px #ff3d6eb0;transition:transform .3s}
.rc-launch:hover{transform:scale(1.07) rotate(-4deg)}
.rc-launch:focus-visible{outline:3px solid #12c2b5;outline-offset:3px}
.rc-launch::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid #ff6a2b;animation:rcping 2.6s ease-out infinite}
.rc-launch.open::after{display:none}
@keyframes rcping{from{transform:scale(1);opacity:.9}to{transform:scale(1.65);opacity:0}}
.rc-launch svg{width:30px;height:30px;transition:transform .35s}
.rc-launch .x{position:absolute;opacity:0;transform:rotate(-90deg)}
.rc-launch.open .b{opacity:0;transform:rotate(90deg)}
.rc-launch.open .x{opacity:1;transform:none}
.rc-teaser{position:fixed;right:calc(max(18px,env(safe-area-inset-right,0px)) + 76px);bottom:calc(30px + env(safe-area-inset-bottom,0px));z-index:60;background:#fff;color:#1b1320;padding:12px 16px;border-radius:18px 18px 4px 18px;font:500 15px/1.35 Outfit,system-ui,sans-serif;box-shadow:0 14px 34px -14px #0006;max-width:240px;cursor:pointer;animation:rcpop .5s cubic-bezier(.2,.9,.2,1.2) both}
.rc-teaser b{color:#ff3d6e}
.rc-teaser button{position:absolute;top:-8px;right:-8px;width:24px;height:24px;border-radius:50%;border:0;background:#1b1320;color:#fff;font-size:14px;cursor:pointer;line-height:1}
@keyframes rcpop{from{opacity:0;transform:translateY(12px) scale(.9)}}
.rc-panel{position:fixed;right:max(18px,env(safe-area-inset-right,0px));bottom:calc(94px + env(safe-area-inset-bottom,0px));z-index:61;width:min(390px,calc(100vw - 32px));height:min(620px,calc(100svh - 130px));display:flex;flex-direction:column;border-radius:26px;overflow:hidden;background:var(--bg,#fff8ef);color:var(--ink,#1b1320);box-shadow:0 30px 70px -20px #0009,0 0 0 1px #0000000f;font:16px/1.5 Outfit,system-ui,sans-serif;transform-origin:100% 100%;animation:rcin .45s cubic-bezier(.2,.9,.2,1) both}
@keyframes rcin{from{opacity:0;transform:translateY(20px) scale(.92)}}
.rc-head{display:flex;align-items:center;gap:12px;padding:16px 18px;background:linear-gradient(120deg,#0a5c6b,#12807f);color:#fff;position:relative;overflow:hidden}
.rc-head::after{content:"";position:absolute;right:-30px;top:-40px;width:140px;height:140px;border-radius:50%;background:radial-gradient(#ffd166,#ff6a2b00 70%);opacity:.55}
.rc-av{width:44px;height:44px;border-radius:50%;background:linear-gradient(160deg,#ffd166,#ff6a2b);display:grid;place-items:center;flex:none;position:relative;z-index:1}
.rc-head b{display:block;font-size:17px;position:relative;z-index:1}
.rc-head small{display:flex;align-items:center;gap:6px;font-size:13px;opacity:.9;position:relative;z-index:1}
.rc-head small::before{content:"";width:8px;height:8px;border-radius:50%;background:#5dff9a}
.rc-close{margin-left:auto;background:#ffffff26;border:0;color:#fff;width:36px;height:36px;border-radius:50%;font-size:20px;cursor:pointer;position:relative;z-index:1}
.rc-log{flex:1;overflow-y:auto;padding:18px 14px 8px;display:flex;flex-direction:column;gap:10px;scroll-behavior:smooth;overscroll-behavior:contain}
.rc-m{max-width:86%;padding:11px 14px;border-radius:18px;animation:rcmsg .35s cubic-bezier(.2,.9,.2,1) both;overflow-wrap:anywhere;font-size:15.5px}
@keyframes rcmsg{from{opacity:0;transform:translateY(8px)}}
.rc-bot{align-self:flex-start;background:var(--card,#fff);border:1px solid var(--line,#f0d9c2);border-bottom-left-radius:5px}
.rc-bot a{color:#0a7c8a;font-weight:600}
.rc-me{align-self:flex-end;background:linear-gradient(120deg,#ff6a2b,#ff3d6e);color:#fff;border-bottom-right-radius:5px}
.rc-typing{display:flex;gap:4px;padding:14px 16px}
.rc-typing i{width:7px;height:7px;border-radius:50%;background:#ff6a2b;animation:rcdot 1s infinite}
.rc-typing i:nth-child(2){animation-delay:.15s}.rc-typing i:nth-child(3){animation-delay:.3s}
@keyframes rcdot{0%,60%,100%{transform:none;opacity:.4}30%{transform:translateY(-5px);opacity:1}}
.rc-chips{display:flex;flex-wrap:wrap;gap:7px;align-self:flex-start;max-width:100%;animation:rcmsg .35s .1s both}
.rc-chips button,.rc-cta{border:1.5px solid #ff6a2b;background:transparent;color:inherit;padding:7px 13px;border-radius:999px;font:500 14px Outfit,system-ui,sans-serif;cursor:pointer;transition:background .2s,color .2s;text-decoration:none;display:inline-flex;align-items:center;gap:6px}
.rc-chips button:hover{background:#ff6a2b;color:#fff}
.rc-chips .pri{background:linear-gradient(120deg,#ff6a2b,#ff3d6e);color:#fff;border-color:transparent}
.rc-wa{background:#25d366!important;border-color:#25d366!important;color:#fff!important;font-weight:600!important}
.rc-form{align-self:stretch;background:var(--card,#fff);border:1px solid var(--line,#f0d9c2);border-radius:18px;padding:14px;display:grid;gap:10px;animation:rcmsg .35s both}
.rc-form .row2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.rc-form label{display:grid;gap:4px;font-size:13px;font-weight:500;opacity:.85}
.rc-form input,.rc-form select,.rc-form textarea{font:16px Outfit,system-ui,sans-serif;padding:9px 10px;border-radius:10px;border:1.5px solid var(--line,#e6cdb3);background:var(--bg,#fff8ef);color:inherit;width:100%}
.rc-form input:focus,.rc-form select:focus,.rc-form textarea:focus{outline:none;border-color:#ff6a2b}
.rc-form .err{color:#d1173d;font-size:13px;min-height:0}
.rc-form .go{border:0;padding:12px;border-radius:12px;background:#25d366;color:#fff;font:600 16px Outfit,system-ui,sans-serif;cursor:pointer;display:flex;justify-content:center;align-items:center;gap:8px}
.rc-form .alt{font-size:13px;text-align:center;opacity:.8}
.rc-form .alt a{color:#0a7c8a;font-weight:600}
.rc-in{display:flex;gap:8px;padding:10px 12px calc(12px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--line,#f0d9c2);background:var(--card,#fff)}
.rc-in input{flex:1;font:16px Outfit,system-ui,sans-serif;border:1.5px solid var(--line,#e6cdb3);border-radius:999px;padding:10px 16px;background:var(--bg,#fff8ef);color:inherit}
.rc-in input:focus{outline:none;border-color:#ff6a2b}
.rc-in button{width:44px;height:44px;border-radius:50%;border:0;background:linear-gradient(120deg,#ff6a2b,#ff3d6e);color:#fff;cursor:pointer;display:grid;place-items:center;flex:none}
.rc-note{font-size:11.5px;text-align:center;opacity:.6;padding:0 12px 6px;background:var(--card,#fff)}
@media(max-width:520px){.rc-panel{right:0;left:0;bottom:0;width:100%;height:100svh;max-height:none;border-radius:0}.rc-launch.open{display:none}.rc-head{padding-top:calc(16px + env(safe-area-inset-top,0px))}}
@media(prefers-reduced-motion:reduce){.rc-launch::after,.rc-m,.rc-panel,.rc-chips,.rc-form,.rc-teaser{animation:none!important}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- elementos ---------- */
const sun='<svg viewBox="0 0 32 32" width="24" height="24"><circle cx="16" cy="18" r="7" fill="#fff"/><path d="M3 24h26M7 28h18" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>';
const L=document.createElement('button');L.className='rc-launch';L.setAttribute('aria-label','Abrir assistente da pousada');L.setAttribute('aria-expanded','false');
L.innerHTML='<svg class="b" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01" stroke-width="3"/></svg><svg class="x" viewBox="0 0 24 24" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
document.body.appendChild(L);
document.querySelectorAll('.fab').forEach(f=>f.remove());

let P,log,inp,opened=false,teaser;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const scroll=()=>requestAnimationFrame(()=>log.scrollTop=log.scrollHeight);
const me=t=>{const d=document.createElement('div');d.className='rc-m rc-me';d.textContent=t;log.appendChild(d);scroll()};
const bot=(html,after)=>{const ty=document.createElement('div');ty.className='rc-m rc-bot rc-typing';ty.innerHTML='<i></i><i></i><i></i>';log.appendChild(ty);scroll();
 const delay=Math.min(1100,350+html.replace(/<[^>]+>/g,'').length*6);
 return new Promise(r=>setTimeout(()=>{ty.remove();const d=document.createElement('div');d.className='rc-m rc-bot';d.innerHTML=html;log.appendChild(d);after&&after();scroll();r()},matchMedia('(prefers-reduced-motion: reduce)').matches?0:delay))};
const chips=(ids,extra)=>{const c=document.createElement('div');c.className='rc-chips';
 ids.forEach(id=>{const b=document.createElement('button');b.textContent=lab(id);if(id==='reservar')b.className='pri';b.onclick=()=>choose(id);c.appendChild(b)});
 if(extra)extra(c);log.appendChild(c);scroll()};
const waBtn=(c,text,label)=>{const a=document.createElement('a');a.className='rc-cta rc-wa';a.href='https://wa.me/'+WA+'?text='+encodeURIComponent(text);a.target='_blank';a.rel='noopener';a.textContent=label||'Falar no WhatsApp';c.appendChild(a)};

const answer=async it=>{await bot(it.a);
 chips((it.n||[]).filter(x=>x!==it.id).concat(['menu']),it.handoff?c=>waBtn(c,'Olá! Vim pelo site do Recanto dos Machados e tenho uma dúvida sobre: '+it.t+'.'):null)};

const choose=id=>{
 if(id==='menu'){me('Ver todos os temas');bot('Escolha um tema ou escreva sua pergunta:').then(()=>chips(KB.map(x=>x.id).filter(x=>x!=='contato').concat(['contato'])));return}
 if(id==='reservar'){me('Quero reservar');bookForm();return}
 if(id==='orcamento_evento'){me('Orçamento de evento');bot('Abrindo o formulário de orçamento de eventos…').then(()=>location.href='reservar.html#eventos');return}
 if(id==='booking'){me('Ver no Booking');bot('Aqui está a página da pousada no Booking, com tarifas e disponibilidade em tempo real: <a href="'+BOOKING+'" target="_blank" rel="noopener">abrir no Booking.com</a>').then(()=>chips(['reservar','menu']));return}
 const it=byId[id];me(it.t);answer(it)};

const iso=d=>d.toISOString().slice(0,10);
const br=s=>s.split('-').reverse().join('/');
const nights=(a,b)=>Math.round((new Date(b)-new Date(a))/864e5);
const bookForm=async()=>{await bot('Ótimo! Escolha as datas e eu te levo para a <b>reserva online</b>, com as acomodações livres e o valor na hora.');
 const t=new Date(),a=new Date(t.getTime()+864e5*7),b=new Date(t.getTime()+864e5*9);
 const f=document.createElement('form');f.className='rc-form';f.noValidate=true;
 f.innerHTML=`<div class="row2"><label>Chegada<input type="date" id="rc-ci" required min="${iso(t)}" value="${iso(a)}"></label><label>Saída<input type="date" id="rc-co" required min="${iso(t)}" value="${iso(b)}"></label></div>
 <div class="row2"><label>Adultos<select id="rc-ad">${[1,2,3,4,5,6].map(n=>`<option${n===2?' selected':''}>${n}</option>`).join('')}</select></label><label>Crianças<select id="rc-cr">${[0,1,2,3,4].map(n=>`<option>${n}</option>`).join('')}</select></label></div>
 <label id="rc-idw" hidden>Idade das crianças<input id="rc-id" placeholder="Ex.: 4 e 8 anos"></label>
 <label hidden>Seu nome<input id="rc-nm" autocomplete="given-name" placeholder="Como podemos te chamar?"></label>
 <label hidden>Observações (opcional)<input id="rc-ob" placeholder="Ex.: aniversário, chegada tarde"></label>
 <p class="err" id="rc-er" role="alert"></p>
 <button class="go" type="submit" style="background:linear-gradient(110deg,#ff6a2b,#ff3d6e)">Ver acomodações e reservar</button>
 <p class="alt"><a id="rc-on" href="reservar.html">Reservar online agora</a> · ou veja no <a id="rc-bk" href="${BOOKING}" target="_blank" rel="noopener">Booking.com</a></p>`;
 log.appendChild(f);scroll();
 const $=s=>f.querySelector(s),cr=$('#rc-cr');
 const upd=()=>{$('#rc-idw').hidden=cr.value==='0';const ci=$('#rc-ci').value,co=$('#rc-co').value;
  $('#rc-bk').href=BOOKING+'?checkin='+ci+'&checkout='+co+'&group_adults='+$('#rc-ad').value+'&group_children='+cr.value+'&no_rooms=1';$('#rc-on').href='reservar.html?checkin='+ci+'&checkout='+co+'&adults='+$('#rc-ad').value};
 f.addEventListener('input',upd);$('#rc-ci').addEventListener('change',()=>{const ci=$('#rc-ci').value;if(ci){$('#rc-co').min=ci;if($('#rc-co').value<=ci){const d=new Date(ci);d.setDate(d.getDate()+2);$('#rc-co').value=iso(d)}}upd()});upd();
 f.onsubmit=e=>{e.preventDefault();const ci=$('#rc-ci').value,co=$('#rc-co').value,er=$('#rc-er');
  if(!ci||!co){er.textContent='Escolha as datas de chegada e saída.';return}
  if(ci<iso(new Date())){er.textContent='A chegada precisa ser hoje ou depois.';return}
  if(co<=ci){er.textContent='A saída precisa ser depois da chegada.';return}
  er.textContent='';location.href='reservar.html?checkin='+ci+'&checkout='+co+'&adults='+$('#rc-ad').value;return;const n=nights(ci,co),ad=$('#rc-ad').value,c=cr.value,nm=$('#rc-nm').value.trim(),ob=$('#rc-ob').value.trim(),ids=$('#rc-id').value.trim();
  const msg=`Olá! ${nm?`Sou ${nm} e `:''}vim pelo site do Recanto dos Machados. Gostaria de reservar:\n• Chegada: ${br(ci)}\n• Saída: ${br(co)} (${n} ${n>1?'noites':'noite'})\n• ${ad} ${ad>1?'adultos':'adulto'}${c>0?`, ${c} ${c>1?'crianças':'criança'}${ids?` (${ids})`:''}`:''}${ob?`\n• Obs.: ${ob}`:''}\nPode me passar valor e disponibilidade?`;
  window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank','noopener');
  f.querySelectorAll('input,select,button').forEach(x=>x.disabled=true);
  bot(`Pronto! Abri o WhatsApp com seu pedido: <b>${br(ci)} a ${br(co)}</b>, ${esc(ad)} ${ad>1?'adultos':'adulto'}${c>0?` e ${esc(c)} ${c>1?'crianças':'criança'}`:''}. É só tocar em enviar por lá.<br>Se o WhatsApp não abriu, <a href="https://wa.me/${WA}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">toque aqui</a> ou chame no (48) 99695-8608.`).then(()=>chips(['cafe','checkin','local','menu']))};
};
const eventForm=async()=>{await bot('Vamos lá! Com essas informações a equipe prepara uma proposta para o seu evento.');
 const f=document.createElement('form');f.className='rc-form';f.noValidate=true;
 f.innerHTML=`<label>Tipo de evento<select id="rc-tp"><option>Casamento</option><option>Aniversário</option><option>Reunião corporativa</option><option>Confraternização</option><option>Outro</option></select></label>
 <div class="row2"><label>Data desejada<input type="date" id="rc-dt" min="${iso(new Date())}"></label><label>Convidados<input type="number" id="rc-cv" min="1" inputmode="numeric" placeholder="Ex.: 80"></label></div>
 <label>Seu nome<input id="rc-nm2" autocomplete="given-name"></label>
 <label>Detalhes (opcional)<input id="rc-dl" placeholder="Ex.: cerimônia na areia, buffet, hospedagem"></label>
 <p class="err" id="rc-er2" role="alert"></p>
 <button class="go" type="submit">Pedir orçamento no WhatsApp</button>`;
 log.appendChild(f);scroll();const $=s=>f.querySelector(s);
 f.onsubmit=e=>{e.preventDefault();const cv=$('#rc-cv').value,dt=$('#rc-dt').value;
  if(cv&&+cv<1){$('#rc-er2').textContent='Informe um número de convidados válido.';return}
  const nm=$('#rc-nm2').value.trim(),dl=$('#rc-dl').value.trim(),tp=$('#rc-tp').value;
  const msg=`Olá! ${nm?`Sou ${nm} e `:''}vim pelo site do Recanto dos Machados. Gostaria de um orçamento de evento:\n• Tipo: ${tp}\n• Data: ${dt?br(dt):'a definir'}\n• Convidados: ${cv||'a definir'}${dl?`\n• Detalhes: ${dl}`:''}`;
  window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank','noopener');
  f.querySelectorAll('input,select,button').forEach(x=>x.disabled=true);
  bot(`Pedido pronto no WhatsApp! É só enviar por lá. Se não abriu, <a href="https://wa.me/${WA}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">toque aqui</a>.`).then(()=>chips(['bistro','local','menu']))};
};

const ask=async q=>{q=q.trim();if(!q)return;me(q);const n=norm(q);
 if(BOOK.test(n)&&!match(q)?.id?.match(/precos|cancelamento|pagamento/)){bookForm();return}
 const it=match(q);
 if(it){answer(it);return}
 if(GREET.test(n)){await bot('Oi! Em que posso ajudar? Pergunte sobre preços, quartos, café da manhã, horários, localização ou eventos.');chips(MENU);return}
 if(THANKS.test(n)){await bot('Por nada! Quando quiser reservar, é só tocar abaixo.');chips(['reservar','menu']);return}
 await bot('Hmm, essa eu não sei responder com certeza. Para não te passar informação errada, a equipe responde pelo WhatsApp. Ou escolha um dos temas:');
 chips(['reservar','menu'],c=>waBtn(c,'Olá! Vim pelo site do Recanto dos Machados e tenho uma pergunta: '+q,'Perguntar à equipe'))};

const build=()=>{P=document.createElement('section');P.className='rc-panel';P.setAttribute('role','dialog');P.setAttribute('aria-label','Assistente da pousada');
 P.innerHTML=`<div class="rc-head"><div class="rc-av">${sun}</div><div><b>Recanto dos Machados</b><small>Assistente virtual · responde na hora</small></div><button class="rc-close" aria-label="Fechar">×</button></div>
 <div class="rc-log" aria-live="polite"></div>
 <form class="rc-in"><input id="rc-q" placeholder="Escreva sua pergunta…" autocomplete="off" aria-label="Sua pergunta"><button aria-label="Enviar"><svg width="20" height="20" viewBox="0 0 24 24" fill="#fff"><path d="M3 20.5 21 12 3 3.5l.01 6.6L15 12 3.01 13.9z"/></svg></button></form>
 <div class="rc-note">Respostas automáticas. A reserva é confirmada pela equipe no WhatsApp.</div>`;
 document.body.appendChild(P);log=P.querySelector('.rc-log');inp=P.querySelector('#rc-q');
 P.querySelector('.rc-close').onclick=()=>toggle(false);
 P.querySelector('.rc-in').onsubmit=e=>{e.preventDefault();const v=inp.value;inp.value='';ask(v)};
 P.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
 bot('Olá! Sou o assistente do <b>Recanto dos Machados</b>, pousada pé na areia em Saudades (SC).<br>Posso tirar suas dúvidas agora e, quando quiser, preparo seu pedido de reserva para a equipe.').then(()=>chips(MENU))};
const toggle=(o,then)=>{opened=o??!opened;teaser?.remove();
 if(opened){if(!P)build();else P.hidden=false;L.classList.add('open');L.setAttribute('aria-expanded','true');setTimeout(()=>{if(matchMedia('(hover:hover)').matches)inp?.focus()},300);then&&then()}
 else{P&&(P.hidden=true);L.classList.remove('open');L.setAttribute('aria-expanded','false');L.focus()}};
L.onclick=()=>toggle();

/* botões "Reservar" do site abrem o fluxo de reserva no chat */
document.querySelectorAll('[data-chat]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();toggle(true,()=>setTimeout(()=>choose(a.dataset.chat||'reservar'),P&&log.children.length>2?0:1800))}));

/* convite discreto depois de alguns segundos, uma vez por visita */
let seen=false;try{seen=sessionStorage.getItem('rc-teaser')==='1'}catch(e){}
if(!seen)setTimeout(()=>{if(opened)return;teaser=document.createElement('div');teaser.className='rc-teaser';teaser.innerHTML='Dúvidas sobre a pousada? <b>Pergunte aqui</b>, respondo na hora.<button aria-label="Fechar convite">×</button>';
 teaser.onclick=e=>{if(e.target.tagName==='BUTTON'){teaser.remove();return}toggle(true)};document.body.appendChild(teaser);try{sessionStorage.setItem('rc-teaser','1')}catch(e){}},5000);
})();
