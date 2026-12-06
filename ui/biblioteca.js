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
/* círculo colecionável: arte da área, arco fino de progresso, selo discreto de estado */
const ring=r=>{const p=prog(r),k=st(r).k;const fresh=!seen()[r.id]&&k==='new';return `<span class="bx-ring is-${k}${fresh?' is-fresh':''}" style="--p:${p}"><span class="bx-ring-a">${img(r,'')}</span>${k==='done'?`<span class="bx-ok" aria-hidden="true">${ic('check','h-3 w-3')}</span>`:fresh?'<span class="bx-nw" aria-hidden="true">Novo</span>':''}</span>`};
function storyBtn(r){const s=st(r),sel=typeof current==='function'&&current().r.id===r.id;return `<button class="bx-st${sel?' sel':''}" style="--a:${r.a};--b:${r.b}" data-a="bxstory" data-r="${r.id}" aria-label="Prévia de ${esc(r.n)}. ${s.t}${seen()[r.id]||s.k!=='new'?'':'. Novo'}">${ring(r)}<span class="bx-stl">${esc(r.n)}</span></button>`}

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

function heroHTML(f){const fr=f.r,fs=st(fr);return `<button data-a="route" data-r="${fr.id}" class="bx-hero press" style="--a:${fr.a};--b:${fr.b}" aria-label="${esc(f.why)}: ${esc(fr.n)}, ${esc(place(fr))}. ${fs.t}. ${fs.cta}">
  ${img(fr,'bx-hero-img')}<span class="bx-hero-sh" aria-hidden="true"></span>
  <span class="bx-hero-in"><span class="bx-chip">${ic(fs.k==='doing'?'clock':'spark','h-3.5 w-3.5')}${esc(f.why)}</span>
   <b class="bx-hero-t">${esc(fr.n)}</b><span class="bx-hero-pl">${ic('pin','h-3.5 w-3.5')}${esc(place(fr))}</span>
   <span class="bx-hero-x">${esc(nar(fr))}</span>
   <span class="bx-tags">${tags(fr).map(t=>`<span>${esc(t)}</span>`).join('')}</span>
   <span class="bx-hero-f"><span class="bx-bar w"><i style="width:${fs.p}%"></i></span><span class="tn">${fs.p}%</span></span>
   <span class="bx-hero-cta">${fs.cta}${ic('arrow','h-4 w-4')}</span></span></button>`}
function render(){const all=areas(),f=current(),fr=f.r,fs=st(fr),enter=view!=='bib',done=all.filter(r=>st(r).k==='done').length;
 const cnt={all:all.length,doing:all.filter(r=>st(r).k==='doing').length,new:all.filter(r=>st(r).k==='new').length,done};
 const F=[['all','Todas'],['doing','Em andamento'],['new','Não iniciadas'],['done','Concluídas']],ix=F.findIndex(x=>x[0]===BXF);
 const pf=prefs().map(r=>r.id),rec=all.filter(r=>r!==fr&&prog(r)<100).sort((a,b)=>(pf.includes(b.id)-pf.includes(a.id))||(prog(b)>0)-(prog(a)>0)).slice(0,3);
 const hist=(typeof histItems==='function'?histItems():[]);
 $('#v-bib').innerHTML=`<div class="lib bx ${enter?'in':''}">
 <header class="bx-top"><p class="bx-kick">${ic('lib','h-4 w-4')}Biblioteca</p><h2 class="lhead">O que vamos aprender agora?</h2><p class="bx-sub">Escolha sua próxima rota, descubra temas e avance no ENEM.</p></header>
 <div class="bx-lumi">${lume('happy','h-[62px] w-[50px]',true)}<p>${esc(lumiMsg(f))}</p></div>

 <section class="bx-sts" aria-label="Destaques das áreas: toque para ver uma prévia"><div class="bx-strow">${all.map(storyBtn).join('')}</div></section>

 ${heroHTML(f)}${BXSEL?backBtn():''}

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
 try{bars()}catch(e){}thumb(false);requestAnimationFrame(()=>thumb(false))}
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

/* ---------- Destaques do Conhecimento: prévia em telas curtas (05/12/2026) ----------
   Cada área abre 2 a 4 telas montadas só com conteúdo real da rota:
   Descobrir (nar + d) → Compreender (c + cápsulas) → Praticar (1ª questão real da lição, sem XP) → Continuar.
   A prévia nasce do círculo tocado e volta para ele ao fechar. Nada avança sozinho. */
let SV=null;
const EO='cubic-bezier(.23,1,.32,1)';
function pages(r){const P=[],s=st(r),it=items(r),q=r.q&&r.q[0];
 P.push({k:'Descobrir',h:`<span class="bx-chip">${ic('pin','h-3.5 w-3.5')}${esc(place(r))}</span><p class="bxs-lead">${esc(nar(r))}</p>${r.d?`<p class="bxs-d">${esc(r.d)}</p>`:''}`});
 if(r.c)P.push({k:'Compreender',h:`<p class="bxs-k">O que você vai aprender</p><p class="bxs-d">${esc(r.c)}</p>${(r.caps||[]).length?`<div class="bxs-caps">${r.caps.map(c=>`<span>${ic('spark','h-3.5 w-3.5')}${esc(c[0])}</span>`).join('')}</div>`:''}`});
 if(q)P.push({k:'Praticar',quiz:1,h:`<p class="bxs-k">Prévia da lição · não vale XP</p><p class="bxs-ctx">${esc(q[0])}</p><p class="bxs-q">${esc(q[1])}</p><div class="bxs-opts" role="group" aria-label="Alternativas">${q[2].map((o,i)=>`<button class="bxs-o" data-bxo="${i}">${esc(o)}</button>`).join('')}</div><p class="bxs-fb" aria-live="polite"></p>`});
 const go=s.k==='new'?'Explorar':s.k==='doing'?'Continuar':'Revisar';
 P.push({k:'Continuar',h:`<p class="bxs-k">Nesta rota</p><ul class="bxs-list">${it.slice(0,4).map(x=>`<li class="${x.d?'ok':''}">${ic(x.d?'check':x.ic,'h-4 w-4')}<span>${esc(x.t)}</span><small>${esc(x.k)}</small></li>`).join('')}</ul>
  <div class="bxs-pg"><span class="bx-bar w"><i style="width:${s.p}%"></i></span><span class="tn">${s.t}</span></div>
  <button class="bxs-cta" data-bxs="go" data-r="${r.id}">${go} ${esc(r.n)}${ic('arrow','h-4 w-4')}</button>`});
 return P}
function storyHTML(){const r=areas()[SV.i],P=pages(r),p=P[SV.p],last=SV.p===P.length-1;
 return `<div class="bxs-bars" aria-hidden="true">${P.map((x,k)=>`<span class="${k<SV.p?'past':k===SV.p?'on':''}"></span>`).join('')}</div>
 <header class="bxs-h"><span class="bxs-av">${img(r,'')}</span><span class="min-w-0 flex-1"><b id="bxs-t">${esc(r.n)}</b><span>${p.k} · ${SV.p+1} de ${P.length}</span></span><button class="bxs-x" data-bxs="close" aria-label="Fechar prévia">${ic('x','h-5 w-5')}</button></header>
 <div class="bxs-body" id="bxs-body"><p class="bxs-step">${p.k}</p>${p.h}</div>
 <nav class="bxs-ft" aria-label="Navegar na prévia"><button class="bxs-nb" data-bxs="prev"${SV.p===0&&SV.i===0?' disabled':''}>${ic('back','h-4 w-4')}Voltar</button>${last?'':`<button class="bxs-nb on" data-bxs="next">Avançar${ic('arrow','h-4 w-4')}</button>`}</nav>`}
function bg(i){const r=areas()[i],c=cov(r);return `<span class="bxs-bg" style="--a:${r.a};--b:${r.b}">${c?`<img src="${c[0]}" alt="" style="object-position:${c[1]}">`:''}</span><span class="bxs-sh"></span>`}
const ringOf=id=>document.querySelector(`.bx-st[data-r="${id}"] .bx-ring`);
function circle(el,ringEl){const h=el.getBoundingClientRect(),a=ringEl.getBoundingClientRect();return {x:a.left+a.width/2-h.left,y:a.top+a.height/2-h.top,r:a.width/2}}

function openStory(id,from){const all=areas(),i=all.findIndex(r=>r.id===id);if(i<0)return;closeStory(true);
 const host=$('#sc').parentElement,el=document.createElement('div');el.className='bxs';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','bxs-t');
 host.appendChild(el);SV={el,i,p:0,from,ans:{}};paint(0,true);
 const rg=ringOf(id);
 if(!calm()&&rg){const c=circle(el,rg);
  rg.animate([{scale:1},{scale:1.08},{scale:1}],{duration:260,easing:EO});/* a imagem ganha destaque */
  el.animate([{clipPath:`circle(${c.r}px at ${c.x}px ${c.y}px)`},{clipPath:`circle(150% at ${c.x}px ${c.y}px)`}],{duration:380,easing:EO});
  el.querySelector('.bxs-body').animate([{opacity:0,translate:'0 14px'},{opacity:1,translate:'0 0'}],{duration:300,delay:120,easing:EO,fill:'backwards'})}
 el.querySelector('.bxs-x').focus({preventScroll:true});wire(el)}
function paint(dir,area){const {el,i}=SV,r=areas()[i];seen()[r.id]=1;save();
 const keep=document.activeElement&&el.contains(document.activeElement)&&document.activeElement.dataset.bxs;
 if(area)el.innerHTML=bg(i)+storyHTML();else{[...el.children].forEach(c=>{if(!c.matches('.bxs-bg,.bxs-sh'))c.remove()});el.insertAdjacentHTML('beforeend',storyHTML())}
 el.setAttribute('aria-label','Prévia de '+r.n);
 if(dir&&!calm()){el.querySelector('.bxs-body').animate([{opacity:0,translate:`${dir*24}px 0`},{opacity:1,translate:'0 0'}],{duration:260,easing:EO});
  if(area)el.querySelector('.bxs-bg').animate([{opacity:.35},{opacity:1}],{duration:300,easing:'ease'})}
 if(keep){const k=el.querySelector(`[data-bxs="${keep}"]:not([disabled])`)||el.querySelector('.bxs-x');k.focus({preventScroll:true})}}
/* avançar/voltar telas; depois da última, passa para a próxima área (como uma sequência de destaques) */
function step(d){if(!SV)return;const all=areas(),P=pages(all[SV.i]);let p=SV.p+d,i=SV.i,area=false;
 if(p>=P.length){if(i>=all.length-1){closeStory();return}i++;p=0;area=true}
 else if(p<0){if(i===0)return;i--;p=0;area=true}
 SV.i=i;SV.p=p;tap();paint(d,area)}
function answer(b){if(!SV)return;const r=areas()[SV.i],q=r.q&&r.q[0];if(!q||SV.ans[r.id]!=null)return;const k=+b.dataset.bxo,ok=k===q[3];SV.ans[r.id]=k;
 SV.el.querySelectorAll('.bxs-o').forEach((o,i)=>{o.disabled=true;o.classList.toggle('right',i===q[3]);o.classList.toggle('wrong',i===k&&!ok)});
 const tip=!ok&&q[5]&&q[5][0]===k?q[5][1]+' ':'';SV.el.querySelector('.bxs-fb').textContent=(ok?'Isso! ':tip)+q[4];
 try{FX.res(ok,b)}catch(e){}
 const nx=SV.el.querySelector('[data-bxs=next]');if(nx)nx.focus({preventScroll:true})}
function closeStory(quick){if(!SV)return;const {el,i}=SV,id=areas()[i].id;SV=null;
 const done=()=>{el.remove();choose(id);refreshRings();const nb=document.querySelector(`.bx-st[data-r="${id}"]`);if(nb&&!quick)nb.focus({preventScroll:true})};
 const rg=!quick&&!calm()&&ringOf(id);
 if(!rg){if(quick||calm()){done();return}el.animate([{opacity:1},{opacity:0}],{duration:200,easing:EO}).onfinish=done;return}
 const c=circle(el,rg);/* volta para o círculo de origem (transição inversa) */
 el.animate([{clipPath:`circle(150% at ${c.x}px ${c.y}px)`},{clipPath:`circle(${c.r}px at ${c.x}px ${c.y}px)`}],{duration:260,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'}).onfinish=done}
function wire(el){let p=null;
 el.addEventListener('click',e=>{const o=e.target.closest('[data-bxo]');if(o){answer(o);return}const b=e.target.closest('[data-bxs]');if(!b)return;const k=b.dataset.bxs;
  if(k==='close')closeStory();else if(k==='prev')step(-1);else if(k==='next')step(1);else if(k==='go'){const r=b.dataset.r;closeStory(true);A.route({dataset:{r}})}});
 el.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;p={x:e.clientX,y:e.clientY}});
 el.addEventListener('pointerup',e=>{if(!p||!SV)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p=null;
  if(dy>90&&Math.abs(dy)>Math.abs(dx)){closeStory();return}
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)){step(dx<0?1:-1);return}
  if(Math.abs(dx)>10||Math.abs(dy)>10)return;
  /* tocar: borda esquerda volta; o resto avança — exceto numa pergunta ainda sem resposta */
  const w=el.getBoundingClientRect(),P=pages(areas()[SV.i]),quiz=P[SV.p].quiz&&SV.ans[areas()[SV.i].id]==null;
  if(e.clientX-w.left<w.width*.3)step(-1);else if(!quiz)step(1)});
 el.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closeStory()}else if(e.key==='ArrowRight'){e.preventDefault();step(1)}else if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}
  else if(e.key==='Tab'){const f=[...el.querySelectorAll('button:not([disabled])')],a=f.indexOf(document.activeElement);if(e.shiftKey&&a<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&a===f.length-1){e.preventDefault();f[0].focus()}}})}
A.bxstory=b=>{tap();openStory(b.dataset.r,b)};

/* ---------- cartão principal: a área vista vira o destaque, com troca suave (só nesta visita) ---------- */
let BXSEL=null;
function choose(id){const fr=featured().r;const want=id===fr.id?null:id;if(want===BXSEL)return;BXSEL=want;swapHero()}
function current(){const r=BXSEL&&areas().find(x=>x.id===BXSEL);return r?{r,why:'Você escolheu'}:featured()}
function swapHero(){const old=$('.bx-hero');if(!old)return;const tmp=document.createElement('div');tmp.innerHTML=heroHTML(current());const nw=tmp.firstElementChild;
 old.replaceWith(nw);const bk=$('.bx-back');if(bk)bk.remove();if(BXSEL)nw.insertAdjacentHTML('afterend',backBtn());
 $$('.bx-st').forEach(b=>b.classList.toggle('sel',b.dataset.r===current().r.id));
 if(calm())return;nw.querySelector('.bx-hero-img')&&nw.querySelector('.bx-hero-img').animate([{opacity:0,scale:1.04},{opacity:1,scale:1}],{duration:320,easing:EO});
 [...nw.querySelectorAll('.bx-chip,.bx-hero-t,.bx-hero-pl,.bx-hero-x,.bx-tags,.bx-hero-f,.bx-hero-cta')].forEach((e,k)=>e.animate([{opacity:0,translate:'0 8px'},{opacity:1,translate:'0 0'}],{duration:280,delay:[0,30,55,75,90,100,110][k]||110,easing:EO,fill:'backwards'}))}
function refreshRings(){$$('.bx-st').forEach(b=>{const r=areas().find(x=>x.id===b.dataset.r);if(!r)return;const t=document.createElement('div');t.innerHTML=storyBtn(r);const nb=t.firstElementChild;if(nb.outerHTML!==b.outerHTML)b.replaceWith(nb)})}
const backBtn=()=>`<button class="bx-back" data-a="bxrec">${ic('back','h-3.5 w-3.5')}Voltar para a recomendação</button>`;
A.bxrec=()=>{tap();BXSEL=null;swapHero();const h=$('.bx-hero');if(h)h.focus({preventScroll:true})};


rBib=render;RV.bib=function(){if(view!=='bib')BXSEL=null;return render()};
window.SapBib={render,open:openStory,close:()=>closeStory(),next:()=>step(1),prev:()=>step(-1),get filter(){return BXF},get story(){return SV&&areas()[SV.i].id},get page(){return SV&&SV.p},get pages(){return SV?pages(areas()[SV.i]).map(p=>p.k):[]},get hero(){return current().r.id},items};
})();
