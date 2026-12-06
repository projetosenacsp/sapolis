/* SApólis · Explorar: "Hora de revisar" e "Para descobrir" (05/12/2026)
   Revisar  = itens reais de S.rev (questões erradas nas lições, via addRev, mais as duas da semente).
   Descobrir = rotas que o estudante priorizou no onboarding e ainda não concluiu (ou a de menor progresso).
   Nada aqui inventa motivo: cada etiqueta vem de um dado salvo. */
(function(){
'use strict';
if(typeof RV==='undefined'||!RV.exp)return;

/* ---------- ícones (traços do Lucide, ISC; mesmo padrão 24×24 e traço do sprite) ---------- */
const SYM={
 landmark:'<line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
 users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
 history:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
 shapes:'<path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z"/><rect x="3" y="14" width="7" height="7" rx="1"/><circle cx="17.5" cy="17.5" r="3.5"/>',
 atom:'<circle cx="12" cy="12" r="1"/><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.52-4.52-9.86-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.52 4.52 9.86 6.54 11.9 4.5Z"/><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z"/>',
 sprout:'<path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/>',
 'pen-line':'<path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/>',
 'flask-conical':'<path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2"/><path d="M6.453 15h11.094"/><path d="M8.5 2h7"/>',
 earth:'<path d="M21.54 15H17a2 2 0 0 0-2 2v4.54"/><path d="M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17"/><path d="M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"/><circle cx="12" cy="12" r="10"/>',
 'book-open':'<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
 zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
 'chevron-right':'<path d="m9 18 6-6-6-6"/>',
 'rotate-ccw':'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>'
};
(function inject(){const sp=[...document.querySelectorAll('svg[width="0"]')].find(s=>s.querySelector('symbol'));if(!sp)return;
 const NS='http://www.w3.org/2000/svg';
 Object.keys(SYM).forEach(k=>{if(document.getElementById('i-rv-'+k))return;const s=document.createElementNS(NS,'symbol');s.id='i-rv-'+k;s.setAttribute('viewBox','0 0 24 24');s.innerHTML=SYM[k];sp.appendChild(s)})})();
const I=(n,c='rv-svg')=>`<svg class="ic ${c}" aria-hidden="true"><use href="#i-rv-${n}"/></svg>`;

/* ícone por disciplina; nas revisões, o tema da questão pode pedir um ícone mais preciso */
const DI={mat:'shapes',red:'pen-line',bio:'sprout',fis:'atom',qui:'flask-conical',geo:'earth',por:'book-open',hist:'landmark'};
const TOPIC=[[/soberan|cidad|povo|democr|direito|assembl|constitu/i,'users'],[/linha do tempo|cronolog|século|\b1[0-9]{3}\b/i,'history']];
const rt=id=>(typeof RM!=='undefined'&&RM[id])||(id==='hist'?HC:null);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- dados ---------- */
const split=r=>{const i=r.t.indexOf(': ');return i>0?[r.t.slice(0,i),r.t.slice(i+2)]:['',r.t]};
const when=d=>d==='hoje'?'Revisão de hoje':'Revisar '+d;
function reviews(){/* hoje primeiro, ordem salva mantida no resto */
 return S.rev.map((r,i)=>({r,i})).sort((a,b)=>(a.r.d!=='hoje')-(b.r.d!=='hoje')||a.i-b.i).map(x=>x.r)}
function discover(){
 const shown=new Set([...document.querySelectorAll('#cont [data-r]')].map(b=>b.dataset.r));shown.add('hist');S.rev.forEach(r=>shown.add(r.r||'hist'));/* rota com revisão pendente já está em "Hora de revisar" *//* "Continue" já leva à História e à rota em andamento */
 const out=[];
 S.ob.subj.forEach(k=>{const r=rt(k);if(r&&!shown.has(r.id)&&prog(r)<100)out.push({id:r.id,at:`data-a="route" data-r="${r.id}"`,t:r.n,s:place(r)+(prog(r)?` · ${prog(r)}%`:''),tag:'Sua escolha',ic:DI[r.id]||'book-open',r})});
 if(S.ob.goals.includes('red'))out.push({id:'lab',at:'data-a="lab"',t:'Treinar Redação',s:'Laboratório de Missões',tag:'Seu objetivo',ic:'pen-line',r:RM.red});
 if(S.ob.level==='dif')out.push({id:'rel',at:'data-a="game" data-g="rel"',t:'Desafio relâmpago',s:'Questões mais difíceis',tag:'Seu nível',ic:'zap',r:{a:'#6D28D9',b:'#C4B5FD'}});
 if(!out.length){const low=ORDER.map(k=>RM[k]).filter(r=>!shown.has(r.id)&&prog(r)<100).sort((a,b)=>prog(a)-prog(b))[0];
  if(low)out.push({id:low.id,at:`data-a="route" data-r="${low.id}"`,t:low.n,s:place(low)+(prog(low)?` · ${prog(low)}%`:''),tag:prog(low)?'Menor progresso':'Ainda não iniciada',ic:DI[low.id]||'book-open',r:low})}
 return out.slice(0,3)}

/* ---------- marcação ---------- */
const tile=(r,icn)=>`<span class="rv-i" style="--a:${r.a};--b:${r.b}" aria-hidden="true">${I(icn)}<span class="rv-ok">${ic('check','rv-svg')}</span></span>`;
function revRow(x,enter){const [area,topic]=split(x),r=rt(x.r||'hist')||HC,icn=(TOPIC.find(p=>p[0].test(topic))||[,DI[r.id]||'book-open'])[1],T=topic.replace(/^./,c=>c.toUpperCase());
 return `<li class="rv-row${enter?' rv-new':''}" data-k="${esc(x.t)}"><div class="rv-in">
 <button class="rv-go press" data-a="route" data-r="${r.id}">${tile(r,icn)}<span class="rv-tx"><span class="rv-t"><span class="rv-tt">${esc(T)}</span>${x.d==='hoje'?'<span class="rv-tag hot">Hoje</span>':''}</span><span class="rv-s">${esc(area||r.n)} · <span class="rv-when">${esc(when(x.d))}</span></span></span>${I('chevron-right','rv-ar')}</button>
 <button class="rv-ck" data-a="revok" aria-label="Marcar como revisado: ${esc(T)}">${ic('check','rv-svg')}</button></div></li>`}
const discRow=x=>`<li class="rv-row"><div class="rv-in"><button class="rv-go press" ${x.at}>${tile(x.r,x.ic)}<span class="rv-tx"><span class="rv-t"><span class="rv-tt">${esc(x.t)}</span><span class="rv-tag">${x.tag}</span></span><span class="rv-s">${esc(x.s)}</span></span>${I('chevron-right','rv-ar')}</button></div></li>`;

let open=false,seen=new Set(),pend=null;/* pend: revisão marcada, ainda com "Desfazer" */
function render(){const box=document.getElementById('recs');if(!box)return;
 const all=reviews(),vis=open?all:all.slice(0,3),more=all.length-3;
 const fresh=seen.size>0;const html=vis.map(x=>revRow(x,fresh&&!seen.has(x.t))).join('');seen=new Set(vis.map(x=>x.t));
 box.innerHTML=`<div class="rv-hd"><div><h2 id="rv-h" class="h2 text-[24px]">Hora de revisar${all.length?` <span class="achn tn">${all.length}</span>`:''}</h2><p class="sub mt-1">Reforce o que aprendeu.</p></div>${more>0?`<button class="rv-all" data-a="revall" aria-expanded="${open}">${open?'Ver menos':'Ver todas'}</button>`:''}</div>
 ${all.length?`<ul class="glass rv-list" role="list">${html}</ul>`:`<p class="rv-empty glass">${ic('check','rv-svg')}<span>Tudo revisado por agora. Quando você errar uma questão numa lição, ela volta aqui.</span></p>`}<p id="rv-live" class="sr-only" aria-live="polite"></p>`;
 box.setAttribute('aria-labelledby','rv-h');
 let d=document.getElementById('disc');if(!d){d=document.createElement('section');d.id='disc';box.after(d)}
 const ds=discover();d.hidden=!ds.length;d.setAttribute('aria-labelledby','dc-h');
 d.innerHTML=ds.length?`<div class="rv-hd"><div><h2 id="dc-h" class="h2 text-[24px]">Para descobrir</h2><p class="sub mt-1">${ds.some(x=>x.tag==='Sua escolha'||x.tag==='Seu objetivo'||x.tag==='Seu nível')?'A partir das suas escolhas.':'Onde você ainda pode avançar.'}</p></div></div><ul class="glass rv-list" role="list">${ds.map(discRow).join('')}</ul>`:''}

const RMv=()=>{try{return FX.calm()}catch(e){return document.documentElement.classList.contains('rm')||matchMedia('(prefers-reduced-motion: reduce)').matches}};
function commit(){if(!pend)return;const p=pend;pend=null;clearTimeout(p.tm);
 const row=[...document.querySelectorAll('#recs .rv-row')].find(r=>r.dataset.k===p.t);
 if(!row||RMv()){render();return}
 row.classList.add('rv-out');let done=false;const fin=()=>{if(done)return;done=true;render()};
 row.addEventListener('transitionend',e=>{if(e.target===row&&e.propertyName==='grid-template-rows')fin()});setTimeout(fin,360)}
A.revok=b=>{const row=b.closest('.rv-row'),t=row&&row.dataset.k;if(!t)return;
 if(pend&&pend.t!==t)commit();
 const i=S.rev.findIndex(r=>r.t===t);if(i<0)return;const item=S.rev[i];S.rev.splice(i,1);save();
 if(typeof FX!=='undefined'&&FX.res)try{FX.res(true)}catch(_){}
 row.classList.add('rv-done');row.querySelector('.rv-when').textContent='Revisado agora';
 b.dataset.a='revundo';b.classList.add('undo');b.setAttribute('aria-label','Desfazer: '+split(item)[1]);b.innerHTML=I('rotate-ccw','rv-svg')+'<span>Desfazer</span>';
 const n=document.querySelector('#rv-h .achn');if(n){n.textContent=S.rev.length;if(!S.rev.length)n.remove()}
 const lv=document.getElementById('rv-live');if(lv)lv.textContent='Revisão marcada como feita: '+split(item)[1]+'. Desfazer disponível por alguns segundos.';
 pend={t,item,i,tm:setTimeout(commit,2800)}};
A.revundo=b=>{if(!pend)return;const p=pend;pend=null;clearTimeout(p.tm);
 if(!S.rev.some(r=>r.t===p.t))S.rev.splice(Math.min(p.i,S.rev.length),0,p.item);save();
 const row=b.closest('.rv-row');if(row){row.classList.remove('rv-done');render()}
 const lv=document.getElementById('rv-live');if(lv)lv.textContent='Revisão restaurada.'};
A.revall=()=>{if(pend)commit();open=!open;render();const b=document.querySelector('#recs .rv-all');if(b)b.focus({preventScroll:true})};

/* o Explorar redesenha o resto; esta seção se redesenha depois dele */
const base=RV.exp;RV.exp=function(){const r=base.apply(this,arguments);if(pend)commit();else render();return r};
if(typeof show==='function'){const _s=show;show=function(k){if(k!=='exp'){open=false;if(pend)commit()}return _s.apply(this,arguments)}}
if(typeof view!=='undefined'&&view==='exp')render();
window.SapRev={render,reviews,discover,get pending(){return pend?pend.t:null},commit};
})();
