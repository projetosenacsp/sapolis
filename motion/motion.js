/* =========================================================
   SApólis · motion.js: toque com mola e reação dos ícones da barra
   Usa a propriedade CSS "scale" (separada de "transform"), então não briga
   com posições e rotações que os componentes já usam.
   ========================================================= */
(function(){
'use strict';
const css=getComputedStyle(document.documentElement);
const SPRING=(css.getPropertyValue('--spring')||'').trim()||'cubic-bezier(.3,1.25,.55,1)';
/* mola mais viva só para a volta do toque (8% de passagem sobre uma compressão pequena) */
const TAP='linear(0, 0.0595, 0.2008, 0.3781, 0.5583, 0.7204, 0.8534, 0.9532, 1.0212, 1.0616, 1.0802, 1.0831, 1.0757, 1.0627, 1.0476, 1.0328, 1.0199, 1.0096, 1.002, 0.9971, 0.9942, 0.9931, 0.9932, 0.994, 0.9951, 0.9964, 0.9976, 1)';
const ok=e=>{try{return CSS.supports('animation-timing-function',e)}catch(_){return false}};
const TAPE=ok(TAP)?TAP:SPRING;
const calm=()=>{try{return FX.calm()}catch(e){return document.documentElement.classList.contains('rm')}};

/* o que recebe toque com mola (componentes com retorno próprio ficam de fora) */
const SEL='button,.press,[role=button],[role=tab],[role=radio],[role=checkbox],a.btn';
const SKIP='.lx-pc,.lx-opt,.lx-node,.lx-ev,.lx-ev *,.lx-slot,.lx-rg,.nb,input,textarea,select,[data-nopress]';
let cur=null;
const amount=el=>{const r=el.getBoundingClientRect(),a=r.width*r.height;return a>60000?.985:a>14000?.97:a>2500?.955:.9};

function down(e){if(calm()||e.button>0)return;let el=e.target.closest(SEL);if(!el||el.disabled||el.closest(SKIP)||el.matches(SKIP))return;
 /* carrossel principal: o botão cobre o cartão inteiro, então quem comprime é o cartão */
 const hc=el.closest('.hc-card');if(hc)el=hc;
 release();const s=amount(el);el.getAnimations&&el.getAnimations().forEach(a=>{if(a.id=='m-press'||a.id=='m-rel')a.cancel()});
 const an=el.animate([{scale:1},{scale:s}],{duration:120,easing:'cubic-bezier(.2,0,0,1)',fill:'forwards'});an.id='m-press';cur={el,an,s}}
function release(){if(!cur)return;const {el,an,s}=cur;cur=null;const now=+(getComputedStyle(el).scale)||s;
 const r=el.animate([{scale:now},{scale:1}],{duration:320,easing:TAPE});r.id='m-rel';an.cancel()}
document.addEventListener('pointerdown',down,{passive:true});
['pointerup','pointercancel','dragstart'].forEach(ev=>document.addEventListener(ev,release,{passive:true}));
document.addEventListener('pointermove',e=>{if(cur&&!cur.el.contains(document.elementFromPoint(e.clientX,e.clientY)))release()},{passive:true});
/* teclado: pequeno pulso ao ativar com Enter/Espaço */
document.addEventListener('keydown',e=>{if(calm()||(e.key!=='Enter'&&e.key!==' '))return;const el=e.target.closest&&e.target.closest(SEL);if(!el||el.closest(SKIP))return;
 el.animate([{scale:1},{scale:amount(el)},{scale:1}],{duration:260,easing:'ease-out'})});

/* ícone da barra inferior: "salta" de leve ao ser selecionado */
const nav=document.getElementById('nav');
if(nav&&window.MutationObserver)new MutationObserver(ms=>{if(calm())return;ms.forEach(m=>{const b=m.target;if(m.attributeName=='aria-current'&&b.getAttribute('aria-current')=='page'){const svg=b.querySelector('svg');if(svg)svg.animate([{scale:.82},{scale:1}],{duration:380,easing:TAPE})}})}).observe(nav,{subtree:true,attributes:true,attributeFilter:['aria-current']});

/* =========================================================
   Etapa B · transições de tela
   1) cartão que abre uma tela interna "cresce" até ela (recorte que se expande a partir do cartão);
   2) abas deslizam no sentido da navegação; voltar de uma tela interna desliza da esquerda.
   Só recorte (clip-path), translate e opacidade. Desligado com movimento reduzido.
   ========================================================= */
const SOFT=(css.getPropertyValue('--spring-soft')||'').trim()||'cubic-bezier(.22,1,.36,1)';
const CARD_A=new Set(['route','les','game','lxopen','rg','path','lab','lsedit']);
let lastCard=null;
/* fase de captura: mede o cartão ANTES de a ação trocar a tela */
document.addEventListener('click',e=>{const el=e.target.closest&&e.target.closest('[data-a]');if(!el||!CARD_A.has(el.dataset.a))return;
 const box=el.closest('.hc-card')||el,r=box.getBoundingClientRect();if(r.width<120||r.height<60){lastCard=null;return}// botões pequenos não "crescem"
 lastCard={r,rad:parseFloat(getComputedStyle(box).borderTopLeftRadius)||20,t:performance.now()}},true);
function expand(el,c){const b=el.getBoundingClientRect();if(!b.width)return;el.style.animation='none';
 const t=Math.max(0,c.r.top-b.top),l=Math.max(0,c.r.left-b.left),r=Math.max(0,b.right-c.r.right),bo=Math.max(0,b.bottom-c.r.bottom);
 el.animate([{clipPath:`inset(${t}px ${r}px ${bo}px ${l}px round ${c.rad}px)`},{clipPath:'inset(0px 0px 0px 0px round 0px)'}],{duration:380,easing:SOFT});
 [...el.children].forEach((ch,i)=>ch.animate([{opacity:0,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:240,delay:120+Math.min(i,6)*25,easing:'ease-out',fill:'backwards'}))}
function slide(el,dir){el.style.animation='none';el.animate([{opacity:0,translate:`${dir*18}px 0`},{opacity:1,translate:'0 0'}],{duration:280,easing:SOFT})}
if(typeof show==='function'){const _show=show;
 show=function(k){const from=typeof view!=='undefined'?view:null;_show(k);const c=lastCard;lastCard=null;if(calm())return;
  const el=document.getElementById('v-'+k);if(!el)return;const deep=k==='in'||k==='les';
  if(deep&&c&&performance.now()-c.t<700){expand(el,c);return}
  if(typeof NI==='undefined'||NI[k]===undefined||from===k)return;
  if(NI[from]!==undefined)slide(el,NI[k]>NI[from]?1:-1);else if(from==='in'||from==='les')slide(el,-1)}}

window.SapMotion={amount,SPRING,TAP:TAPE,SOFT};
})();
