/* =========================================================
   SApólis · Refinamento de design e movimento (05/12/2026)
   1) topo integrado: a faixa sólida atrás da ilha aparece quando a tela rola;
   2) XP: os números da página contam no mesmo ritmo da ilha (620 ms, mesma curva do audio/sons.js).
   Para reverter, remova o <script> e o <link> de "polish".
   ========================================================= */
(function(){
'use strict';
const calm=()=>{try{return FX.calm()}catch(e){return document.documentElement.classList.contains('rm')}};

/* ---------- 1. faixa do topo ---------- */
const top=document.getElementById('top'),sc=document.getElementById('sc');
const band=()=>{if(top&&sc)top.classList.toggle('scrolled',sc.scrollTop>8)};
if(sc)sc.addEventListener('scroll',band,{passive:true});
if(typeof show==='function'){const _show=show;show=function(k){_show(k);band()}}
band();

/* ---------- 2. XP da página conta junto com a ilha ---------- */
if(typeof award==='function'){const _award=award;
 award=function(id,xp,label){const from=S.xp,r=_award.apply(this,arguments);if(r&&S.xp>from&&!calm())count(from,S.xp);return r}}
function count(a,b){const els=[...document.querySelectorAll('.xpv')];if(!els.length)return;
 const t0=performance.now(),D=620;els.forEach(e=>{e.classList.add('counting');e.textContent=a});
 const tick=now=>{const k=Math.min(1,(now-t0)/D),e=1-Math.pow(1-k,3);
  if(k<1){const v=Math.round(a+(b-a)*e);els.forEach(el=>el.textContent=v);requestAnimationFrame(tick)}
  else els.forEach(el=>{el.textContent=S.xp;el.classList.remove('counting')})};
 requestAnimationFrame(tick)}

window.SapPolish={band,count};
})();
