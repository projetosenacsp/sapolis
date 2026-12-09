/* =========================================================
   SApólis · Comunidade > Evolução (09/12/2026)
   Árvore viva + trilha de 12 marcos em 4 fases (Raízes, Tronco, Galhos, Copa).
   Tudo vem de dados reais já salvos (S.done, S.xp, S.days, S.ach, S.log, missões da
   Comunidade e relatos da Comunidade Vision). O que o app ainda não registra aparece
   como "Em desenvolvimento". A "Prévia da árvore completa" é rotulada como demonstração
   e não altera o progresso.
   ========================================================= */
(function(){
'use strict';
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const calm=()=>{try{return FX.calm()}catch(e){return matchMedia('(prefers-reduced-motion: reduce)').matches}};
const fmt=n=>Number(n).toLocaleString('pt-BR');

/* ---------- dados reais ---------- */
function data(){
 const done=S.done||{},keys=Object.keys(done).filter(k=>done[k]);
 const lessons=keys.filter(k=>k.startsWith('les:')).length;
 const anyMission=keys.some(k=>k.startsWith('g:'))?1:0;
 const routes=(typeof ORDER!=='undefined'?ORDER.map(k=>RM[k]):[]).filter(r=>r&&prog(r)>=100).length;
 const city=(typeof GM!=='undefined'?GM:[]).filter(g=>{const k=g[0];
  if(k==='puz')return [0,1,2].every(i=>done['g:puz'+i]);
  if(k==='rel'&&typeof REL!=='undefined')return REL.every((_,i)=>done['g:rel'+i]);
  return !!done['g:'+k]}).length;
 const lp=(S.lab&&S.lab.p)||{},labDone=Object.values(lp).filter(x=>x&&x.done).length;
 let posts=0;try{posts=(window.SapCV&&SapCV.state&&Array.isArray(SapCV.state.posts))?SapCV.state.posts.length:0}catch(e){}
 const achs=(typeof ACH!=='undefined'?ACH:[]).filter(a=>S.ach&&S.ach[a[0]]).length;
 return {xp:S.xp||0,L:lvl(),st:streak(),days:(S.days||[]).length,lessons,anyMission,routes,city,labDone,posts,achs}}

/* ---------- 12 marcos, 4 fases ---------- */
const PH=[['Raízes','Semente Curiosa'],['Tronco','Tronco Firme'],['Galhos','Galhos Abertos'],['Copa','Copa Luminosa']];
const RW={raiz:['raiz','Raízes mais fortes'],folha:['leaf','Nova folhagem'],galho:['link','Um novo galho'],fruto:['spark','Um fruto da comunidade'],brilho:['flame','Brilho de energia'],flor:['star','Uma flor especial'],copa:['crown','Copa luminosa']};
const GO={bib:{a:'nav',k:'bib',l:'Ir para a Biblioteca'},des:{a:'nav',k:'des',l:'Ir para Missões'},exp:{a:'nav',k:'exp',l:'Estudar hoje'},per:{a:'nav',k:'per',l:'Ver conquistas'},mis:{a:'tab',t:'mis',l:'Ver missões da Comunidade'},cv:{a:'tab',t:'cv',l:'Abrir a Comunidade Vision'}};
const MS=[
 {t:'Primeira lição',d:'Conclua uma lição em qualquer rota.',ic:'book',rw:'raiz',need:1,u:'lição',v:D=>D.lessons,go:'bib'},
 {t:'Primeira missão',d:'Conclua uma missão pela cidade ou de uma rota.',ic:'pad',rw:'raiz',need:1,u:'missão',v:D=>D.anyMission,go:'des'},
 {t:'3 dias de estudo',d:'Estude em 3 dias diferentes.',ic:'clock',rw:'folha',need:3,u:'dias',v:D=>D.days,go:'exp'},
 {t:'Level 2',d:'Acumule 1.000 XP.',ic:'star',rw:'galho',need:1000,u:'XP',v:D=>D.xp,go:'des'},
 {t:'5 lições',d:'Conclua 5 lições.',ic:'cap',rw:'folha',need:5,u:'lições',v:D=>D.lessons,go:'bib'},
 {t:'Primeira conquista',d:'Desbloqueie uma conquista do Perfil.',ic:'trophy',rw:'folha',need:1,u:'conquista',v:D=>D.achs,go:'per'},
 {t:'Missão da Comunidade',d:'Conclua uma missão em etapas na Comunidade.',ic:'com',rw:'fruto',need:1,u:'missão',v:D=>D.labDone,go:'mis'},
 {t:'Relato na Comunidade Vision',d:'Publique uma descoberta ou leitura.',ic:'camera',rw:'fruto',need:1,u:'relato',v:D=>D.posts,go:'cv'},
 {t:'7 dias seguidos',d:'Mantenha uma sequência de 7 dias.',ic:'flame',rw:'brilho',need:7,u:'dias',v:D=>D.st,go:'exp'},
 {t:'Rota completa',d:'Conclua todas as etapas de uma rota.',ic:'map',rw:'flor',need:1,u:'rota',v:D=>D.routes,go:'bib'},
 {t:'Missões pela cidade',d:'Conclua os 5 minijogos.',ic:'puz',rw:'flor',need:5,u:'jogos',v:D=>D.city,go:'des'},
 {t:'Level 5',d:'Acumule 2.500 XP.',ic:'crown',rw:'copa',need:2500,u:'XP',v:D=>D.xp,go:'des'}];
function state(demo){const D=data();
 const m=MS.map((x,i)=>{const val=Math.min(x.v(D),x.need);return Object.assign({i,ph:Math.floor(i/3),val,ok:demo||x.v(D)>=x.need},x)});
 const c=m.filter(x=>x.ok).length,next=m.find(x=>!x.ok)||null,ph=next?next.ph:3;
 const inPh=m.filter(x=>x.ph===ph),phPct=Math.round(inPh.filter(x=>x.ok).length/3*100);
 const orn={glow:demo||D.st>=3,flowers:demo?6:Math.min(6,D.routes*2+(m[10].ok?2:0)),fruits:demo?5:Math.min(5,D.labDone+D.posts),flies:demo||D.L>=3};
 return {D,m,c,next,ph,phPct,orn,demo}}

/* ---------- árvore (SVG 320×440) ---------- */
const P=[[160,410],[92,372],[230,338],[124,296],[226,262],[96,224],[214,186],[108,150],[234,120],[98,84],[212,58],[160,30]];
function curve(pts){if(pts.length<2)return '';let d=`M${pts[0][0]} ${pts[0][1]}`;
 for(let i=0;i<pts.length-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;
  const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];
  d+=` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`}return d}
/* folhagem: posições relativas (unidade = raio da copa), na ordem em que aparecem */
const BL=[[0,0,.62],[-.42,.18,.5],[.44,.16,.5],[-.2,-.36,.5],[.24,-.34,.48],[-.66,-.08,.4],[.66,-.1,.4],[0,-.62,.42],[-.5,.44,.36],[.52,.42,.36],[-.4,-.66,.32],[.42,-.64,.32]];
const FL=[[-.3,-.2],[.36,-.06],[.06,-.5],[-.56,.2],[.58,.3],[-.12,.3]];
const FR=[[.2,.12],[-.46,-.36],[.48,-.4],[-.16,.48],[.06,-.24]];
function tree(s){const c=s.c,t=c/12;
 const base=432,H=70+t*300,top=base-H,w=7+t*22,wt=w*.42,R=c?34+t*94:0,cy=top+R*.25;
 const trunk=`M${160-w/2} ${base} C${160-w*.55} ${base-H*.45} ${160-wt*.9} ${top+H*.25} ${160-wt/2} ${top} L${160+wt/2} ${top} C${160+wt*.9} ${top+H*.3} ${160+w*.6} ${base-H*.5} ${160+w/2} ${base} Z`;
 const nb=Math.min(6,Math.floor(c/2));let br='';
 for(let i=0;i<nb;i++){const y=base-H*(.42+i*.09),side=i%2?1:-1,len=(22+t*44)*(1-i*.06);
  br+=`<path d="M160 ${y.toFixed(1)} Q${(160+side*len*.5).toFixed(1)} ${(y-len*.18).toFixed(1)} ${(160+side*len).toFixed(1)} ${(y-len*.5).toFixed(1)}" class="ev-br" style="stroke-width:${(2+t*4).toFixed(1)}"/>`}
 const roots=`<path class="ev-root" d="M156 430 C140 436 118 434 96 440"/><path class="ev-root" d="M164 430 C182 437 206 434 230 441"/><path class="ev-root" d="M160 432 C158 438 150 442 140 446"/>`;
 let crown='';
 if(!c){crown=`<path class="ev-sprout" d="M160 ${top} C150 ${top-16} 136 ${top-18} 128 ${top-10} C138 ${top-2} 152 ${top-2} 160 ${top}Z"/><path class="ev-sprout" d="M160 ${top} C170 ${top-18} 186 ${top-20} 194 ${top-12} C184 ${top-3} 168 ${top-2} 160 ${top}Z"/>`}
 else{const n=Math.min(BL.length,3+c);
  crown=BL.slice(0,n).map((b,i)=>`<circle cx="${(160+b[0]*R).toFixed(1)}" cy="${(cy+b[1]*R).toFixed(1)}" r="${(b[2]*R).toFixed(1)}" class="ev-leaf l${i%3}"/>`).join('')
   +FL.slice(0,s.orn.flowers).map(f=>flower(160+f[0]*R,cy+f[1]*R)).join('')
   +FR.slice(0,s.orn.fruits).map(f=>`<circle cx="${(160+f[0]*R).toFixed(1)}" cy="${(cy+f[1]*R).toFixed(1)}" r="5.5" class="ev-fruit"/>`).join('')}
 const ghost=s.demo?'':`<circle cx="160" cy="${(base-370+128*.25).toFixed(0)}" r="128" class="ev-ghost"/>`;
 const glow=s.orn.glow&&c?`<circle cx="160" cy="${cy.toFixed(1)}" r="${(R*1.25).toFixed(1)}" fill="url(#evGlow)"/>`:'';
 const flies=s.orn.flies?[[60,120],[262,150],[84,250],[250,300],[176,80]].map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="2.2" class="ev-fly" style="--d:${i}"/>`).join(''):'';
 /* trilha: parte percorrida (do início até o primeiro marco pendente) e parte que falta */
 const k=s.next?s.next.i:11;
 const walked=curve(P.slice(0,k+1)),rest=curve(P.slice(k));
 return `<svg class="ev-svg" viewBox="0 0 320 450" aria-hidden="true" focusable="false">
 <defs><radialGradient id="evGlow"><stop offset="0" stop-color="#F5D0FE" stop-opacity=".55"/><stop offset="1" stop-color="#F5D0FE" stop-opacity="0"/></radialGradient>
 <linearGradient id="evBark" x1="0" x2="1"><stop offset="0" stop-color="#3B2352"/><stop offset=".55" stop-color="#5B3A78"/><stop offset="1" stop-color="#2E1A44"/></linearGradient>
 <radialGradient id="evHill" cx=".5" cy=".3"><stop offset="0" stop-color="#A78BFA" stop-opacity=".5"/><stop offset="1" stop-color="#A78BFA" stop-opacity="0"/></radialGradient></defs>
 <ellipse cx="160" cy="436" rx="158" ry="24" fill="url(#evHill)"/>${ghost}${glow}
 <g class="ev-grow">${roots}<path d="${trunk}" fill="url(#evBark)"/>${br}<g class="ev-crown" style="transform-origin:160px ${base}px">${crown}</g></g>
 <path d="${curve(P)}" class="ev-path-bg"/>${rest?`<path d="${rest}" class="ev-path-rest"/>`:''}${k>0?`<path d="${walked}" class="ev-path-done" pathLength="1"/>`:''}${flies}</svg>`}
const flower=(x,y)=>`<g class="ev-flower" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${[0,72,144,216,288].map(a=>`<ellipse rx="3.4" ry="5.6" transform="rotate(${a}) translate(0 -4.6)"/>`).join('')}<circle r="2.6" class="ev-fc"/></g>`;

/* ---------- marcação ---------- */
let DEMO=false,ANIM=false;
const nodeBtn=(x,s)=>{const [px,py]=P[x.i],cls=x.ok?'ok':s.next&&s.next.i===x.i?'next':'off';
 return `<button class="ev-node ${cls}" style="left:${(px/320*100).toFixed(2)}%;top:${(py/450*100).toFixed(2)}%;--d:${x.i}" data-a="evnode" data-i="${x.i}" aria-label="${esc(x.t)}: ${x.ok?'concluído':cls==='next'?'próximo marco, '+x.val+' de '+fmt(x.need):'ainda não alcançado'}. Fase ${PH[x.ph][0]}.">${ic(x.ok||cls==='next'?x.ic:'lock','ev-ic')}</button>`};
const bar=(v,n)=>`<span class="ev-bar" aria-hidden="true"><i style="width:${Math.round(Math.min(1,v/n)*100)}%"></i></span>`;
function say(s){const n=s.next;if(!n)return 'Sua árvore está completa. Que jornada!';
 const left=n.need-n.val,rw=RW[n.rw][1].toLowerCase();
 if(n.u==='XP')return `Faltam ${fmt(left)} XP para ${rw} na sua árvore.`;
 return `Falta${left>1?'m':''} ${left} ${left>1?n.u:n.u.replace(/s$/,'')} para ${rw}.`}

function html(){const s=state(DEMO),D=s.D,L=D.L,b0=L*500;
 const recent=s.m.filter(x=>x.ok).slice(-3).reverse(),log=(S.log||[]).slice(0,3),nexts=s.m.filter(x=>!x.ok).slice(0,2);
 const wkGoal=500,stT=[3,7,14,30].find(n=>n>D.st)||30;
 const titles=PH.map((p,i)=>({t:p[1],d:'Complete a fase '+p[0],ok:s.m.filter(x=>x.ph===i).every(x=>x.ok),ic:['raiz','leaf','link','crown'][i]}));
 const orns=[{t:'Brilho da sequência',d:'3 dias seguidos',ok:s.orn.glow,ic:'flame'},{t:'Flor da rota',d:'Uma rota completa',ok:s.orn.flowers>0,ic:'star'},{t:'Fruto da comunidade',d:'Missão ou relato na Comunidade',ok:s.orn.fruits>0,ic:'spark'},{t:'Vaga-lumes',d:'Alcance o Level 3',ok:s.orn.flies,ic:'eye'}];
 const all=titles.concat(orns),nextRw=all.find(x=>!x.ok);
 const tile=x=>`<li class="ev-rw ${x.ok?'on':''}"><span class="ev-rw-i">${ic(x.ok?(x.ic==='raiz'?'leaf':x.ic):'lock','h-4 w-4')}</span><b>${esc(x.t)}</b><small>${x.ok?'Desbloqueado':esc(x.d)}</small></li>`;
 return `<section class="ev lc-st" style="--d:0" aria-labelledby="ev-h">
 <header class="ev-top"><h3 id="ev-h" class="ev-title">Sua Evolução</h3><p class="sub">Veja como seu aprendizado está crescendo.</p></header>
 <div class="ev-sum" role="list">
  <div class="ev-chip" role="listitem"><span class="ev-ci" style="--c:#7C3AED">${ic('star','h-4 w-4')}</span><b class="tn">Level ${L}</b><small class="tn">${fmt(D.xp)} XP</small></div>
  <div class="ev-chip" role="listitem"><span class="ev-ci" style="--c:#F97316">${ic('flame','h-4 w-4')}</span><b class="tn">${D.st} ${D.st===1?'dia':'dias'}</b><small>sequência</small></div>
  <div class="ev-chip" role="listitem"><span class="ev-ci" style="--c:#10B981">${ic('leaf','h-4 w-4')}</span><b class="tn">${s.phPct}%</b><small>fase ${PH[s.ph][0]}</small></div>
 </div>
 <div class="ev-world${DEMO?' demo':''}">
  ${DEMO?`<p class="ev-demo" role="status"><span class="lc-badge">Demonstrativo</span> Prévia da árvore completa. Seu progresso não muda.</p>`:''}
  <div class="ev-stage${ANIM?' grow':''}">${tree(s)}
   ${PH.map((p,i)=>`<span class="ev-ph" style="top:${[88,62,36,10][i]}%">${p[0]}</span>`).join('')}
   ${s.m.map(x=>nodeBtn(x,s)).join('')}</div>
  <div class="ev-say">${lume('happy','h-[56px] w-[46px]',1)}<p>${esc(DEMO?'Assim fica a árvore quando os 12 marcos se acendem.':say(s))}</p></div>
  <button class="ev-demo-b" data-a="evdemo" aria-pressed="${DEMO}">${ic(DEMO?'back':'eye','h-4 w-4')}${DEMO?'Ver minha árvore':'Prévia da árvore completa'}</button>
 </div>
 <ol class="ev-phases" aria-label="Progresso por fase">${PH.map((p,i)=>{const n=s.m.filter(x=>x.ph===i&&x.ok).length;return `<li class="${n===3?'ok':i===s.ph?'cur':''}"><b>${p[0]}</b><span class="tn">${n}/3</span>${bar(n,3)}</li>`}).join('')}</ol>
 </section>

 ${DEMO?'':`<div class="lsec lc-st" style="--d:1"><h3>Próximos objetivos</h3></div>
 <ul class="ev-list lc-st" style="--d:1">${nexts.map(x=>`<li><button class="ev-row press" data-a="evnode" data-i="${x.i}"><span class="ev-ri">${ic(x.ic,'h-4 w-4')}</span><span class="ev-rt"><b>${esc(x.t)}</b><small class="tn">${fmt(x.val)}/${fmt(x.need)} ${x.u} · ${esc(RW[x.rw][1])}</small>${bar(x.val,x.need)}</span>${ic('arrow','h-4 w-4 ev-ra')}</button></li>`).join('')||'<li class="ev-empty">Todos os marcos foram alcançados.</li>'}
  <li><div class="ev-row"><span class="ev-ri">${ic('trend','h-4 w-4')}</span><span class="ev-rt"><b>Meta da semana</b><small class="tn">${fmt(Math.min(S.wk||0,wkGoal))}/${wkGoal} XP</small>${bar(S.wk||0,wkGoal)}</span></div></li>
  <li><div class="ev-row"><span class="ev-ri">${ic('flame','h-4 w-4')}</span><span class="ev-rt"><b>Meta da sequência</b><small class="tn">${D.st}/${stT} dias seguidos</small>${bar(D.st,stT)}</span></div></li>
  ${((S.lab&&S.lab.rv)||[]).slice(0,3).map(t=>`<li><button class="ev-row press" data-a="nav" data-k="bib"><span class="ev-ri">${ic('refresh','h-4 w-4')}</span><span class="ev-rt"><b>Revisar: ${esc(t)}</b><small>Conceito que ficou para trás numa missão da Comunidade</small></span>${ic('arrow','h-4 w-4 ev-ra')}</button></li>`).join('')}
  ${nextRw?`<li><div class="ev-row"><span class="ev-ri">${ic('trophy','h-4 w-4')}</span><span class="ev-rt"><b>Próxima recompensa</b><small>${esc(nextRw.t)}: ${esc(nextRw.d.toLowerCase())}</small></span></div></li>`:''}</ul>

 <div class="lsec lc-st" style="--d:2"><h3>Marcos recentes</h3></div>
 <ul class="ev-list lc-st" style="--d:2">${recent.length?recent.map(x=>`<li><div class="ev-row"><span class="ev-ri on">${ic(x.ic,'h-4 w-4')}</span><span class="ev-rt"><b>${esc(x.t)}</b><small>${esc(RW[x.rw][1])} na sua árvore</small></span></div></li>`).join(''):'<li class="ev-empty">Conclua sua primeira lição para plantar a semente.</li>'}
  ${log.map(l=>`<li><div class="ev-row"><span class="ev-ri">${ic('check','h-4 w-4')}</span><span class="ev-rt"><b>${esc(l.t)}</b><small>Atividade recente</small></span><span class="ev-xp tn">+${l.xp} XP</span></div></li>`).join('')}</ul>

 <div class="lsec lc-st" style="--d:3"><h3>Recompensas da evolução</h3><span class="mut tn">${all.filter(x=>x.ok).length}/${all.length}</span></div>
 <p class="ev-cap lc-st" style="--d:3">Títulos</p><ul class="ev-rws lc-st" style="--d:3">${titles.map(tile).join('')}</ul>
 <p class="ev-cap lc-st" style="--d:3">Ornamentos da árvore</p><ul class="ev-rws lc-st" style="--d:3">${orns.map(tile).join('')}</ul>
 <button class="ev-link press lc-st" style="--d:3" data-a="nav" data-k="per">${ic('trophy','h-4 w-4')}<span>Conquistas do Perfil: <b class="tn">${D.achs}/${(typeof ACH!=='undefined'?ACH.length:0)}</b></span>${ic('arrow','h-4 w-4')}</button>

 <div class="lsec lc-st" style="--d:4"><h3>Você na comunidade</h3></div>
 <ul class="ev-list lc-st" style="--d:4">
  <li><div class="ev-row"><span class="ev-ri">${ic('com','h-4 w-4')}</span><span class="ev-rt"><b>${D.labDone} ${D.labDone===1?'missão concluída':'missões concluídas'}</b><small>Missões em etapas da Comunidade</small></span></div></li>
  <li><div class="ev-row"><span class="ev-ri">${ic('camera','h-4 w-4')}</span><span class="ev-rt"><b>${D.posts} ${D.posts===1?'relato publicado':'relatos publicados'}</b><small>Comunidade Vision</small></span></div></li>
  <li><div class="ev-row off"><span class="ev-ri">${ic('lock','h-4 w-4')}</span><span class="ev-rt"><b>Ajudar colegas, comentar descobertas e equipes</b><small>Chegam quando a turma estiver conectada a um servidor. <span class="lc-badge">Em desenvolvimento</span></small></span></div></li></ul>`}`}

/* ---------- detalhes do marco ---------- */
function sheet(i){const s=state(false),x=s.m[i];if(!x)return;const m=$('#modal'),sh=m&&m.querySelector('.sheet');if(!sh)return;
 const cls=x.ok?'ok':s.next&&s.next.i===i?'next':'off',g=GO[x.go];
 sh.innerHTML=`<div class="ev-sh"><span class="ev-node big ${cls}" aria-hidden="true">${ic(x.ok||cls==='next'?x.ic:'lock','ev-ic')}</span>
 <p class="ev-sh-ph">Fase ${PH[x.ph][0]} · marco ${i+1} de 12</p><h3 id="m-h" class="text-[22px] leading-tight">${esc(x.t)}</h3><p class="sub mt-1.5">${esc(x.d)}</p>
 <div class="ev-sh-p"><span class="tn">${fmt(x.val)}/${fmt(x.need)} ${x.u}</span><b>${x.ok?'Concluído':cls==='next'?'Próximo marco':'Adormecido'}</b></div>${bar(x.val,x.need)}
 <p class="ev-sh-rw">${ic(RW[x.rw][0]==='raiz'?'leaf':RW[x.rw][0],'h-4 w-4')}<span>Recompensa: <b>${esc(RW[x.rw][1])}</b> na sua árvore</span></p>
 ${x.ok?'':`<button class="btn mt-5 w-full" data-a="evgo" data-g="${x.go}">${esc(g.l)}</button>`}<button class="btn2 mt-2 w-full" data-a="mclose">Fechar</button></div>`;
 m.classList.add('on');m.setAttribute('aria-hidden','false');setTimeout(()=>{const b=sh.querySelector('button');if(b)b.focus()},60)}

A.evnode=b=>{if(DEMO)return;try{FX.tap()}catch(_){}sheet(+b.dataset.i)};
A.evgo=b=>{const g=GO[b.dataset.g];try{closeModal()}catch(_){}if(!g)return;
 if(g.a==='nav')A.nav({dataset:{k:g.k}});else if(A.lctab)A.lctab({dataset:{t:g.t}})};
A.evdemo=()=>{DEMO=!DEMO;ANIM=!calm();rerender();const b=$('[data-a=evdemo]');if(b)b.focus({preventScroll:true})};
function rerender(){const p=$('#lcp');if(!p)return;const w=p.querySelector('.ev');if(!w)return;
 /* redesenha só a seção da Evolução (o ranking abaixo fica como está) */
 const tmp=document.createElement('div');tmp.innerHTML=html();
 let n=w;const old=[];while(n&&!(n.classList&&n.classList.contains('ev-end'))){old.push(n);n=n.nextElementSibling}
 old.forEach(e=>e.remove());const end=p.querySelector('.ev-end');[...tmp.children].forEach(c=>p.insertBefore(c,end));after(false)}

/* ---------- depois de desenhar: crescimento e marcos novos ---------- */
function after(enter){const st=$('.ev-stage');if(!st)return;
 const s=state(false),seen=(S.evo&&typeof S.evo.seen==='number')?S.evo.seen:null;
 if(!calm()&&(enter||ANIM)){st.classList.add('grow');setTimeout(()=>st.classList.remove('grow'),1300)}
 ANIM=false;
 if(!DEMO&&seen!==null&&s.c>seen&&!calm()){/* marcos alcançados desde a última visita florescem */
  s.m.filter(x=>x.ok).slice(seen-s.c).forEach((x,k)=>{const b=st.querySelector(`.ev-node[data-i="${x.i}"]`);if(!b)return;
   setTimeout(()=>{b.classList.add('bloom');try{FX.burst&&FX.burst(b,10)}catch(_){}},700+k*220)})}
 if(!DEMO){S.evo=Object.assign({},S.evo,{seen:s.c});try{save()}catch(_){}}}

window.SapEvo={html:()=>html()+'<span class="ev-end" hidden></span>',after,state,get demo(){return DEMO},reset(){DEMO=false}};
})();
