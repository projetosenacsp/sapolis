/* =========================================================
   SApólis · Carrossel principal do Explorar (03/12/2026)
   - Cartão 1: o destaque da Lumiri (estático no HTML, mensagem manuscrita).
   - Demais cartões: só conteúdo que já existe na plataforma, com dados reais
     do estudante (rota e progresso, missão do Lab marcada como demonstração,
     SApólis Vision, Desafio relâmpago). Nada de notícias ou prêmios fictícios.
   - Gestos: rolagem nativa com encaixe (celular); arrastar com o mouse,
     setas e teclado ← → (computador). Bordas elásticas no arraste do mouse.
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
let idx=0,cards=[],track=null,dots=null,raf=0,restore=0;
function build(){
 track=$('#hctrack');dots=$('#hcdots');if(!track)return;
 track.querySelectorAll('.hc-card:not(.hc-lumi)').forEach(e=>e.remove());
 const S2=slides(),n=S2.length+1;
 track.insertAdjacentHTML('beforeend',S2.map((s,i)=>card(s,i+1,n)).join(''));
 const lumi=track.querySelector('.hc-lumi');if(lumi)lumi.setAttribute('aria-label',`1 de ${n}: Boas-vindas da Lumiri`);
 cards=[...track.querySelectorAll('.hc-card')];
 dots.innerHTML=cards.map((c,i)=>`<button class="hc-dot" data-i="${i}" aria-label="Ir para o destaque ${i+1} de ${n}"></button>`).join('');
 idx=Math.min(idx,cards.length-1);
 cancelAnimationFrame(restore);restore=requestAnimationFrame(()=>{restore=0;track.scrollLeft=offsetOf(idx);paint()})}
const offsetOf=i=>{const c=cards[i];return c?c.offsetLeft-(track.clientWidth-c.offsetWidth)/2:0};

/* escala e foco conforme a posição de cada cartão */
function paint(){raf=0;if(!track||!cards.length)return;
 const mid=track.scrollLeft+track.clientWidth/2,step=cards[0].offsetWidth+10,still=calm();let best=0,bd=1e9;
 cards.forEach((c,i)=>{const d=Math.abs(c.offsetLeft+c.offsetWidth/2-mid);if(d<bd){bd=d;best=i}c.style.setProperty('--k',still?0:Math.min(1,d/step).toFixed(3))});
 if(best!==idx||!cards[idx].classList.contains('on')){idx=best;cards.forEach((c,i)=>{c.classList.toggle("on",i==idx)})}
 [...dots.children].forEach((d,i)=>d.setAttribute('aria-current',i==idx?'true':'false'));
 const pv=$('#hcprev'),nx=$('#hcnext');if(pv)pv.disabled=idx==0;if(nx)nx.disabled=idx==cards.length-1}
const onScroll=()=>{if(!raf)raf=requestAnimationFrame(paint)};

function goTo(i,instant){if(!track)return;if(restore){cancelAnimationFrame(restore);restore=0}i=Math.max(0,Math.min(cards.length-1,i));track.scrollTo({left:offsetOf(i),behavior:instant||calm()?'auto':'smooth'})}

/* ---------- arrastar com o mouse (o toque usa a rolagem nativa) ---------- */
let drag=null,moved=false;
function down(e){if(e.pointerType!=='mouse'||e.button!==0)return;drag={x:e.clientX,s:track.scrollLeft,t:performance.now(),v:0,lx:e.clientX,lt:performance.now(),over:0};moved=false}
function move(e){if(!drag)return;const dx=e.clientX-drag.x;if(!moved&&Math.abs(dx)<6)return;
 if(!moved){moved=true;track.classList.add('drag');try{track.setPointerCapture(e.pointerId)}catch(_){}}
 const want=drag.s-dx,max=track.scrollWidth-track.clientWidth,cl=Math.max(0,Math.min(max,want));track.scrollLeft=cl;
 /* borda elástica: além do limite, o trilho cede com resistência */
 drag.over=(cl-want)*.28;track.style.translate=calm()?'':`${drag.over}px 0`;
 const now=performance.now();drag.v=(e.clientX-drag.lx)/Math.max(1,now-drag.lt);drag.lx=e.clientX;drag.lt=now}
function up(){if(!drag)return;const d=drag;drag=null;if(!moved)return;track.classList.remove('drag');
 if(d.over&&!calm()){const sp=getComputedStyle(document.documentElement).getPropertyValue('--spring').trim()||'ease-out';
  track.animate([{translate:`${d.over}px 0`},{translate:'0 0'}],{duration:460,easing:sp});}
 track.style.translate='';
 /* inércia moderada: velocidade do gesto decide se avança um cartão */
 const dir=Math.abs(d.v)>.35?(d.v<0?1:-1):0;paint();goTo(dir?idx+dir:idx)}
function clickGuard(e){if(moved){e.preventDefault();e.stopPropagation();moved=false}}

function key(e){if(e.target!==track)return;
 if(e.key==='ArrowRight'){e.preventDefault();goTo(idx+1)}else if(e.key==='ArrowLeft'){e.preventDefault();goTo(idx-1)}
 else if(e.key==='Home'){e.preventDefault();goTo(0)}else if(e.key==='End'){e.preventDefault();goTo(cards.length-1)}}

function wire(){track=$('#hctrack');if(!track||track.dataset.hcon)return;track.dataset.hcon='1';
 track.addEventListener('scroll',onScroll,{passive:true});
 track.addEventListener('pointerdown',down);window.addEventListener('pointermove',move);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
 track.addEventListener('click',clickGuard,true);track.addEventListener('keydown',key);
 $('#hcdots').addEventListener('click',e=>{const b=e.target.closest('.hc-dot');if(b)goTo(+b.dataset.i)});
 $('#hcprev').addEventListener('click',()=>goTo(idx-1));$('#hcnext').addEventListener('click',()=>goTo(idx+1));
 window.addEventListener('resize',()=>{if(track.offsetParent)goTo(idx,true)})}

/* ação: abrir a missão do Lab na Comunidade */
A.hcgo=b=>{if(b.dataset.k==='lab'){go('com');setTimeout(()=>{if(A.lxopen)A.lxopen({dataset:{m:b.dataset.m}})},60)}};

/* reconstrói junto com o Explorar (dados sempre atuais) */
const _r=RV.exp;RV.exp=function(){const v=_r.apply(this,arguments);wire();build();return v};
window.SapCarrossel={goTo,get index(){return idx},get total(){return cards.length},build};
if(document.readyState!=='loading'){wire();build()}else document.addEventListener('DOMContentLoaded',()=>{wire();build()});
})();
