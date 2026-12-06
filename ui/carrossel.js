/* =========================================================
   SApólis · Carrossel principal do Explorar (03/12/2026)
   - Cartão 1: o destaque da Lumiri (estático no HTML, mensagem manuscrita).
   - Demais cartões: só conteúdo que já existe na plataforma, com dados reais
     do estudante (rota e progresso, missão do Lab marcada como demonstração,
     SApólis Vision, Desafio relâmpago). Nada de notícias ou prêmios fictícios.
   - 05/12/2026: motor próprio (ver docs/design-system/carousel-motion.md):
     circular, 3 cartões visíveis, arrasto 1:1 com mola, avanço automático só
     com o estudante parado (8 s; 15 s após interagir) e botão de pausa.
   - Respeita movimento reduzido (FX.calm / prefers-reduced-motion).
   ========================================================= */
(function(){
'use strict';
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const calm=()=>{try{return FX.calm()}catch(e){return matchMedia('(prefers-reduced-motion: reduce)').matches}};

/* ---------- conteúdo: escolhido a partir do estado real ---------- */
function slides(){
 const out=[];
 /* rota: a que está em andamento; senão, a priorizada nas preferências; senão, a menos avançada */
 const all=ORDER.map(k=>RM[k]).filter(Boolean);
 const going=all.filter(r=>prog(r)>0&&prog(r)<100).sort((a,b)=>prog(b)-prog(a))[0];
 const pref=((S.ob&&S.ob.subj)||[]).map(k=>RM[k]).find(r=>r&&prog(r)<100);
 const low=all.filter(r=>prog(r)<100).sort((a,b)=>prog(a)-prog(b))[0];
 const r=going||pref||low;
 if(r){const p=prog(r);out.push({k:'rota',img:areaImg(r.id),pos:'50% 30%',tag:going?'Continue sua jornada':'Recomendada para você',ic:r.ic||'pin',
  t:r.n,d:place(r)+(going?'':' · comece pela lição'),p:p>0?p:null,cta:cta(r),at:`data-a="route" data-r="${esc(r.id)}"`})}
 /* Laboratório de Missões: missão demonstrativa que já existe no Lab */
 const L=window.SapLab&&SapLab.DEMO;
 if(L){const st=((S.lab||{}).p||{})[L.id]||null,n=(L.etapas||[]).length||1,done=st&&st.done,pc=done?100:st?Math.round((st.i||0)/(n+1)*100):0;/* mesma regra do Lab (pctOf) */
  out.push({k:'lab',img:`capas/areas/${({hist:'historia',geo:'geografia',mat:'matematica',bio:'biologia',fis:'fisica',qui:'quimica',por:'portugues',red:'redacao'})[L.area]||'historia'}.webp`,pos:'50% 40%',
   tag:'Laboratório de Missões · demonstração',ic:'star',t:L.titulo,d:'Missão em etapas na Comunidade.',p:pc>0?pc:null,
   cta:done?'Rever missão':pc>0?'Continuar missão':'Começar missão',at:`data-a="hcgo" data-k="lab" data-m="${esc(L.id)}"`})}
 /* SApólis Vision */
 out.push({k:'vis',tag:'SApólis Vision',ic:'scan',t:'Descubra São Paulo',d:'Encontre um lugar no mapa e transforme a cidade em aula.',cta:'Abrir o mapa',ctaIc:'map',at:'data-a="vmap"'});
 /* Desafio relâmpago (minijogo existente) */
 const relN=typeof REL!=='undefined'?REL.filter((_,i)=>S.done['g:rel'+i]).length:0;
 out.push({k:'rel',img:'capas/jogo-rel.jpg',pos:'88% 50%',tag:'Missões pela Cidade',ic:'bolt',t:'Desafio relâmpago',d:'3 questões rápidas'+(relN?` · ${relN}/${REL.length} rodadas`:''),p:relN&&relN<REL.length?Math.round(relN/REL.length*100):null,cta:'Jogar agora',at:'data-a="game" data-g="rel"'});
 return out}

function card(s,i,n){
 const vis=s.k=='vis';
 return `<article class="hc-card${vis?' hc-vis':''}" data-k="${s.k}" aria-roledescription="destaque" aria-label="${i+1} de ${n}: ${esc(s.t)}">
  ${vis?(typeof TSKY=='string'?TSKY:'')+`<span class="hc-lume" aria-hidden="true">${typeof lume=='function'?lume('happy','h-[96px] w-[78px]',true):''}</span>`:`<img class="hc-img" src="${s.img}" alt="" decoding="async" draggable="false" style="object-position:${s.pos||'50% 50%'}">`}
  <span class="hc-shade" aria-hidden="true"></span>
  <span class="hc-tag"><span aria-hidden="true">${ic(s.ic,'ic')}</span><b>${esc(s.tag)}</b></span>
  <div class="hc-body"><h3 class="hc-t">${esc(s.t)}</h3><p class="hc-d">${esc(s.d)}</p>
   ${s.p!=null?`<div class="hc-p"><span class="seg" aria-hidden="true"><i style="width:${s.p}%"></i></span><span class="tn">${s.p}%</span></div>`:''}
   <button class="hc-cta press" ${s.at}>${esc(s.cta)}${ic(s.ctaIc||'arrow','ic')}</button></div></article>`}

/* ---------- montagem ---------- */
/* Motor (05/12/2026): cada cartão existe uma vez no DOM e é posicionado pela distância
   até o centro (d). Circular: sempre há prévia dos dois lados, sem duplicar conteúdo.
   Uma posição contínua (pos, em "cartões") alimenta tudo: posição, escala, profundidade
   e o indicador, sem animações paralelas. */
const SIDE=.94,GAP=10,AUTO=8000,PAUSE=15000;
let n=0,pos=0,vel=0,target=0,idx=0,cards=[],track=null,dots=null,thumb=null,step=1,W=0;
let anim=0,last=0,K=0,C=0,g=null,swallowT=0,ro=null;
const mod=(x,m)=>((x%m)+m)%m;
const wrap=x=>mod(x+n/2,n)-n/2;

function build(){
 track=$('#hctrack');dots=$('#hcdots');if(!track)return;
 track.querySelectorAll('.hc-card:not(.hc-lumi)').forEach(e=>e.remove());
 const S2=slides();n=S2.length+1;
 track.insertAdjacentHTML('beforeend',S2.map((s,i)=>card(s,i+1,n)).join(''));
 const lumi=track.querySelector('.hc-lumi');if(lumi)lumi.setAttribute('aria-label',`1 de ${n}: Boas-vindas da Lumiri`);
 cards=[...track.querySelectorAll('.hc-card')];
 cards.forEach(c=>{c.setAttribute('role','group');if(!c.querySelector(':scope>.hc-dim'))c.insertAdjacentHTML('beforeend','<span class="hc-dim" aria-hidden="true"></span>')});
 dots.innerHTML=cards.map((c,i)=>`<button class="hc-dot" data-i="${i}" aria-label="Ir para o destaque ${i+1} de ${n}"></button>`).join('')+'<span class="hc-th" aria-hidden="true"></span>';
 thumb=dots.querySelector('.hc-th');
 stop();idx=Math.min(idx,n-1);pos=target=idx;vel=0;measure();render();state();pp()}

function measure(){if(!track||!cards.length)return;W=cards[0].offsetWidth||track.clientWidth-72;
 step=W*(1+SIDE)/2+GAP;track.style.height=Math.round(W*1.16+40)+'px'}

/* desenha a partir de pos: só transform e opacity, escritos direto em cada cartão */
function render(){if(!cards.length)return;const still=calm();
 cards.forEach((c,i)=>{const d=n>2?wrap(i-pos):i-pos,a=Math.min(1,Math.abs(d)),s=still?1:1-(1-SIDE)*a;
  c.style.transform=`translate3d(${(d*step).toFixed(2)}px,0,0) scale(${s.toFixed(4)})`;
  c.style.zIndex=String(10-Math.round(Math.abs(d)*2));c.style.visibility=Math.abs(d)>1.6?'hidden':'';
  const dm=c.querySelector(':scope>.hc-dim');if(dm)dm.style.opacity=(a*.42).toFixed(3)});
 if(thumb){let p=mod(pos,n);if(p>n-1)p=p-(n-1)<.5?n-1:0;thumb.style.transform=`translate3d(${(p*14-7).toFixed(2)}px,0,0)`}}

/* estado acessível do cartão ativo (só ao estabilizar) */
function state(){const was=idx;idx=mod(Math.round(target),n);
 cards.forEach((c,i)=>{const on=i==idx;c.classList.toggle('on',on);c.setAttribute('aria-hidden',String(!on));
  c.querySelectorAll('button,a,[tabindex]').forEach(b=>{if(on)b.removeAttribute('tabindex');else b.setAttribute('tabindex','-1')})});
 [...dots.querySelectorAll('.hc-dot')].forEach((d,i)=>d.setAttribute('aria-current',i==idx?'true':'false'));
 return was!==idx}

/* ---------- mola amortecida (integrada em JS: parte do valor e da velocidade atuais, interrompível) ---------- */
function springTo(t,o){o=o||{};target=t;if(o.v!=null)vel=o.v;const w=2*Math.PI/(o.resp||.42),z=o.zeta||1;K=w*w;C=2*z*w;
 if(o.instant||calm()){stop();pos=target;vel=0;render();settle(o);return}
 if(!anim){last=performance.now();anim=requestAnimationFrame(tick)}}
function tick(now){const dt=Math.min(.034,Math.max(0,(now-last)/1000));last=now;
 for(let k=0;k<4;k++){const h=dt/4,acc=-K*(pos-target)-C*vel;vel+=acc*h;pos+=vel*h}
 render();
 if(Math.abs(pos-target)<.0008&&Math.abs(vel)<.01){anim=0;pos=target;vel=0;render();settle();return}
 anim=requestAnimationFrame(tick)}
function stop(){if(anim){cancelAnimationFrame(anim);anim=0}}
let lastSettled=-1;
function settle(o){const p=mod(Math.round(target),n);pos=target=p;render();const ch=state();
 if(ch||lastSettled!==idx){lastSettled=idx;enter(cards[idx]);if(o&&o.say)say()}
 schedule()}

/* microinteração: o cartão que assume o centro apresenta título e Lumiri, uma vez (sem laços) */
function enter(c){if(!c||calm())return;const els=[c.querySelector('.hc-tag'),c.querySelector('.hc-t'),c.querySelector('.hc-d'),c.querySelector('.hc-lume')].filter(Boolean);
 els.forEach((e,i)=>e.animate([{opacity:.4,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:300,delay:[0,40,70,90][i]||90,easing:'cubic-bezier(.23,1,.32,1)',fill:'backwards'}))}

/* anúncio para leitor de tela só em navegação manual (nunca no avanço automático) */
function say(){const st=$('#hcstat');if(st&&cards[idx])st.textContent='Destaque '+(cards[idx].getAttribute('aria-label')||'')}

/* navegação: pelo caminho mais curto do círculo */
function goTo(i,instant){if(!track||!n)return;interact();const dl=n>2?wrap(i-mod(Math.round(target),n)):i-target;springTo(Math.round(target)+dl,{instant,resp:.42,say:true})}
function nudge(dir,o){springTo(Math.round(target)+dir,Object.assign({resp:.42,say:true},o||{}))}

/* ---------- gestos: 1:1 durante o arrasto; ao soltar, mola com a velocidade do dedo ---------- */
function down(e){if(e.button>0||!n)return;const was=!!anim;swallowT=was?Infinity:0;if(anim){stop()}/* agarrar interrompe */
 g={id:e.pointerId,x:e.clientX,y:e.clientY,p:pos,axis:null,h:[{x:e.clientX,t:e.timeStamp}],was};interact()}
function move(e){if(!g||e.pointerId!==g.id)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;
 if(!g.axis){if(Math.max(Math.abs(dx),Math.abs(dy))<10)return;g.axis=Math.abs(dx)>Math.abs(dy)?'x':'y';
  if(g.axis==='y'){const w=g.was;g=null;if(w)springTo(Math.round(pos));return}/* a página rola na vertical */
  swallowT=Infinity;track.classList.add('drag');try{track.setPointerCapture(e.pointerId)}catch(_){}
  document.dispatchEvent(new Event('dragstart'))}/* solta a compressão do toque (motion.js) */
 pos=g.p-dx/step;render();g.h.push({x:e.clientX,t:e.timeStamp});while(g.h.length>2&&e.timeStamp-g.h[0].t>100)g.h.shift()}
function up(e){if(!g||(e&&e.pointerId!==g.id))return;const G=g;g=null;track.classList.remove('drag');
 /* o clique que o navegador gera logo depois de um gesto (ou de agarrar uma animação) é ignorado */
 if(swallowT===Infinity)swallowT=performance.now()+400;
 if(G.axis!=='x'){if(G.was)springTo(Math.round(pos));else schedule();return}
 const a=G.h[0],b=G.h[G.h.length-1],v=(b.t-a.t)>0?(b.x-a.x)/(b.t-a.t):0;/* px/ms */
 const base=Math.round(G.p),dx=b.x-G.x;let t=base;
 if(Math.abs(v)>.3)t=base+(v<0?1:-1);else if(Math.abs(dx)>step*.3)t=base+(dx<0?1:-1);
 const flick=Math.abs(v)>.3;springTo(t,{v:-v*1000/step,zeta:flick?.86:1,resp:.4,say:true})}

/* clique: um gesto ou uma animação em curso nunca vira clique; tocar num vizinho traz ele ao centro */
function clickGuard(e){if(performance.now()<swallowT){swallowT=0;e.preventDefault();e.stopPropagation();return}
 const c=e.target.closest('.hc-card');if(!c)return;const i=cards.indexOf(c);
 if(i!==idx){e.preventDefault();e.stopPropagation();goTo(i)}}

function key(e){swallowT=0;if(e.target!==track)return;let h=1;
 if(e.key==='ArrowRight'){goTo(idx+1)}else if(e.key==='ArrowLeft'){goTo(idx-1)}
 else if(e.key==='Home'){goTo(0)}else if(e.key==='End'){goTo(n-1)}else h=0;if(h)e.preventDefault()}

/* ---------- avanço automático: só com o estudante parado ---------- */
let autoT=0,quiet=0,paused=false,inView=true,hover=false,focusIn=false;
const busy=()=>!!document.querySelector('#modal.on')||(typeof FLOW!=='undefined'&&FLOW.state&&FLOW.state!=='app')||(typeof cur!=='undefined'&&cur!=='idle'&&cur!=='mini');
function blocked(){return paused||calm()||document.hidden||!inView||typeof view==='undefined'||view!=='exp'||!track||!track.offsetParent}
function schedule(){clearTimeout(autoT);autoT=0;if(blocked()||hover||focusIn||g||anim)return;
 autoT=setTimeout(auto,Math.max(AUTO,quiet-Date.now()))}
function auto(){autoT=0;if(blocked()||hover||focusIn||g||anim)return;
 if(busy()){autoT=setTimeout(auto,3000);return}/* modal, tutorial ou ilha aberta: espera */
 nudge(1,{resp:.52,say:false})}/* settle() agenda o próximo */
function interact(){quiet=Date.now()+PAUSE;clearTimeout(autoT);autoT=0}
function pp(){const b=$('#hcplay');if(!b)return;b.hidden=calm();b.setAttribute('aria-pressed',String(paused));
 b.setAttribute('aria-label',paused?'Retomar avanço automático dos destaques':'Pausar avanço automático dos destaques');
 b.innerHTML=`<svg class="ic" aria-hidden="true"><use href="#i-${paused?'play':'pause'}"/></svg>`}

function wire(){track=$('#hctrack');if(!track||track.dataset.hcon)return;track.dataset.hcon='1';
 const car=track.closest('.hcar');
 track.addEventListener('pointerdown',down);track.addEventListener('pointermove',move);
 track.addEventListener('pointerup',up);track.addEventListener('pointercancel',up);track.addEventListener('lostpointercapture',up);
 track.addEventListener('click',clickGuard,true);track.addEventListener('keydown',key);
 track.addEventListener('dragstart',e=>e.preventDefault());
 $('#hcdots').addEventListener('click',e=>{const b=e.target.closest('.hc-dot');if(b)goTo(+b.dataset.i)});
 $('#hcprev').addEventListener('click',()=>{interact();nudge(-1)});$('#hcnext').addEventListener('click',()=>{interact();nudge(1)});
 const pb=$('#hcplay');if(pb)pb.addEventListener('click',()=>{paused=!paused;pp();if(!paused){quiet=0}schedule()});
 if(car){car.addEventListener('focusin',()=>{focusIn=true;clearTimeout(autoT);autoT=0});
  car.addEventListener('focusout',e=>{if(!car.contains(e.relatedTarget)){focusIn=false;interact();schedule()}});
  if(matchMedia('(hover:hover) and (pointer:fine)').matches){car.addEventListener('pointerenter',()=>{hover=true;clearTimeout(autoT);autoT=0});car.addEventListener('pointerleave',()=>{hover=false;schedule()})}
  if('IntersectionObserver' in window)new IntersectionObserver(es=>{inView=es[es.length-1].isIntersecting;schedule()},{threshold:.5}).observe(car)}
 document.addEventListener('visibilitychange',schedule);
 if(window.ResizeObserver){ro=new ResizeObserver(()=>{measure();render()});ro.observe(track)}else window.addEventListener('resize',()=>{measure();render()})}

/* a aba do Explorar entra e sai de cena: o relógio acompanha */
if(typeof show==='function'){const _show=show;show=function(k){_show(k);if(k==='exp'){quiet=0;requestAnimationFrame(()=>{measure();render();schedule()})}else{clearTimeout(autoT);autoT=0}}}

/* ação: abrir a missão do Lab na Comunidade */
A.hcgo=b=>{if(b.dataset.k==='lab'){go('com');setTimeout(()=>{if(A.lxopen)A.lxopen({dataset:{m:b.dataset.m}})},60)}};

/* reconstrói junto com o Explorar (dados sempre atuais) */
const _r=RV.exp;RV.exp=function(){const v=_r.apply(this,arguments);wire();build();return v};
window.SapCarrossel={goTo,build,next:()=>{interact();nudge(1)},prev:()=>{interact();nudge(-1)},
 get index(){return n?mod(Math.round(target),n):0},get total(){return cards.length},get paused(){return paused},get pending(){return !!autoT},get moving(){return !!anim},
 _auto:auto,_state:()=>({hover,focusIn,inView,quiet,dragging:!!g})};
if(document.readyState!=='loading'){wire();build()}else document.addEventListener('DOMContentLoaded',()=>{wire();build()});
})();
