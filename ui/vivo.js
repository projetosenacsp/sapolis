/* =========================================================
   SApólis · Interface viva (03/12/2026)
   - "Missões e desafios" do Explorar vira um carrossel compacto com os
     5 minijogos reais e o estado de cada um (disponível, em andamento, concluído).
   - Ilha: número discreto quando há mais de um aviso novo.
   ========================================================= */
(function(){
'use strict';
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* estado real de cada minijogo (mesma regra da aba Desafios) */
function gState(k){
 if(k==='puz'||k==='rel'){const t=k==='puz'?3:REL.length,n=k==='puz'?[0,1,2].filter(i=>S.done['g:puz'+i]).length:REL.filter((_,i)=>S.done['g:rel'+i]).length;
  return n>=t?{s:'done',txt:'Concluído'}:n>0?{s:'going',txt:`${n}/${t}`,p:Math.round(n/t*100),lbl:`${n} de ${t} ${k==='puz'?'lugares':'rodadas'}`}:{s:'open',txt:'Disponível'}}
 return S.done['g:'+k]?{s:'done',txt:'Concluído'}:{s:'open',txt:'Disponível'}}

function rail(){const el=document.getElementById('mrail');if(!el||typeof GM==='undefined')return;
 el.innerHTML=GM.map(g=>{const k=g[0],st=gState(k),icn=st.s==='done'?'check':st.s==='going'?'clock':'play';
  const lab=`${g[1]}: ${st.lbl||st.txt}`;
  return `<button data-a="game" data-g="${k}" class="mr-card press is-${st.s}" aria-label="${esc(lab)}"><span class="mr-art"><img src="capas/jogo-${k}.jpg" alt="" decoding="async" style="object-position:${(typeof GPOS!=='undefined'&&GPOS[k])||'80% 50%'}"></span><span class="mr-t">${esc(g[1])}</span><span class="mr-s" aria-hidden="true">${ic(icn,'ic')}${st.s==='going'?`<span class="seg"><i style="width:${st.p}%"></i></span>`:''}<span>${st.txt}</span></span></button>`}).join('')
  +`<button data-a="nav" data-k="des" class="mr-card mr-more press"><span class="mr-go" aria-hidden="true">${ic('arrow','ic')}</span><span class="text-[13px] font-semibold">Ver todas as missões</span></button>`}

/* ---------- São Paulo em Movimento: cartões horizontais (texto à esquerda, ilustração à direita) ----------
   Ilustrações vetoriais próprias e estilizadas de cada lugar (não são fotos nem reproduções fiéis). */
const SPART=[
 /* Pateo do Collegio: fachada colonial branca com frontão e torre sineira */
 `<svg viewBox="0 0 118 142" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="spg0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C4B5FD"/><stop offset="1" stop-color="#6D3FD0"/></linearGradient></defs><rect width="118" height="142" fill="url(#spg0)"/><circle cx="92" cy="30" r="12" fill="#FDE68A" opacity=".9"/><rect x="0" y="118" width="118" height="24" fill="#3A1C78"/><rect x="74" y="44" width="22" height="76" fill="#F5F3FF"/><path d="M72 46 L85 30 L98 46Z" fill="#EDE9FE"/><rect x="80" y="52" width="10" height="14" rx="5" fill="#4C1D95"/><rect x="18" y="66" width="60" height="54" fill="#FFFFFF"/><path d="M14 68 L48 44 L82 68Z" fill="#F5F3FF"/><circle cx="48" cy="58" r="4" fill="#C4B5FD"/><path d="M40 120 V100 a8 8 0 0 1 16 0 V120Z" fill="#4C1D95"/><rect x="25" y="80" width="9" height="13" rx="2" fill="#7C3AED"/><rect x="62" y="80" width="9" height="13" rx="2" fill="#7C3AED"/></svg>`,
 /* Mercado Municipal: galpão com grandes vitrais em arco e torre central */
 `<svg viewBox="0 0 118 142" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="spg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBCFE8"/><stop offset="1" stop-color="#8B5CF6"/></linearGradient></defs><rect width="118" height="142" fill="url(#spg1)"/><rect x="0" y="120" width="118" height="22" fill="#3A1C78"/><rect x="51" y="34" width="16" height="30" fill="#F5F3FF"/><path d="M49 36 a10 10 0 0 1 20 0Z" fill="#FDE68A"/><rect x="10" y="60" width="98" height="60" rx="3" fill="#FFF7ED"/><rect x="10" y="56" width="98" height="8" fill="#EDE9FE"/><g><path d="M20 112 V88 a12 12 0 0 1 24 0 V112Z" fill="#7C3AED"/><path d="M47 112 V84 a12 14 0 0 1 24 0 V112Z" fill="#DB2777"/><path d="M74 112 V88 a12 12 0 0 1 24 0 V112Z" fill="#2563EB"/></g><g stroke="#FFF7ED" stroke-width="1.6"><line x1="32" y1="80" x2="32" y2="112"/><line x1="59" y1="74" x2="59" y2="112"/><line x1="86" y1="80" x2="86" y2="112"/><line x1="20" y1="98" x2="98" y2="98"/></g></svg>`,
 /* Avenida Paulista: torres da avenida e um museu suspenso sobre pilares vermelhos */
 `<svg viewBox="0 0 118 142" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="spg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A5B4FC"/><stop offset="1" stop-color="#4C1D95"/></linearGradient></defs><rect width="118" height="142" fill="url(#spg2)"/><g fill="#2E1065" opacity=".55"><rect x="6" y="34" width="18" height="90"/><rect x="28" y="20" width="16" height="104"/><rect x="48" y="40" width="14" height="84"/><rect x="66" y="14" width="20" height="110"/><rect x="90" y="30" width="22" height="94"/></g><g fill="#C4B5FD" opacity=".5"><rect x="70" y="22" width="3" height="4"/><rect x="77" y="22" width="3" height="4"/><rect x="70" y="32" width="3" height="4"/><rect x="77" y="32" width="3" height="4"/><rect x="32" y="28" width="3" height="4"/><rect x="38" y="28" width="3" height="4"/></g><rect x="0" y="122" width="118" height="20" fill="#1E0B45"/><rect x="14" y="78" width="90" height="22" rx="2" fill="#E5E7EB"/><g fill="#1E0B45" opacity=".55"><rect x="20" y="84" width="78" height="3"/><rect x="20" y="91" width="78" height="3"/></g><rect x="10" y="72" width="8" height="50" fill="#E11D48"/><rect x="100" y="72" width="8" height="50" fill="#E11D48"/><rect x="10" y="70" width="98" height="6" fill="#E11D48"/><g stroke="#FDE68A" stroke-width="2" stroke-dasharray="6 6"><line x1="0" y1="132" x2="118" y2="132"/></g></svg>`];
const SPIC={'História':'book','Cultura':'star','Urbanismo':'trend'};
let spX=0;// posição da rolagem: o Explorar é redesenhado ao ganhar XP
function sp(){const el=document.getElementById('sp');if(!el||typeof SP==='undefined')return;
 const n=SP.filter((_,i)=>S.done['sp:'+i]).length;
 el.className='mt-1';
 el.innerHTML=`<p class="sph">Seu histórico de lugares desbloqueados<span class="sph-n">${n} de ${SP.length}</span></p>
 <div class="spr" tabindex="0" aria-label="Histórico de lugares desbloqueados: ${n} de ${SP.length}. Deslize para o lado para ver mais.">${SP.map((p,i)=>{const v=!!S.done['sp:'+i];
  return `<article class="spc${v?' is-on':' is-off'}" aria-label="${esc(p[0])}: ${v?'desbloqueado':'ainda bloqueado'}"><div class="spc-tx"><p class="spc-k">${v?'Desbloqueado':'Bloqueado'} · ${esc(p[1])}</p><h3 class="spc-t">${esc(p[0])}</h3><p class="spc-d">${esc(p[2])}</p>
   <button data-a="visit" data-i="${i}" class="spc-a" aria-pressed="${v}">${v?ic('check','ic')+'Visitado':'Registrar visita · +40 XP'}</button></div>
   <div class="spc-art" aria-hidden="true">${SPART[i]||''}<span class="spc-b">${ic(v?(SPIC[p[1]]||'pin'):'lock','ic')}</span></div></article>`}).join('')}</div>
 <div class="spd" aria-hidden="true">${SP.map((_,i)=>`<i data-i="${i}"></i>`).join('')}</div>`;
 const r=el.querySelector('.spr'),dots=[...el.querySelectorAll('.spd i')];
 const mark=()=>{const c=[...r.children],x=r.scrollLeft+20;let k=0;c.forEach((e,i)=>{if(e.offsetLeft-r.offsetLeft<=x+40)k=i});if(r.scrollLeft+r.clientWidth>=r.scrollWidth-4)k=c.length-1;dots.forEach((d,i)=>d.classList.toggle('on',i===k))};
 if(spX)r.scrollLeft=spX;mark();r.addEventListener('scroll',()=>{spX=r.scrollLeft;mark()},{passive:true});
 r.addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;e.preventDefault();const w=(r.firstElementChild||{offsetWidth:300}).offsetWidth+12;r.scrollBy({left:e.key==='ArrowRight'?w:-w,behavior:FX.calm()?'auto':'smooth'})});
 dragScroll(r)}

/* arrastar para o lado com o mouse (no celular o deslize já é nativo) — vale para todos os carrosséis compactos */
let DG=null,dragMoved=false;
function dragScroll(el){if(!el||el.dataset.drag)return;el.dataset.drag='1';
 el.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;DG={el,x:e.clientX,s:el.scrollLeft};dragMoved=false});
 el.addEventListener('click',e=>{if(dragMoved){e.preventDefault();e.stopPropagation();dragMoved=false}},true)}
window.addEventListener('pointermove',e=>{if(!DG)return;const el=DG.el,dx=e.clientX-DG.x;if(!dragMoved&&Math.abs(dx)<6)return;
 if(!dragMoved){dragMoved=true;el.style.scrollSnapType='none';el.style.cursor='grabbing';el.style.userSelect='none'}el.scrollLeft=DG.s-dx});
window.addEventListener('pointerup',()=>{if(!DG)return;const el=DG.el;DG=null;if(!dragMoved)return;el.style.cursor='';el.style.userSelect='';
 /* encaixa no cartão mais próximo, com movimento suave */
 const pad=parseFloat(getComputedStyle(el).scrollPaddingLeft)||0,base=el.getBoundingClientRect().left+pad;let best=0,bd=1e9;
 [...el.children].forEach(c=>{const d=c.getBoundingClientRect().left-base;if(Math.abs(d)<bd){bd=Math.abs(d);best=d}});
 el.scrollBy({left:best,behavior:FX.calm()?'auto':'smooth'});setTimeout(()=>{el.style.scrollSnapType=''},420);
 /* o clique que vem logo após o arraste é ignorado; depois disso, cliques voltam ao normal */
 setTimeout(()=>{dragMoved=false},60)});
const dragAll=()=>document.querySelectorAll('#v-exp .rail,#v-exp #catrow,#v-des .qa').forEach(dragScroll);

const _r=RV.exp;RV.exp=function(){const v=_r.apply(this,arguments);rail();sp();dragAll();return v};
const _d=RV.des;RV.des=function(){const v=_d.apply(this,arguments);dragAll();return v};
if(document.readyState!=='loading'){rail();sp();dragAll()}else document.addEventListener('DOMContentLoaded',()=>{rail();sp();dragAll()});

/* ilha: conta avisos novos no indicador do diamante (só mostra número se houver 2 ou mais) */
const isl=document.getElementById('isl');
function count(){if(!window.SapIlha||!SapIlha.unseen)return;const n=SapIlha.unseen().length;
 isl.querySelectorAll('.p-idle,.p-mini').forEach(p=>{if(n>1)p.setAttribute('data-n',n>9?'9+':String(n));else p.removeAttribute('data-n')})}
if(isl&&window.MutationObserver){new MutationObserver(count).observe(isl,{attributes:true,attributeFilter:['class','data-s']});count()}
})();
