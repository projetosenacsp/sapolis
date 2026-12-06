/* =========================================================
   SApólis · Missões pela Cidade com cara de jogo (03/12/2026)
   Ordem (05/12): título → destaque com a Lumiri e "deslize para jogar" (jogo sugerido)
   → cartões com mini prévia e play → temporizador do Relâmpago.
   A barra de acesso rápido saiu: repetia os mesmos 5 jogos dos cartões.
   Só os 5 minijogos reais (GM) e o progresso real (S.done).
   ========================================================= */
(function(){
'use strict';
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const calm=()=>{try{return FX.calm()}catch(e){return matchMedia('(prefers-reduced-motion: reduce)').matches}};
const SHORT={puz:'Quebra-cabeça',con:'Conecte',tim:'Linha do Tempo',inv:'Investigação',rel:'Relâmpago'};

/* estado real de cada jogo (mesma regra de gStat) */
function st(k){if(k==='puz'||k==='rel'){const t=k==='puz'?3:REL.length,n=k==='puz'?[0,1,2].filter(i=>S.done['g:puz'+i]).length:REL.filter((_,i)=>S.done['g:rel'+i]).length,u=k==='puz'?' lugares':' rodadas';
  return {done:n>=t,going:n>0&&n<t,txt:n>=t?'Concluído':`${n}/${t}${u}`}}
 const d=!!S.done['g:'+k];return {done:d,going:false,txt:d?'Concluído':'Novo'}}

/* jogo em destaque: o escolhido; senão o primeiro em andamento; senão o primeiro não concluído */
let SEL=null;
const pickDefault=()=>(GM.find(g=>st(g[0]).going)||GM.find(g=>!st(g[0]).done)||GM[0])[0];

/* mini prévias da mecânica (SVG simples, cores claras sobre fundo escuro) */
const MP={
 puz:`<svg viewBox="0 0 86 38" aria-hidden="true"><rect x="10" y="9" width="20" height="20" rx="4" fill="#A78BFA" class="a puz-a"/><rect x="32" y="9" width="20" height="20" rx="4" fill="#F0ABFC" class="a puz-b"/><rect x="54" y="9" width="20" height="20" rx="4" fill="#C4B5FD"/></svg>`,
 con:`<svg viewBox="0 0 86 38" aria-hidden="true"><path class="con-l" d="M16 26 C34 4 52 34 70 12" fill="none" stroke="#F0ABFC" stroke-width="2.5" stroke-linecap="round"/><circle cx="16" cy="26" r="5" fill="#C4B5FD"/><circle cx="70" cy="12" r="5" fill="#FDE68A"/></svg>`,
 tim:`<svg viewBox="0 0 86 38" aria-hidden="true"><line x1="8" y1="30" x2="78" y2="30" stroke="#6B5A92" stroke-width="2"/><rect class="tim-a" x="12" y="16" width="16" height="10" rx="3" fill="#C4B5FD"/><rect class="tim-b" x="35" y="16" width="16" height="10" rx="3" fill="#A78BFA"/><rect class="tim-c" x="58" y="16" width="16" height="10" rx="3" fill="#F0ABFC"/></svg>`,
 inv:`<svg viewBox="0 0 86 38" aria-hidden="true"><g><rect class="inv-b" x="16" y="20" width="9" height="12" rx="2" fill="#A78BFA"/><rect class="inv-b" x="31" y="13" width="9" height="19" rx="2" fill="#C4B5FD"/><rect class="inv-b" x="46" y="17" width="9" height="15" rx="2" fill="#A78BFA"/><rect class="inv-b" x="61" y="7" width="9" height="25" rx="2" fill="#7DD3FC"/></g></svg>`,
 rel:`<svg viewBox="0 0 86 38" aria-hidden="true"><circle cx="43" cy="19" r="10" fill="none" stroke="#3B2A5C" stroke-width="3"/><circle class="rel-r" cx="43" cy="19" r="10" fill="none" stroke="#FDE68A" stroke-width="3" stroke-linecap="round"/><path d="M44 13l-5 7h4l-1 5 5-7h-4z" fill="#FDE68A"/></svg>`};

/* atmosfera de cada jogo: degradê do card, cor de destaque (trilho e pontos) e um motivo de fundo discreto */
const TH={
 puz:{bg:'radial-gradient(120% 90% at 100% 0%,#6D3FD0 0%,#3A1C78 42%,#150C24 100%)',a:'#5B21B6',b:'#8B5CF6',
  deco:'<rect x="14" y="18" width="34" height="34" rx="7"/><rect x="54" y="18" width="34" height="34" rx="7"/><rect x="14" y="58" width="34" height="34" rx="7"/><circle cx="71" cy="75" r="9"/><path d="M48 35h6M31 52v6"/>'},
 con:{bg:'radial-gradient(120% 90% at 100% 0%,#4F46E5 0%,#27206F 44%,#0E0B26 100%)',a:'#4338CA',b:'#818CF8',
  deco:'<circle cx="18" cy="76" r="6"/><circle cx="58" cy="30" r="6"/><circle cx="96" cy="66" r="6"/><circle cx="132" cy="22" r="6"/><path d="M23 72 53 34M63 33l28 29M101 61l26-35"/>'},
 tim:{bg:'radial-gradient(120% 90% at 100% 0%,#A043C8 0%,#4C1866 44%,#170A20 100%)',a:'#7E22CE',b:'#E879F9',
  deco:'<path d="M8 70h140"/><circle cx="22" cy="70" r="5"/><circle cx="58" cy="70" r="5"/><circle cx="94" cy="70" r="5"/><circle cx="130" cy="70" r="5"/><path d="M22 58V40M58 58V30M94 58V44M130 58V26"/>'},
 inv:{bg:'radial-gradient(120% 90% at 100% 0%,#2F5BDB 0%,#1D2A6E 44%,#0A0F25 100%)',a:'#1D4ED8',b:'#38BDF8',
  deco:'<path d="M10 92h140M10 92V14"/><rect x="24" y="62" width="14" height="30" rx="3"/><rect x="48" y="44" width="14" height="48" rx="3"/><rect x="72" y="54" width="14" height="38" rx="3"/><rect x="96" y="30" width="14" height="62" rx="3"/><path d="M24 50 55 32l24 12 31-24"/>'},
 rel:{bg:'radial-gradient(120% 90% at 100% 0%,#7C3AED 0%,#3B1773 44%,#140A22 100%)',a:'#6D28D9',b:'#F59E0B',
  deco:'<path d="M70 10 44 54h22l-8 40 34-50H70l8-34z"/><path d="M8 40h26M2 56h30M12 72h22M112 30h30M118 46h34M110 62h26"/>'}};
const bgLayer=k=>`<span class="dh-bg" style="background:${TH[k].bg}" aria-hidden="true"><svg class="dh-deco" viewBox="0 0 160 104">${TH[k].deco}</svg></span>`;
let MODE='last';/* last | sugg | browse */
const lastGame=()=>{const k=S.lastGame;return GM.some(g=>g[0]===k)?k:null};
function tagOf(k){const i=GM.findIndex(g=>g[0]===k)+1;
 if(MODE==='last'&&lastGame()===k)return 'Último jogo';if(MODE==='sugg')return 'Sugestão para começar';return `Jogo ${i} de ${GM.length}`}
function hero(k){const g=GM.find(x=>x[0]===k),s=st(k),stIc=s.done?'check':s.going?'clock':'spark';
 return `<span class="dh-art" aria-hidden="true"><img src="capas/jogo-${k}.jpg" alt="" decoding="async" draggable="false" style="object-position:${GPOS[k]||'80% 50%'}"><span class="dh-pl">${ic(GI[k]||'play','ic')}</span></span>
  <div class="dh-info"><p class="dh-k">${esc(tagOf(k))}</p><p class="dh-t">${esc(g[1])}</p><p class="dh-m">${esc(g[2])}</p><span class="dh-st">${ic(stIc,'ic')}${esc(s.txt)}</span></div>`}
const dotsHTML=k=>GM.map(g=>`<i class="${g[0]===k?'on':''}"></i>`).join('');

function render(){
 /* nova visita: o destaque volta ao último jogo aberto (ou a uma sugestão no primeiro acesso) */
 if(typeof view!=='undefined'&&view!=='des'){SEL=null;MODE=lastGame()?'last':'sugg'}
 if(!SEL||!GM.some(g=>g[0]===SEL)){SEL=lastGame()||pickDefault();MODE=lastGame()?'last':'sugg'}
 const n=typeof nick==='function'?nick():'';
 $('#v-des').innerHTML=`<div class="ds-top"><div><h2 class="h2">Missões pela Cidade</h2><p class="ds-sub">Jogue, explore São Paulo e ganhe XP.</p></div></div>
 <section class="dh" aria-labelledby="dh-h">
  <div class="dh-card" id="dh-card" data-g="${SEL}" style="--dh-a:${TH[SEL].a};--dh-b:${TH[SEL].b}">
   <span class="dh-bgs" aria-hidden="true">${bgLayer(SEL)}</span>
   <span class="dh-lumi" aria-hidden="true">${lume('cheer','',true)}</span>
   <span class="dh-chip" id="dh-h">${ic('spark','h-3.5 w-3.5')}Lumiri apresenta</span>
   <p class="dh-say">${n?esc(n)+', escolha':'Escolha'} uma missão e descubra a cidade jogando.</p>
   <div class="dh-pick" id="dh-pick" role="group" aria-roledescription="seletor de jogos" aria-label="Jogo em destaque. Arraste a capa para os lados ou use as setas para trocar."><div class="dh-stage" id="dh-stage">${hero(SEL)}</div></div>
   <div class="dh-nav"><button class="dh-ar" data-a="dnav" data-d="-1" aria-label="Jogo anterior">${ic('back','ic')}</button><span class="dh-dots" id="dh-dots" aria-hidden="true">${dotsHTML(SEL)}</span><button class="dh-ar" data-a="dnav" data-d="1" aria-label="Próximo jogo">${ic('arrow','ic')}</button></div>
   <p id="dh-live" class="sr-only" aria-live="polite"></p>
   <div class="sl" id="dh-sl"><span class="sl-fill" aria-hidden="true"></span><span class="sl-txt" aria-hidden="true"><i>Deslize para jogar</i></span><span class="sl-end" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg><svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg><svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg></span>
    <button class="sl-k" id="dh-k" data-nopress aria-label="Iniciar ${esc(GM.find(g=>g[0]===SEL)[1])}: deslize para a direita ou pressione Enter">${ic('play','ic')}</button></div>
  </div>
 </section>
 <h3 class="mc-h">Todas as missões</h3>
 <div class="mt-3 grid gap-4">${GM.map(g=>{const k=g[0],s=st(k),dn=S.done['g:'+k]||(k=='puz'&&[0,1,2].some(i=>S.done['g:puz'+i]));
  return `<button data-a="game" data-g="${k}" class="gcard mc press" aria-label="${esc(g[1])}. ${esc(g[2])}. ${esc(s.txt)}. Jogar"><img src="capas/jogo-${k}.jpg" alt="" decoding="sync" style="object-position:${GPOS[k]}"><span class="gshade" aria-hidden="true"></span>
   <span class="mc-txt"><span class="mc-t">${esc(g[1])}</span><span class="mc-d">${esc(g[2])}</span></span>
   <span class="mc-row" aria-hidden="true"><span class="mp" title="Prévia">${MP[k]||''}</span>${gStat(k,dn)}</span>
   <span class="mc-play" aria-hidden="true">${ic('play','ic')}</span></button>`}).join('')}</div>
 <div class="ds-timer mt-4"><div class="min-w-0 flex-1"><p class="text-[15px] font-bold">Temporizador do Relâmpago</p><p class="mut text-[13px]">15 s por questão</p></div><button data-a="timer" role="switch" aria-checked="${S.timer}" aria-label="Temporizador" class="sw"></button></div>`;
 wireSlide();wirePick();watchPreviews()}

/* ---------- trocar de jogo no próprio card ----------
   O bloco da capa (dh-pick) é um seletor circular: arrastar para os lados troca o jogo; as setas e os
   pontos logo abaixo fazem o mesmo e deixam claro que ali se navega. O trilho "Deslize para jogar"
   continua sendo a única forma de entrar no jogo pelo card. */
const PICK='sapPickLearned';
let SW=null;/* troca em curso (para encerrar se outra começar) */
function setGame(k,dir,fromX){
 if(k===SEL&&!dir)return;const card=$('#dh-card'),stage=$('#dh-stage');if(!card||!stage)return;
 const prev=SEL;SEL=k;MODE='browse';
 if(SW){SW.forEach(a=>{try{a.finish()}catch(_){}});SW=null}
 stage.getAnimations({subtree:true}).forEach(a=>{try{a.finish()}catch(_){}});/* troca nova encerra qualquer resto da anterior */
 /* contexto: cores do trilho, nome acessível do botão, pontos, anúncio */
 card.dataset.g=k;card.style.setProperty('--dh-a',TH[k].a);card.style.setProperty('--dh-b',TH[k].b);
 const g=GM.find(x=>x[0]===k),kb=$('#dh-k');if(kb)kb.setAttribute('aria-label',`Iniciar ${g[1]}: deslize para a direita ou pressione Enter`);
 const d=$('#dh-dots');if(d)d.innerHTML=dotsHTML(k);
 const lv=$('#dh-live');if(lv)lv.textContent=`${g[1]}, jogo ${GM.indexOf(g)+1} de ${GM.length}. ${st(k).txt}.`;
 /* fundo: a nova atmosfera aparece por cima (opacidade) e a antiga sai depois */
 const bgs=card.querySelector('.dh-bgs');bgs.insertAdjacentHTML('beforeend',bgLayer(k));const nb=bgs.lastElementChild;
 const clean=()=>{while(bgs.children.length>1)bgs.firstElementChild.remove()};
 if(calm()){stage.innerHTML=hero(k);stage.style.translate='';stage.style.opacity='';clean();return}
 const dx=dir||1,x0=fromX||0,ease='cubic-bezier(.23,1,.32,1)';
 const fb=nb.animate([{opacity:0},{opacity:1}],{duration:380,easing:'ease-out'});fb.onfinish=clean;
 const out=stage.animate([{translate:x0+'px 0',opacity:Math.max(.2,1-Math.abs(x0)/220)},{translate:(-dx*56)+'px 0',opacity:0}],{duration:130,easing:'ease-in',fill:'forwards'});
 SW=[fb,out];
 out.onfinish=()=>{stage.innerHTML=hero(k);stage.style.translate='';stage.style.opacity='';out.cancel();
  const inn=stage.animate([{translate:(dx*44)+'px 0',opacity:0},{translate:'0 0',opacity:1}],{duration:280,easing:ease});
  const art=stage.querySelector('.dh-art');const ia=art&&art.animate([{scale:.9},{scale:1}],{duration:340,easing:'cubic-bezier(.34,1.35,.64,1)'});
  SW=[fb,inn].concat(ia?[ia]:[]);inn.onfinish=()=>{SW=null}};
 if(FX.tap)try{FX.tap()}catch(_){}}
const step=(dir,fromX)=>{const i=GM.findIndex(g=>g[0]===SEL);setGame(GM[(i+dir+GM.length)%GM.length][0],dir,fromX)};
A.dnav=b=>{learnPick();step(+b.dataset.d)};
A.dsel=b=>{const k=b.dataset.g;if(k===SEL)return;const i=GM.findIndex(g=>g[0]===SEL),j=GM.findIndex(g=>g[0]===k);setGame(k,j>i?1:-1)};
function learnPick(){try{localStorage.setItem(PICK,'1')}catch(_){}}

function wirePick(){const pk=$('#dh-pick'),stage=$('#dh-stage');if(!pk||!stage)return;
 let d=null;
 pk.addEventListener('pointerdown',e=>{if(e.button>0)return;d={id:e.pointerId,x:e.clientX,y:e.clientY,axis:null,h:[{x:e.clientX,t:e.timeStamp}]};pk.classList.add('hold')});
 pk.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;
  if(!d.axis){if(Math.max(Math.abs(dx),Math.abs(dy))<8)return;d.axis=Math.abs(dx)>Math.abs(dy)?'x':'y';
   if(d.axis==='y'){d=null;pk.classList.remove('hold');return}/* rolagem vertical da página continua */
   try{pk.setPointerCapture(e.pointerId)}catch(_){}pk.classList.add('drag');if(SW){SW.forEach(a=>{try{a.finish()}catch(_){}});SW=null}}
  /* o conteúdo acompanha o dedo com leve resistência; o fundo do card não se move */
  const x=dx*.8;stage.style.translate=x+'px 0';stage.style.opacity=String(Math.max(.35,1-Math.abs(x)/260));
  d.h.push({x:e.clientX,t:e.timeStamp});while(d.h.length>2&&e.timeStamp-d.h[0].t>100)d.h.shift()});
 const up=e=>{if(!d||(e&&e.pointerId!==d.id))return;const G=d;d=null;pk.classList.remove('hold','drag');if(G.axis!=='x')return;
  const a=G.h[0],b=G.h[G.h.length-1],v=(b.t-a.t)>0?(b.x-a.x)/(b.t-a.t):0,dx=b.x-G.x,W=pk.clientWidth,x=parseFloat(stage.style.translate)||0;
  if(Math.abs(v)>.35||Math.abs(dx)>W*.22){learnPick();const dir=(Math.abs(v)>.35?v:dx)<0?1:-1;step(dir,x);/* a troca parte de onde o dedo deixou */
   return}
  /* não trocou: volta com uma pequena passagem */
  if(calm()){stage.style.translate='';stage.style.opacity='';return}
  const back=stage.animate([{translate:x+'px 0',opacity:stage.style.opacity||1},{translate:'0 0',opacity:1}],{duration:320,easing:'cubic-bezier(.34,1.3,.64,1)'});
  stage.style.translate='';stage.style.opacity='';void back};
 pk.addEventListener('pointerup',up);pk.addEventListener('pointercancel',up);pk.addEventListener('lostpointercapture',up);
 pk.addEventListener('dragstart',e=>e.preventDefault());
 pk.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();learnPick();step(1)}else if(e.key==='ArrowLeft'){e.preventDefault();learnPick();step(-1)}});
 /* primeira vez: uma espiada lateral mostra que a capa é navegável (depois da dica do trilho, uma vez só) */
 let seen=false;try{seen=localStorage.getItem(PICK)==='1'}catch(_){}
 if(!seen&&!calm())setTimeout(()=>{if(!pk.isConnected||typeof view==='undefined'||view!=='des'||calm()||pk.classList.contains('hold')||(SapSlide.hint&&SapSlide.hint.active))return;
  stage.animate([{translate:'0 0'},{translate:'-18px 0',offset:.4},{translate:'4px 0',offset:.75},{translate:'0 0'}],{duration:900,easing:'cubic-bezier(.45,0,.2,1)'});
  const dd=$('#dh-dots');if(dd)dd.animate([{opacity:.55},{opacity:1,offset:.4},{opacity:.55}],{duration:900})},2900)}
window.SapPick={get sel(){return SEL},get mode(){return MODE},step,setGame};

/* ---------- deslize para jogar ----------
   Dica de gesto (slideHint): uma linha do tempo de ~1,5 s em que o botão treme de leve, desliza ~56 px
   e volta com elasticidade; o preenchimento, o texto e as setas acompanham. Ela roda ao abrir a aba e
   depois só com o estudante parado (8 s, depois 14 s; no máximo 3 por visita). Nunca com movimento
   reduzido, modal/ilha abertos, aba oculta ou slider fora da tela. Tocar no botão interrompe a dica
   exatamente onde ela está, e o arrasto continua dali. */
const LEARN='sapSlideLearned';
const learned=()=>{try{return localStorage.getItem(LEARN)==='1'}catch(e){return false}};
const busy=()=>!!document.querySelector('#modal.on')||(typeof cur!=='undefined'&&cur!=='idle'&&cur!=='mini')||(typeof FLOW!=='undefined'&&FLOW.state&&FLOW.state!=='app');
let HINT=null,VR=0;/* controlador da dica e quantas dicas já rodaram nesta visita (a aba é redesenhada quando o XP muda) */

function slideHint(sl,k,o){
 const fill=sl.querySelector('.sl-fill'),txt=sl.querySelector('.sl-txt'),shine=sl.querySelector('.sl-txt i'),end=sl.querySelector('.sl-end');
 const MAXRUNS=3,FIRST=900,IDLE=[8000,14000];
 let timer=0,anims=[],io=null,inView=false,dead=false;
 const DUR=1500,DX=56,OV=-3;/* deslocamento da dica e passagem elástica na volta */
 const xs=[0,3,-2,0,DX,DX,OV,1,0],at=[0,.06,.12,.18,.55,.62,.84,.93,1];
 const ez=['ease-out','ease-in-out','ease-out','cubic-bezier(.65,0,.35,1)','linear','cubic-bezier(.33,0,.2,1)','ease-out','ease-out'];
 function clear(){clearTimeout(timer);timer=0}
 function stop(){const x=now();anims.forEach(a=>a.cancel());anims=[];sl.classList.remove('hinting');return x}
 function now(){/* posição atual do botão durante a dica (para o dedo agarrar dali) */
  if(!anims.length)return 0;const t=getComputedStyle(k).translate;const v=parseFloat(t)||0;return Math.max(0,v)}
 function play(){
  if(dead)return false;if(typeof view!=='undefined'&&view!=='des'){destroy();return false}
  if(calm()||busy()||document.hidden||!inView||sl.classList.contains('done')||sl.classList.contains('drag'))return false;
  stop();VR++;sl.classList.add('hinting');const W=sl.clientWidth,base=56;
  const kf=(fn)=>xs.map((x,i)=>Object.assign(fn(x),{offset:at[i]},i<ez.length?{easing:ez[i]}:{}));
  anims.push(k.animate(kf(x=>({translate:x+'px 0'})),{duration:DUR}));
  anims.push(fill.animate(kf(x=>({clipPath:`inset(0 ${Math.max(0,W-base-Math.max(0,x))}px 0 0 round 99px)`})),{duration:DUR}));
  anims.push(txt.animate(kf(x=>({translate:Math.max(0,x)*0.11+'px 0',opacity:1-Math.max(0,x)/DX*0.35})),{duration:DUR}));
  if(shine)anims.push(shine.animate([{backgroundPosition:'100% 0'},{backgroundPosition:'-100% 0'}],{duration:1100,delay:250,easing:'ease-in-out'}));
  if(end)[...end.children].forEach((c,i)=>anims.push(c.animate([{opacity:.28},{opacity:.95,offset:.5},{opacity:.28}],{duration:520,delay:620+i*90,easing:'ease-in-out'})));
  const last=anims[0];last.onfinish=()=>{if(anims[0]===last){anims=[];sl.classList.remove('hinting')}};
  return true}
 const gap=()=>IDLE[Math.min(Math.max(VR,1)-1,IDLE.length-1)];
 function arm(ms){clear();if(dead||VR>=MAXRUNS)return;timer=setTimeout(()=>{if(play())arm(gap()+DUR);else arm(3000)},ms)}
 /* qualquer interação na tela reinicia a contagem de inatividade */
 const poke=()=>{if(!dead)arm(VR>0?gap():IDLE[0])};/* tocou antes da 1ª dica: ela espera a pessoa ficar parada */
 const scr=document.getElementById('sc'),root=document.getElementById('v-des');
 ['pointerdown','keydown','wheel'].forEach(ev=>root&&root.addEventListener(ev,poke,{passive:true}));
 /* rolar só conta como atividade depois da 1ª dica (abrir a aba rola até o topo; antes disso a dica só espera o slider aparecer) */
 const onScroll=()=>{if(VR>0)poke()};
 if(scr)scr.addEventListener('scroll',onScroll,{passive:true});
 if('IntersectionObserver' in window){io=new IntersectionObserver(es=>{inView=es[es.length-1].intersectionRatio>=.6},{threshold:[0,.6,1]});io.observe(sl)}else inView=true;
 /* primeira dica: ao abrir (quem já deslizou alguma vez só a vê se ficar parado) */
 if(VR>0)arm(gap());else if(o&&o.first===false){VR=1;arm(IDLE[0])}else arm(FIRST);
 function destroy(){dead=true;clear();stop();if(io)io.disconnect();['pointerdown','keydown','wheel'].forEach(ev=>root&&root.removeEventListener(ev,poke));if(scr)scr.removeEventListener('scroll',onScroll)}
 /* por que a dica não roda agora (para diagnóstico e testes) */
 const why=()=>[dead&&'encerrada',calm()&&'movimento reduzido',busy()&&'ilha/modal/tutorial',document.hidden&&'aba oculta',!inView&&'fora da tela',sl.classList.contains('done')&&'concluído',sl.classList.contains('drag')&&'arrastando'].filter(Boolean);
 return {play,stop,destroy,get why(){return why()},get runs(){return VR},get pending(){return !!timer},get active(){return anims.length>0}}}

function wireSlide(){const sl=$('#dh-sl'),k=$('#dh-k');if(HINT){HINT.destroy();HINT=null}
 if(typeof view!=='undefined'&&view!=='des')VR=0;/* go() desenha a aba antes de trocar a view: é uma visita nova */if(!sl||!k)return;
 let d=null,done=false,ready=false;const max=()=>sl.clientWidth-k.offsetWidth-8;
 const set=x=>{const p=Math.min(1,Math.max(0,x/max()));sl.style.setProperty('--x',x+'px');sl.style.setProperty('--p',p.toFixed(3));
  const r=p>.82;if(r!==ready){ready=r;sl.classList.toggle('ready',r);if(r&&S.set&&S.set.haptic&&navigator.vibrate)try{navigator.vibrate(8)}catch(_){}}};
 const start=()=>{if(done)return;done=true;if(HINT)HINT.destroy();sl.classList.remove('drag');sl.classList.add('done');set(max());k.innerHTML=ic('check','ic');FX.play&&FX.play('tap');
  try{localStorage.setItem(LEARN,'1')}catch(_){}
  setTimeout(()=>gameScreen(SEL),calm()?0:260)};
 /* volta com mola leve (pequena passagem antes de assentar) */
 const back=x=>{sl.classList.remove('drag');if(calm()){set(0);return}const t0=performance.now(),from=x,sp=t=>1-Math.pow(1-t,3)*(1-2.2*t*(1-t));
  const step=now=>{const t=Math.min(1,(now-t0)/420);set(Math.max(0,from*(1-sp(t))));if(t<1&&!d&&!done)requestAnimationFrame(step)};requestAnimationFrame(step)};
 k.addEventListener('pointerdown',e=>{if(done)return;const x0=HINT?HINT.stop():0;set(x0);/* agarra a dica onde ela estiver */
  d={x0:e.clientX-x0,x:x0,moved:false};sl.classList.add('drag');try{k.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
 k.addEventListener('pointermove',e=>{if(!d)return;const x=Math.max(0,Math.min(max(),e.clientX-d.x0));if(Math.abs(x-d.x)>4||x>4)d.moved=true;d.x=x;set(x);if(x>=max()-2){d=null;start()}});
 const end=()=>{if(!d)return;const x=d.x,m=d.moved;d=null;if(x>max()*.82){start();return}back(x);
  if(!m&&HINT)setTimeout(()=>HINT&&HINT.play(),120)};/* toque sem arrastar: mostra o gesto */
 k.addEventListener('pointerup',end);k.addEventListener('pointercancel',end);
 /* teclado e leitores de tela: Enter/Espaço iniciam direto */
 k.addEventListener('click',e=>{if(e.detail===0)start()});
 k.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();start()}});
 HINT=slideHint(sl,k,{first:!learned()})}
window.SapSlide={get hint(){return HINT}};

/* ---------- mini prévias: animam uma vez ao aparecer, e de novo ao passar o mouse ou tocar ---------- */
let io=null;
function replay(c){if(calm())return;c.classList.remove('pv');void c.offsetWidth;c.classList.add('pv')}
function watchPreviews(){const cs=document.querySelectorAll('#v-des .mc');
 if('IntersectionObserver' in window){if(io)io.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){replay(e.target);io.unobserve(e.target)}}),{threshold:.6});cs.forEach(c=>io.observe(c))}
 cs.forEach(c=>{c.addEventListener('pointerenter',()=>replay(c));c.addEventListener('focus',()=>replay(c))})}

/* substitui a renderização da aba (a barra inferior do app não muda) */
rDes=render;RV.des=render;
if(typeof gameScreen==='function'){const _gs=gameScreen;gameScreen=function(k){if(GM.some(g=>g[0]===k)){S.lastGame=k;try{save()}catch(_){}}return _gs.apply(this,arguments)}}
/* sair da aba desliga a dica */
if(typeof show==='function'){const _sh=show;show=function(k){if(k!=='des'&&HINT){HINT.destroy();HINT=null}return _sh.apply(this,arguments)}}
window.SapMissoes={render,get sel(){return SEL},start:()=>gameScreen(SEL)};
})();
