/* =========================================================
   SApólis · Biblioteca "O que vamos aprender agora?" (04/12/2026)
   Substitui a renderização da aba Biblioteca (rBib), sem apagar a antiga.
   Ordem: abertura com a Lumiri → destaques (prévia de cada área) → destaque principal
   → áreas como perfis de aprendizagem → Rotas do ENEM (4 filtros) → recomendado
   → continue de onde parou → mais para explorar (Lab de Redação e Conexões Invisíveis).
   Só conteúdo e progresso reais: rotas (R/HC), missões (r.g), cápsulas (r.caps), S.done, S.hist.
   ========================================================= */
(function(){
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const calm=()=>{try{return reduced()}catch(e){return matchMedia('(prefers-reduced-motion: reduce)').matches}};
const spring=()=>getComputedStyle(document.documentElement).getPropertyValue('--spring').trim()||'cubic-bezier(.2,.9,.3,1.2)';
const tap=()=>{try{FX.tap&&FX.tap()}catch(e){}};

const areas=()=>[...ORDER.map(k=>RM[k]),HC];
const st=r=>{const p=prog(r);return p>=100?{k:'done',p,t:'Concluída',cta:'Revisar'}:p>0?{k:'doing',p,t:`Em andamento · ${p}%`,cta:'Continuar'}:{k:'new',p,t:'Não iniciada',cta:'Começar'}};
const cov=r=>COVER[r.id]||null;
const img=(r,cls,pos)=>{const c=cov(r);return c?`<img class="${cls||''}" src="${c[0]}" alt="" decoding="async" style="object-position:${pos||c[1]}">`:''};
const nar=r=>r.nar||(r.id==='hist'?'Uma experiência original sobre a Revolução Francesa e a origem da cidadania.':'');
const prefs=()=>((S.ob&&S.ob.subj)||[]).map(k=>k==='hist'?HC:RM[k]).filter(Boolean);

/* conteúdos reais de cada área (lição, missões da rota e cápsulas) */
function items(r){
 if(r.id==='hist')return [{ic:'book',k:'Lição',t:'Revolução Francesa',d:!!S.done['les:hist']},{ic:'spark',k:'Camadas',t:'Descobrir, Compreender, Aplicar e Evoluir'},{ic:'trophy',k:'Desafio',t:'4 questões no estilo ENEM'}];
 return [{ic:'book',k:'Lição',t:'Aula em '+place(r),d:!!S.done['les:'+r.id]},
  ...(r.g||[]).map(g=>({ic:'pad',k:'Missão',t:g.t,d:!!S.done['g:'+g.id]})),
  ...(r.caps||[]).map(c=>({ic:'spark',k:'Cápsula',t:c[0]}))]}
const tags=r=>r.id==='hist'?['Revolução Francesa','Cidadania']:(r.caps||[]).map(c=>c[0]).slice(0,2);

/* área em destaque: a em andamento mais avançada; senão a primeira das preferências não concluída; senão Matemática */
function featured(){const all=areas(),doing=all.filter(r=>st(r).k==='doing').sort((a,b)=>prog(b)-prog(a));
 if(doing[0])return {r:doing[0],why:'Continue sua jornada'};const p=prefs().find(r=>prog(r)<100);if(p)return {r:p,why:'Combina com seu foco'};
 return {r:all.find(r=>prog(r)<100)||RM.mat,why:'Recomendada para você'}}

function lumiMsg(f){const k=st(f.r).k;
 if(k==='doing')return `Você está em ${prog(f.r)}% de ${f.r.n}. Vamos continuar?`;
 if(f.why==='Combina com seu foco')return `Que tal começar por ${f.r.n}? Essa rota combina com seu foco atual.`;
 const all=areas();if(all.every(r=>prog(r)>=100))return 'Você concluiu todas as rotas! Que tal revisar sua favorita?';
 return `Que tal começar por ${f.r.n}?`}

let BXF='all';
const seen=()=>{if(!S.bxSeen||typeof S.bxSeen!=='object')S.bxSeen={};return S.bxSeen};

/* ---------- peças ---------- */
const ring=r=>`<span class="bx-ring${seen()[r.id]?' seen':''}" style="--p:${prog(r)}">${img(r,'')}${prog(r)>=100?`<span class="bx-ok" aria-hidden="true">${ic('check','h-3 w-3')}</span>`:''}</span>`;
function storyBtn(r){const s=st(r);return `<button class="bx-st" data-a="bxstory" data-r="${r.id}" aria-label="Prévia de ${esc(r.n)}. ${s.t}${seen()[r.id]?'':'. Novo'}">${ring(r)}<span class="bx-stl">${esc(r.n)}</span></button>`}

function profile(r,i){const s=st(r),it=items(r).slice(0,3);
 return `<button data-a="route" data-r="${r.id}" class="bx-pf press" style="--a:${r.a};--b:${r.b};--d:${i}" aria-label="${esc(r.n)}, ${esc(place(r))}. ${esc(nar(r))} ${s.t}. ${s.cta}">
  <span class="bx-pf-ban" aria-hidden="true">${img(r,'')}<span class="bx-pf-sh"></span><span class="bx-badge bx-${s.k}">${s.k==='done'?ic('check','h-3 w-3'):s.k==='doing'?ic('clock','h-3 w-3'):ic('spark','h-3 w-3')}${s.k==='doing'?s.p+'%':s.t}</span></span>
  <span class="bx-pf-av" aria-hidden="true">${ic(r.ic,'h-6 w-6')}</span>
  <span class="bx-pf-b"><b class="bx-pf-n">${esc(r.n)}</b><span class="bx-pf-pl">${ic('pin','h-3.5 w-3.5')}${esc(place(r))}</span>
   <span class="bx-pf-x">${esc(nar(r))}</span>
   <span class="bx-mini" aria-hidden="true">${it.map(x=>`<span class="bx-mi${x.d?' ok':''}">${ic(x.d?'check':x.ic,'h-3.5 w-3.5')}<span>${esc(x.t)}</span></span>`).join('')}</span>
   <span class="bx-pf-f" aria-hidden="true"><span class="bx-bar"><i style="width:${s.p}%"></i></span><span class="bx-cta">${s.cta}${ic('arrow','h-3.5 w-3.5')}</span></span></span></button>`}

function grid(){const all=areas(),L=BXF==='doing'?all.filter(r=>st(r).k==='doing'):BXF==='new'?all.filter(r=>st(r).k==='new'):BXF==='done'?all.filter(r=>st(r).k==='done'):all;
 const msg={doing:'Nenhuma rota em andamento. Comece uma lição para vê-la aqui.',new:'Você já começou todas as rotas. Muito bem!',done:'Nenhuma rota concluída ainda. Termine uma rota para vê-la aqui.'};
 return L.length?`<div class="lgrid">${L.map(lcard).join('')}</div>`:`<p class="lempty">${msg[BXF]}</p>`}

function render(){const all=areas(),f=featured(),fr=f.r,fs=st(fr),enter=view!=='bib',done=all.filter(r=>st(r).k==='done').length;
 const cnt={all:all.length,doing:all.filter(r=>st(r).k==='doing').length,new:all.filter(r=>st(r).k==='new').length,done};
 const F=[['all','Todas'],['doing','Em andamento'],['new','Não iniciadas'],['done','Concluídas']],ix=F.findIndex(x=>x[0]===BXF);
 const pf=prefs().map(r=>r.id),rec=all.filter(r=>r!==fr&&prog(r)<100).sort((a,b)=>(pf.includes(b.id)-pf.includes(a.id))||(prog(b)>0)-(prog(a)>0)).slice(0,3);
 const hist=(typeof histItems==='function'?histItems():[]);
 $('#v-bib').innerHTML=`<div class="lib bx ${enter?'in':''}">
 <header class="bx-top"><p class="bx-kick">${ic('lib','h-4 w-4')}Biblioteca</p><h2 class="lhead">O que vamos aprender agora?</h2><p class="bx-sub">Escolha sua próxima rota, descubra temas e avance no ENEM.</p></header>
 <div class="bx-lumi">${lume('happy','h-[62px] w-[50px]',true)}<p>${esc(lumiMsg(f))}</p></div>

 <section class="bx-sts" aria-label="Destaques das áreas: toque para ver uma prévia"><div class="bx-strow">${all.map(storyBtn).join('')}</div></section>

 <button data-a="route" data-r="${fr.id}" class="bx-hero press" style="--a:${fr.a};--b:${fr.b}" aria-label="${esc(f.why)}: ${esc(fr.n)}, ${esc(place(fr))}. ${fs.t}. ${fs.cta}">
  ${img(fr,'bx-hero-img')}<span class="bx-hero-sh" aria-hidden="true"></span>
  <span class="bx-hero-in"><span class="bx-chip">${ic(fs.k==='doing'?'clock':'spark','h-3.5 w-3.5')}${esc(f.why)}</span>
   <b class="bx-hero-t">${esc(fr.n)}</b><span class="bx-hero-pl">${ic('pin','h-3.5 w-3.5')}${esc(place(fr))}</span>
   <span class="bx-hero-x">${esc(nar(fr))}</span>
   <span class="bx-tags">${tags(fr).map(t=>`<span>${esc(t)}</span>`).join('')}</span>
   <span class="bx-hero-f"><span class="bx-bar w"><i style="width:${fs.p}%"></i></span><span class="tn">${fs.p}%</span></span>
   <span class="bx-hero-cta">${fs.cta}${ic('arrow','h-4 w-4')}</span></span></button>

 <div class="bx-h"><h3>Áreas do conhecimento</h3><span>${all.length} universos</span></div>
 <div class="bx-pfs ba-sec" role="list">${all.map((r,i)=>`<div role="listitem" class="bx-pfw">${profile(r,i)}</div>`).join('')}</div>

 <div class="lsec bx-h"><h3>Rotas do ENEM</h3><span class="tn">${done} de ${all.length} concluídas</span></div>
 <div class="bx-seg" role="tablist" aria-label="Filtrar rotas"><span class="bx-seg-th" aria-hidden="true"></span>${F.map(([k,l])=>`<button role="tab" data-a="bxf" data-f="${k}" aria-selected="${BXF===k}" tabindex="${BXF===k?0:-1}">${l}${k!=='all'?` <span class="tn">${cnt[k]}</span>`:''}</button>`).join('')}</div>
 <div id="bx-grid" role="tabpanel">${grid()}</div>

 ${rec.length?`<div class="bx-h"><h3>Recomendado para você</h3><span>${pf.length?'pelo seu foco':'para começar'}</span></div>
 <div class="bx-rec">${rec.map(r=>{const s=st(r),why=pf.includes(r.id)?'Combina com seu foco atual':s.k==='doing'?`Você parou em ${s.p}%`:'Você ainda não explorou esta área';return `<button data-a="route" data-r="${r.id}" class="bx-rc press" style="--a:${r.a};--b:${r.b}"><span class="bx-rc-i">${img(r,'')}</span><span class="min-w-0 flex-1"><b>${esc(r.n)}</b><span>${esc(why)}</span></span><span class="bx-rc-a" aria-hidden="true">${ic('arrow','h-4 w-4')}</span></button>`}).join('')}</div>`:''}

 ${hist.length?`<div class="bx-h"><h3>Continue de onde parou</h3></div>
 <div class="bx-cont">${hist.map((x,i)=>`<button data-a="hgo" data-i="${i}" class="bx-ct press"><span class="bx-ct-i" style="--a:${x.a||'#5B21B6'};--b:${x.b||'#8B5CF6'}">${ic(x.ic||'book','h-5 w-5')}</span><span class="min-w-0 flex-1"><b>${esc(x.t)}</b><span>${esc(x.sub||'')}${x.ts?' · '+ago(x.ts):''}</span></span></button>`).join('')}</div>`:''}

 <div class="bx-h"><h3>Mais para explorar</h3></div>
 <button data-a="lab" class="bx-more press"><span class="hex grid h-12 w-12 shrink-0 place-items-center text-white" style="background:linear-gradient(160deg,#5B21B6,#8B5CF6)">${ic('pen','h-5 w-5')}</span><span class="min-w-0 flex-1"><b>Laboratório de Redação</b><span>Planeje, escreva e revise.</span></span>${ic('arrow','h-4 w-4')}</button>
 <h3 class="bx-ci">Conexões Invisíveis</h3>
 <div class="mt-3 grid gap-3">${Object.entries(PATHS).map(([k,p])=>{const n=p.nodes.filter(nodeOk).length;return `<button data-a="path" data-p="${k}" class="bx-more press"><span class="hex grid h-12 w-12 shrink-0 place-items-center text-white" style="background:linear-gradient(160deg,#4338CA,#38BDF8)">${ic('link','h-5 w-5')}</span><span class="min-w-0 flex-1"><b>${esc(p.n)}</b><span>${esc(p.sub)}</span><span class="bx-bar mt-2"><i style="width:${n/4*100}%"></i></span></span><span class="bx-n tn">${n}/4</span></button>`}).join('')}</div>
 </div>`;
 try{bars()}catch(e){}thumb(false)}
function thumb(anim){const w=$('.bx-seg'),b=w&&w.querySelector('[aria-selected=true]'),t=w&&w.querySelector('.bx-seg-th');if(!b||!t)return;
 t.style.transition=anim&&!calm()?'':'none';t.style.width=b.offsetWidth+'px';t.style.translate=b.offsetLeft+'px 0';if(!anim){void t.offsetWidth;t.style.transition=''}
 const l=b.offsetLeft-12,r=b.offsetLeft+b.offsetWidth+12;if(l<w.scrollLeft||r>w.scrollLeft+w.clientWidth)w.scrollTo({left:l,behavior:calm()?'auto':'smooth'})}
addEventListener('resize',()=>{if(view==='bib')thumb(false)});

/* ---------- filtros das Rotas ---------- */
A.bxf=b=>{const K=['all','doing','new','done'];if(BXF===b.dataset.f)return;BXF=b.dataset.f;tap();
 $$('.bx-seg [role=tab]').forEach(t=>{const on=t.dataset.f===BXF;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1});thumb(true);
 const g=$('#bx-grid');g.innerHTML=grid();if(!calm())g.animate([{opacity:0,translate:'0 8px'},{opacity:1,translate:'0 0'}],{duration:260,easing:'ease-out'})};
document.addEventListener('keydown',e=>{const t=e.target.closest&&e.target.closest('.bx-seg [role=tab]');if(!t||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();
 const ts=[...t.parentNode.querySelectorAll('[role=tab]')],i=ts.indexOf(t),n=e.key==='Home'?0:e.key==='End'?ts.length-1:(i+(e.key==='ArrowRight'?1:-1)+ts.length)%ts.length;ts[n].focus();ts[n].click()});

/* ---------- prévia em "destaques" (tela cheia, sólida, sem vidro) ---------- */
let SV=null;
function storyHTML(i){const all=areas(),r=all[i],s=st(r),it=items(r),next=it.find(x=>x.d===false)||it[0];
 return `<div class="bxs-bars" aria-hidden="true">${all.map((x,k)=>`<span class="${k<i?'past':k===i?'on':''}"></span>`).join('')}</div>
 <header class="bxs-h"><span class="bxs-av">${img(r,'')}</span><span class="min-w-0 flex-1"><b>${esc(r.n)}</b><span>Prévia da área · ${i+1} de ${all.length}</span></span><button class="bxs-x" data-bxs="close" aria-label="Fechar prévia">${ic('x','h-5 w-5')}</button></header>
 <div class="bxs-body" id="bxs-body">
  <span class="bx-chip">${ic('pin','h-3.5 w-3.5')}${esc(place(r))}</span>
  <h2 class="bxs-t" id="bxs-t">${esc(r.n)}</h2><p class="bxs-d">${esc(nar(r))}</p>
  <div class="bxs-feat"><p class="bxs-k">Em destaque</p><p class="bxs-ft">${ic(next.ic,'h-4 w-4')}<span><b>${esc(next.t)}</b><small>${esc(next.k)}</small></span></p></div>
  <p class="bxs-k mt-4">Nesta rota</p><ul class="bxs-list">${it.slice(0,5).map(x=>`<li class="${x.d?'ok':''}">${ic(x.d?'check':x.ic,'h-4 w-4')}<span>${esc(x.t)}</span><small>${esc(x.k)}</small></li>`).join('')}</ul>
  <div class="bxs-pg"><span class="bx-bar w"><i style="width:${s.p}%"></i></span><span class="tn">${s.t}</span></div>
  <button class="bxs-cta" data-bxs="go" data-r="${r.id}">${s.cta==='Começar'?'Começar rota':s.cta==='Continuar'?'Continuar rota':'Ver rota'}${ic('arrow','h-4 w-4')}</button>
 </div>
 <button class="bxs-nav prev" data-bxs="prev" aria-label="Área anterior"${i===0?' disabled':''}>${ic('back','h-5 w-5')}</button><button class="bxs-nav next" data-bxs="next" aria-label="Próxima área"${i===all.length-1?' disabled':''}>${ic('arrow','h-5 w-5')}</button>`}
function bg(i){const r=areas()[i],c=cov(r);return `<span class="bxs-bg" style="--a:${r.a};--b:${r.b}">${c?`<img src="${c[0]}" alt="" style="object-position:${c[1]}">`:''}</span><span class="bxs-sh"></span>`}

function openStory(id,from){const all=areas(),i=all.findIndex(r=>r.id===id);if(i<0)return;closeStory(true);
 const host=$('#sc').parentElement,el=document.createElement('div');el.className='bxs';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','bxs-t');
 host.appendChild(el);SV={el,i,from};paint(0);
 if(!calm()&&from){const a=from.getBoundingClientRect(),h=host.getBoundingClientRect(),ox=a.left+a.width/2-h.left,oy=a.top+a.height/2-h.top;
  el.animate([{clipPath:`circle(${a.width/2}px at ${ox}px ${oy}px)`},{clipPath:`circle(150% at ${ox}px ${oy}px)`}],{duration:460,easing:'cubic-bezier(.2,.8,.2,1)'})}
 el.querySelector('.bxs-x').focus();wire(el)}
function paint(dir){const {el,i}=SV,r=areas()[i];seen()[r.id]=1;save();
 el.innerHTML=bg(i)+storyHTML(i);el.setAttribute('aria-label','Prévia de '+r.n);
 if(dir&&!calm()){el.querySelector('.bxs-body').animate([{opacity:0,translate:`${dir*28}px 0`},{opacity:1,translate:'0 0'}],{duration:340,easing:spring()});el.querySelector('.bxs-bg').animate([{opacity:.4},{opacity:1}],{duration:340})}}
function step(d){if(!SV)return;const n=SV.i+d;if(n<0||n>=areas().length){if(n>=areas().length)closeStory();return}SV.i=n;tap();const f=document.activeElement&&document.activeElement.dataset.bxs;paint(d);const k=SV.el.querySelector(`[data-bxs="${f}"]:not([disabled])`)||SV.el.querySelector('.bxs-x');k.focus()}
function closeStory(quick){if(!SV)return;const {el,from}=SV;SV=null;
 const back=from&&from.dataset&&from.dataset.r;
 const done=()=>{el.remove();refreshRings();const nb=back&&document.querySelector(`.bx-st[data-r="${back}"]`);if(nb&&!quick)nb.focus()};
 if(quick||calm()){done();return}el.animate([{opacity:1,scale:1},{opacity:0,scale:.96}],{duration:200,easing:'ease-in'}).onfinish=done}
function refreshRings(){$$('.bx-st').forEach(b=>{const r=areas().find(x=>x.id===b.dataset.r);if(r&&seen()[r.id]&&!b.querySelector('.bx-ring.seen'))b.outerHTML=storyBtn(r)})}
function wire(el){let p=null;
 el.addEventListener('click',e=>{const b=e.target.closest('[data-bxs]');if(!b)return;const k=b.dataset.bxs;
  if(k==='close')closeStory();else if(k==='prev')step(-1);else if(k==='next')step(1);else if(k==='go'){const r=b.dataset.r;closeStory(true);A.route({dataset:{r}})}});
 el.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;p={x:e.clientX,y:e.clientY}});
 el.addEventListener('pointerup',e=>{if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p=null;
  if(dy>90&&Math.abs(dy)>Math.abs(dx))closeStory();else if(Math.abs(dx)>50)step(dx<0?1:-1);
  else{const w=el.getBoundingClientRect();if(e.clientX-w.left<w.width*.28)step(-1);else if(e.clientX-w.left>w.width*.72)step(1)}});
 el.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closeStory()}else if(e.key==='ArrowRight'){e.preventDefault();step(1)}else if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}
  else if(e.key==='Tab'){const f=[...el.querySelectorAll('button:not([disabled])')],a=f.indexOf(document.activeElement);if(e.shiftKey&&a<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&a===f.length-1){e.preventDefault();f[0].focus()}}})}
A.bxstory=b=>{tap();openStory(b.dataset.r,b)};

rBib=render;RV.bib=render;
window.SapBib={render,open:openStory,close:()=>closeStory(),get filter(){return BXF},get story(){return SV&&areas()[SV.i].id},items};
})();
