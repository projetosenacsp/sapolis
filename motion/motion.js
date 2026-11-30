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

function down(e){if(calm()||e.button>0)return;const el=e.target.closest(SEL);if(!el||el.disabled||el.closest(SKIP)||el.matches(SKIP))return;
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

window.SapMotion={amount,SPRING,TAP:TAPE};
})();
