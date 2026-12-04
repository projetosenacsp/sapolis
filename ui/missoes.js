/* =========================================================
   SApólis · Missões pela Cidade com cara de jogo (03/12/2026)
   Ordem: título + temporizador → destaque com a Lumiri e "deslize para jogar"
   → barra de acesso rápido → cartões com mini prévia e play.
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

function hero(k){const g=GM.find(x=>x[0]===k),s=st(k),stIc=s.done?'check':s.going?'clock':'spark';
 return `<span class="dh-art" aria-hidden="true"><img src="capas/jogo-${k}.jpg" alt="" decoding="async" style="object-position:${GPOS[k]||'80% 50%'}"><span class="dh-pl">${ic('play','ic')}</span></span>
  <div class="dh-info"><p class="dh-t">${esc(g[1])}</p><p class="dh-m">${esc(g[2])}</p><span class="dh-st">${ic(stIc,'ic')}${esc(s.txt)}</span></div>`}

function render(){
 if(!SEL||!GM.some(g=>g[0]===SEL))SEL=pickDefault();
 const n=typeof nick==='function'?nick():'';
 $('#v-des').innerHTML=`<div class="ds-top"><div><h2 class="h2">Missões pela Cidade</h2><p class="ds-sub">Jogue, explore São Paulo e ganhe XP.</p></div></div>
 <div class="ds-timer"><div class="min-w-0 flex-1"><p class="text-[15px] font-bold">Temporizador</p><p class="mut text-[13px]">15 s por questão no Desafio Relâmpago</p></div><button data-a="timer" role="switch" aria-checked="${S.timer}" aria-label="Temporizador" class="sw"></button></div>
 <section class="dh" aria-labelledby="dh-h">
  <div class="dh-card">
   <span class="dh-lumi" aria-hidden="true">${lume('cheer','',true)}</span>
   <span class="dh-chip" id="dh-h">${ic('spark','h-3.5 w-3.5')}Lumiri apresenta</span>
   <p class="dh-say">${n?esc(n)+', escolha':'Escolha'} uma missão e descubra a cidade jogando.</p>
   <div class="dh-pick" id="dh-pick" aria-live="polite">${hero(SEL)}</div>
   <div class="sl" id="dh-sl"><span class="sl-fill" aria-hidden="true"></span><span class="sl-txt" aria-hidden="true"><i>Deslize para jogar</i></span>
    <button class="sl-k" id="dh-k" data-nopress aria-label="Iniciar ${esc(GM.find(g=>g[0]===SEL)[1])}: deslize para a direita ou pressione Enter">${ic('play','ic')}</button></div>
  </div>
 </section>
 <div class="qa-h"><h3>Acesso rápido</h3><span>Toque para ver a prévia</span></div>
 <div class="qa" role="group" aria-label="Escolher o jogo em destaque">${GM.map(g=>{const s=st(g[0]);return `<button class="qa-b" data-a="dsel" data-g="${g[0]}" aria-pressed="${g[0]===SEL}" aria-label="Mostrar ${esc(g[1])} no destaque"><span class="qa-i"><img src="capas/jogo-${g[0]}.jpg" alt="" decoding="async" style="object-position:${GPOS[g[0]]}">${s.done?`<span class="qa-ok">${ic('check','ic')}</span>`:''}</span><span class="qa-l">${SHORT[g[0]]}</span></button>`}).join('')}</div>
 <h3 class="mc-h">Todas as missões</h3>
 <div class="mt-3 grid gap-4">${GM.map(g=>{const k=g[0],s=st(k),dn=S.done['g:'+k]||(k=='puz'&&[0,1,2].some(i=>S.done['g:puz'+i]));
  return `<button data-a="game" data-g="${k}" class="gcard mc press" aria-label="${esc(g[1])}. ${esc(g[2])}. ${esc(s.txt)}. Jogar"><img src="capas/jogo-${k}.jpg" alt="" decoding="sync" style="object-position:${GPOS[k]}"><span class="gshade" aria-hidden="true"></span>
   <span class="mc-txt"><span class="mc-t">${esc(g[1])}</span><span class="mc-d">${esc(g[2])}</span></span>
   <span class="mc-row" aria-hidden="true"><span class="mp" title="Prévia">${MP[k]||''}</span>${gStat(k,dn)}</span>
   <span class="mc-play" aria-hidden="true">${ic('play','ic')}</span></button>`}).join('')}</div>`;
 wireSlide();watchPreviews()}

/* troca o jogo do destaque com uma transição curta */
A.dsel=b=>{const k=b.dataset.g;if(k===SEL)return;SEL=k;FX.tap&&FX.tap();
 document.querySelectorAll('#v-des .qa-b').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.g===k)));
 const p=$('#dh-pick');p.innerHTML=hero(k);
 const kb=$('#dh-k');if(kb)kb.setAttribute('aria-label',`Iniciar ${GM.find(g=>g[0]===k)[1]}: deslize para a direita ou pressione Enter`);
 if(!calm())p.animate([{opacity:0,translate:'14px 0',scale:.97},{opacity:1,translate:'0 0',scale:1}],{duration:320,easing:getComputedStyle(document.documentElement).getPropertyValue('--spring').trim()||'ease-out'})};

/* ---------- deslize para jogar ---------- */
function wireSlide(){const sl=$('#dh-sl'),k=$('#dh-k');if(!sl||!k)return;
 let d=null,done=false;const max=()=>sl.clientWidth-k.offsetWidth-8;
 const set=x=>{sl.style.setProperty('--x',x+'px');sl.style.setProperty('--p',(x/max()).toFixed(3))};
 const start=()=>{if(done)return;done=true;sl.classList.add('done');set(max());k.innerHTML=ic('check','ic');FX.play&&FX.play('tap');
  setTimeout(()=>gameScreen(SEL),calm()?0:260)};
 const back=x=>{if(calm()){set(0);return}const t0=performance.now(),from=x,sp=t=>1-Math.pow(1-t,3)*(1-2.2*t*(1-t));
  const step=now=>{const t=Math.min(1,(now-t0)/420);set(Math.max(0,from*(1-sp(t))));if(t<1&&!d&&!done)requestAnimationFrame(step)};requestAnimationFrame(step)};
 k.addEventListener('pointerdown',e=>{if(done)return;d={x0:e.clientX,x:0,moved:false};try{k.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
 k.addEventListener('pointermove',e=>{if(!d)return;const x=Math.max(0,Math.min(max(),e.clientX-d.x0));if(Math.abs(x)>4)d.moved=true;d.x=x;set(x);if(x>=max()-2){d=null;start()}});
 const end=()=>{if(!d)return;const x=d.x,m=d.moved;d=null;if(x>max()*.82){start();return}back(x);
  if(!m&&!calm()){sl.classList.remove('hint');void sl.offsetWidth;sl.classList.add('hint')}};// toque sem arrastar: mostra o gesto
 k.addEventListener('pointerup',end);k.addEventListener('pointercancel',end);
 /* teclado e leitores de tela: Enter/Espaço iniciam direto */
 k.addEventListener('click',e=>{if(e.detail===0)start()});
 k.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();start()}})}

/* ---------- mini prévias: animam uma vez ao aparecer, e de novo ao passar o mouse ou tocar ---------- */
let io=null;
function replay(c){if(calm())return;c.classList.remove('pv');void c.offsetWidth;c.classList.add('pv')}
function watchPreviews(){const cs=document.querySelectorAll('#v-des .mc');
 if('IntersectionObserver' in window){if(io)io.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){replay(e.target);io.unobserve(e.target)}}),{threshold:.6});cs.forEach(c=>io.observe(c))}
 cs.forEach(c=>{c.addEventListener('pointerenter',()=>replay(c));c.addEventListener('focus',()=>replay(c))})}

/* substitui a renderização da aba (a barra inferior do app não muda) */
rDes=render;RV.des=render;
window.SapMissoes={render,get sel(){return SEL},start:()=>gameScreen(SEL)};
})();
