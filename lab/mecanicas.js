/* =========================================================
   SApólis Lab · mecânicas reutilizáveis
   Cada mecânica: LabMec.<tipo>(host, dados, {onChange}) → {ready, check, retry, reveal}
   check() → {ok, msgs:[texto], revisar:[conceito]}
   Funciona com toque, mouse e teclado. Respeita movimento reduzido.
   ========================================================= */
(function(){
'use strict';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const say=t=>{try{FX.say(t)}catch(e){}};
const calm=()=>{try{return FX.calm()}catch(e){return false}};
const sfx=n=>{try{if(FX[n])FX[n]()}catch(e){}};
const noop=()=>{};

/* ---------- 1. Conecte as Ideias ---------- */
function conecte(host,d,o){
 const on=o.onChange||noop,P=d.pares,rl=d.rotulos||['Conceito','Relação'];
 let R=shuf(P.map((p,i)=>i));if(P.length>1)while(R.every((r,k)=>r==k))R=shuf(R);
 let link={},sel=null,res={},fresh=null;
 host.innerHTML=`<div class="lx-con"><svg class="lx-lines" aria-hidden="true"></svg>
  <div class="lx-col" role="group" aria-label="${esc(rl[0])}"><p class="lx-colh">${esc(rl[0])}</p>${P.map((p,i)=>`<button type="button" class="lx-node lx-l" data-l="${i}">${esc(p[0])}</button>`).join('')}</div>
  <div class="lx-col" role="group" aria-label="${esc(rl[1])}"><p class="lx-colh">${esc(rl[1])}</p>${R.map(i=>`<button type="button" class="lx-node lx-r" data-r="${i}">${esc(P[i][1])}</button>`).join('')}</div></div>
  <p class="lx-help">Toque em um item da esquerda e depois no da direita.</p>`;
 const wrap=host.querySelector('.lx-con'),svg=wrap.querySelector('svg');
 const nodeL=l=>wrap.querySelector(`[data-l="${l}"]`),nodeR=r=>wrap.querySelector(`[data-r="${r}"]`);
 function draw(){if(!wrap.isConnected)return;const w=wrap.getBoundingClientRect();svg.setAttribute('viewBox',`0 0 ${w.width} ${w.height}`);
  svg.innerHTML=Object.keys(link).map(l=>{const a=nodeL(l).getBoundingClientRect(),b=nodeR(link[l]).getBoundingClientRect(),x1=a.right-w.left,y1=a.top+a.height/2-w.top,x2=b.left-w.left,y2=b.top+b.height/2-w.top,mx=(x1+x2)/2,st=res[l]===true?'ok':res[l]===false?'bad':'';
   return `<path class="lx-ln ${st} ${fresh==l&&!calm()?'new':''}" pathLength="1" d="M${x1.toFixed(1)} ${y1.toFixed(1)} C${mx.toFixed(1)} ${y1.toFixed(1)} ${mx.toFixed(1)} ${y2.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}"/>`}).join('');fresh=null}
 function paint(){
  P.forEach((p,i)=>{const b=nodeL(i),r=link[i];b.classList.toggle('on',sel==String(i));b.classList.toggle('linked',r!=null);b.classList.toggle('ok',res[i]===true);b.classList.toggle('bad',res[i]===false);
   b.setAttribute('aria-pressed',String(sel==String(i)));b.setAttribute('aria-label',`${p[0]}. ${r!=null?'Ligado a: '+P[r][1]:'Sem ligação'}${res[i]===true?'. Correto':res[i]===false?'. Revise':''}`)});
  R.forEach(i=>{const b=nodeR(i),l=Object.keys(link).find(k=>link[k]==i);b.classList.toggle('linked',l!=null);b.classList.toggle('ok',l!=null&&res[l]===true);b.classList.toggle('bad',l!=null&&res[l]===false);
   b.setAttribute('aria-label',`${P[i][1]}. ${l!=null?'Ligado a: '+P[l][0]:'Sem ligação'}`)});
  draw()}
 host.addEventListener('click',e=>{const b=e.target.closest('.lx-node');if(!b)return;
  if(b.dataset.l!=null){const l=b.dataset.l;if(res[l]===true)return;sel=sel===l?null:l;sfx('tap');if(sel!=null)say('Selecionado: '+P[l][0]+'. Agora escolha a relação.')}
  else{const r=+b.dataset.r,owner=Object.keys(link).find(k=>link[k]==r);
   if(owner!=null&&res[owner]===true)return;
   if(sel==null){if(owner!=null){delete link[owner];delete res[owner];say('Ligação desfeita')}}
   else{if(owner!=null){delete link[owner];delete res[owner]}link[sel]=r;delete res[sel];fresh=sel;sfx('link');say(P[sel][0]+' ligado a '+P[r][1]);sel=null}}
  paint();on()});
 if(window.ResizeObserver){const ro=new ResizeObserver(()=>{if(!wrap.isConnected){ro.disconnect();return}draw()});ro.observe(wrap)}
 requestAnimationFrame(paint);
 return{
  ready:()=>Object.keys(link).length===P.length,
  check(){P.forEach((p,i)=>{res[i]=link[i]==i});paint();const bad=P.map((p,i)=>i).filter(i=>!res[i]);
   if(!bad.length&&!calm())wrap.classList.add('lx-glow');
   return{ok:!bad.length,msgs:bad.map(i=>`${P[i][0]} → ${P[i][1]}. ${P[i][2]||''}`),revisar:bad.map(i=>P[i][0])}},
  retry(){Object.keys(res).forEach(l=>{if(res[l]===false){delete link[l];delete res[l]}});sel=null;paint()},
  reveal(){P.forEach((p,i)=>{link[i]=i;res[i]=true});sel=null;paint()},
  explain:()=>P.map(p=>`${p[0]} → ${p[1]}. ${p[2]||''}`)}
}

/* ---------- 2. Linha do Tempo Viva ---------- */
function linha(host,d,o){
 const on=o.onChange||noop,E=d.eventos.map((e,i)=>({i,ano:+e[0],t:e[1],x:e[2]||'',rot:e[3]||String(e[0])}));
 const cor=E.slice().sort((a,b)=>a.ano-b.ano).map(e=>e.i);let ord=shuf(E.map(e=>e.i));if(E.length>1)while(ord.join()==cor.join())ord=shuf(ord);
 let flag={},done=false,drag=null;
 host.innerHTML=`<ol class="lx-tl" aria-label="Acontecimentos, do primeiro ao último"></ol><p class="lx-help">Arraste pela alça ou use as setas.</p>`;
 const list=host.querySelector('.lx-tl');
 const item=(id,k)=>{const e=E[id],n=ord.length;return `<li class="lx-ev ${flag[id]===true?'ok':flag[id]===false?'bad':''}" data-i="${id}">
  <span class="lx-grip" aria-hidden="true"><i></i><i></i><i></i></span>
  <div class="lx-evb"><span class="lx-yr">${esc(e.rot)}</span><p class="lx-evt">${esc(e.t)}</p>${done&&e.x?`<p class="lx-evx">${esc(e.x)}</p>`:''}</div>
  ${done?'':`<span class="lx-mv"><button type="button" data-mv="-1" aria-label="Mover “${esc(e.t)}” para cima" ${k==0?'disabled':''}>▲</button><button type="button" data-mv="1" aria-label="Mover “${esc(e.t)}” para baixo" ${k==n-1?'disabled':''}>▼</button></span>`}</li>`};
 function render(){list.innerHTML=ord.map(item).join('');list.classList.toggle('done',done)}
 function sync(){ord=[...list.children].map(li=>+li.dataset.i);[...list.children].forEach((li,k)=>{const b=li.querySelectorAll('[data-mv]');if(b.length){b[0].disabled=k==0;b[1].disabled=k==ord.length-1}})}
 function flip(fn){const before={};[...list.children].forEach(li=>before[li.dataset.i]=li.getBoundingClientRect().top);fn();if(calm())return;
  [...list.children].forEach(li=>{const b=before[li.dataset.i];if(b==null||li===(drag&&drag.li))return;const dy=b-li.getBoundingClientRect().top;if(Math.abs(dy)>1)li.animate([{transform:`translateY(${dy}px)`},{transform:'none'}],{duration:220,easing:'cubic-bezier(.23,1,.32,1)'})})}
 host.addEventListener('click',e=>{const b=e.target.closest('[data-mv]');if(!b||done)return;const id=+b.closest('li').dataset.i,k=ord.indexOf(id),j=k+(+b.dataset.mv);if(j<0||j>=ord.length)return;
  flip(()=>{[ord[k],ord[j]]=[ord[j],ord[k]];flag={};render()});sfx('snap');say(`${E[id].t}: posição ${j+1} de ${ord.length}`);
  const nb=list.querySelector(`[data-i="${id}"] [data-mv="${b.dataset.mv}"]`);(nb&&!nb.disabled?nb:list.querySelector(`[data-i="${id}"] [data-mv]:not(:disabled)`))?.focus();on()});
 list.addEventListener('pointerdown',e=>{const li=e.target.closest('li');if(!li||done||e.target.closest('button'))return;if(!e.target.closest('.lx-grip')&&e.pointerType!=='mouse')return;
  e.preventDefault();drag={li,y:e.clientY};try{li.setPointerCapture(e.pointerId)}catch(_){}li.classList.add('drag');if(Object.keys(flag).length){flag={};[...list.children].forEach(x=>x.classList.remove('ok','bad'))}});
 list.addEventListener('pointermove',e=>{if(!drag)return;const li=drag.li;let dy=e.clientY-drag.y;const nx=li.nextElementSibling,pv=li.previousElementSibling,G=8;
  if(nx&&dy>nx.offsetHeight/2+G){const h=nx.offsetHeight+G;flip(()=>list.insertBefore(nx,li));drag.y+=h;dy-=h;sync();sfx('tap')}
  else if(pv&&dy<-(pv.offsetHeight/2+G)){const h=pv.offsetHeight+G;flip(()=>list.insertBefore(li,pv));drag.y-=h;dy+=h;sync();sfx('tap')}
  li.style.transform=`translateY(${dy}px)`});
 const end=()=>{if(!drag)return;const li=drag.li;li.classList.remove('drag');const t=li.style.transform;li.style.transform='';if(t&&!calm())li.animate([{transform:t},{transform:'none'}],{duration:180,easing:'cubic-bezier(.23,1,.32,1)'});drag=null;sync();sfx('snap');on()};
 list.addEventListener('pointerup',end);list.addEventListener('pointercancel',end);
 render();
 return{
  ready:()=>true,
  check(){sync();flag={};ord.forEach((id,k)=>flag[id]=id===cor[k]);const bad=ord.filter(id=>!flag[id]);if(!bad.length)done=true;render();
   return{ok:!bad.length,msgs:bad.length?[`${bad.length} ${bad.length>1?'acontecimentos estão':'acontecimento está'} fora do lugar: ${bad.map(id=>'“'+E[id].t+'”').join(', ')}.`]:[],revisar:bad.map(id=>E[id].t)}},
  retry(){flag={};render()},
  reveal(){ord=cor.slice();flag={};ord.forEach(id=>flag[id]=true);done=true;render()},
  explain:()=>cor.map(id=>`${E[id].rot}: ${E[id].t}. ${E[id].x}`)}
}

/* ---------- 3. Monte o Conhecimento ---------- */
function monte(host,d,o){
 const on=o.onChange||noop,parts=String(d.texto).split(/\[([^\]]+)\]/),ans=parts.filter((_,i)=>i%2).map(s=>s.trim());
 const pcs=shuf([...ans.map((t,k)=>({k:'a'+k,t})),...(d.distratores||[]).filter(Boolean).map((t,k)=>({k:'d'+k,t:String(t).trim()}))]);
 let fill=ans.map(()=>null),res=ans.map(()=>null),skip=false,drag=null;
 const P=k=>pcs.find(p=>p.k===k);
 host.innerHTML=`<p class="lx-sent"></p><div class="lx-bank" role="group" aria-label="Peças"></div><p class="lx-help">Toque numa peça para encaixar. Toque num espaço preenchido para devolver.</p>`;
 const sent=host.querySelector('.lx-sent'),bank=host.querySelector('.lx-bank');
 function render(){let s=0;sent.innerHTML=parts.map((t,i)=>{if(i%2==0)return esc(t);const k=s++,p=fill[k]?P(fill[k]):null;
   return `<button type="button" class="lx-slot ${p?'full':''} ${res[k]===true?'ok':res[k]===false?'bad':''}" data-s="${k}" aria-label="Espaço ${k+1}: ${p?esc(p.t):'vazio'}">${p?esc(p.t):'<span aria-hidden="true">&nbsp;</span>'}</button>`}).join('');
  bank.innerHTML=pcs.map(p=>`<button type="button" class="lx-pc ${fill.includes(p.k)?'used':''}" data-p="${p.k}" ${fill.includes(p.k)?'tabindex="-1" aria-hidden="true"':''}>${esc(p.t)}</button>`).join('')}
 function place(pk,slot){if(slot==null)slot=fill.indexOf(null);if(slot<0||res[slot]===true)return false;const prev=fill.indexOf(pk);if(prev>-1)fill[prev]=null;fill[slot]=pk;res[slot]=null;render();sfx('snap');
  const el=sent.querySelector(`[data-s="${slot}"]`);if(el&&!calm())el.animate([{transform:'scale(.9)'},{transform:'scale(1.04)'},{transform:'none'}],{duration:260,easing:'cubic-bezier(.32,1.2,.5,1)'});
  say(`${P(pk).t} no espaço ${slot+1}`);on();return true}
 host.addEventListener('click',e=>{if(skip){skip=false;return}const pc=e.target.closest('.lx-pc'),sl=e.target.closest('.lx-slot');
  if(pc&&!pc.classList.contains('used')){if(!place(pc.dataset.p))say('Todos os espaços estão preenchidos. Toque num espaço para liberar.');return}
  if(sl){const k=+sl.dataset.s;if(fill[k]&&res[k]!==true){const t=P(fill[k]).t;fill[k]=null;res[k]=null;render();sfx('tap');say(t+' voltou para as peças');on()}}});
 bank.addEventListener('pointerdown',e=>{const pc=e.target.closest('.lx-pc');if(!pc||pc.classList.contains('used'))return;drag={pc,x:e.clientX,y:e.clientY,g:null};try{pc.setPointerCapture(e.pointerId)}catch(_){}});
 bank.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.g&&Math.hypot(dx,dy)<6)return;
  if(!drag.g){const r=drag.pc.getBoundingClientRect(),g=drag.pc.cloneNode(true);g.classList.add('lx-ghost');g.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px`;document.body.appendChild(g);drag.g=g;drag.ox=r.left;drag.oy=r.top;drag.pc.classList.add('lift')}
  drag.g.style.transform=`translate(${dx}px,${dy}px) rotate(-2deg)`;const t=document.elementFromPoint(e.clientX,e.clientY),sl=t&&t.closest&&t.closest('.lx-slot');sent.querySelectorAll('.lx-slot').forEach(s=>s.classList.toggle('hover',s===sl))});
 const end=e=>{if(!drag)return;const g=drag.g,pc=drag.pc;drag=null;if(!g)return;skip=true;setTimeout(()=>{skip=false},0);g.remove();pc.classList.remove('lift');
  const t=document.elementFromPoint(e.clientX,e.clientY),sl=t&&t.closest&&t.closest('.lx-slot');sent.querySelectorAll('.lx-slot').forEach(s=>s.classList.remove('hover'));
  if(sl&&host.contains(sl)){const k=+sl.dataset.s;if(res[k]===true)return;place(pc.dataset.p,k)}};
 bank.addEventListener('pointerup',end);bank.addEventListener('pointercancel',e=>{if(drag&&drag.g)drag.g.remove();if(drag)drag.pc.classList.remove('lift');drag=null});
 render();
 return{
  ready:()=>fill.every(Boolean),
  check(){res=fill.map((pk,k)=>!!pk&&P(pk).t.toLowerCase()===ans[k].toLowerCase());render();const bad=res.map((r,k)=>r?-1:k).filter(k=>k>-1);
   return{ok:!bad.length,msgs:bad.map(k=>`O espaço ${k+1} não está certo: “${fill[k]?P(fill[k]).t:'vazio'}” não completa essa parte.`),revisar:bad.map(k=>ans[k])}},
  retry(){res=res.map((r,k)=>{if(r===false){fill[k]=null;return null}return r});render()},
  reveal(){fill=ans.map((t,k)=>'a'+k);res=ans.map(()=>true);render()},
  explain:()=>[parts.map((t,i)=>i%2?t.toUpperCase():t).join('')+(d.expl?' '+d.expl:'')]}
}

/* ---------- 4. Descubra o Conceito (regiões numa ilustração) ---------- */
const CENAS={
 industrial:()=>`<svg class="lx-scene" viewBox="0 0 340 210" role="group" aria-label="Ilustração de uma cidade">
 <rect class="sk" x="0" y="0" width="340" height="210" rx="18"/><circle class="sun" cx="300" cy="34" r="16"/>
 <path class="hill" d="M0 150 Q60 112 120 140 T240 132 T340 140 V210 H0Z"/><rect class="gr" x="0" y="168" width="340" height="42"/>
 <g class="lx-rg" data-g="castelo" tabindex="0" role="button" aria-pressed="false"><rect class="lx-hit" x="6" y="78" width="64" height="72" rx="10"/>
  <rect class="c2" x="16" y="104" width="44" height="40"/><rect class="c1" x="12" y="92" width="16" height="52"/><rect class="c1" x="48" y="92" width="16" height="52"/>
  <path class="c1" d="M12 92h4v-6h4v6h4v-6h4v6" /><path class="c1" d="M48 92h4v-6h4v6h4v-6h4v6"/><path class="c3" d="M32 144v-14a6 6 0 0 1 12 0v14z"/><circle class="lx-bd" cx="38" cy="84" r="9"/><path class="lx-ck" d="M34 84l3 3 5-6"/></g>
 <g class="lx-rg" data-g="moinho" tabindex="0" role="button" aria-pressed="false"><rect class="lx-hit" x="78" y="74" width="60" height="96" rx="10"/>
  <path class="c2" d="M100 168l4-58h10l4 58z"/><g class="blade"><path class="c3" d="M109 108l-26-22 6-6z"/><path class="c3" d="M109 108l22-26 6 6z"/><path class="c3" d="M109 108l26 22-6 6z"/><path class="c3" d="M109 108l-22 26-6-6z"/></g><circle class="c1" cx="109" cy="108" r="4"/><circle class="lx-bd" cx="128" cy="82" r="9"/><path class="lx-ck" d="M124 82l3 3 5-6"/></g>
 <g class="lx-rg" data-g="fabrica" tabindex="0" role="button" aria-pressed="false"><rect class="lx-hit" x="146" y="22" width="96" height="148" rx="10"/>
  <circle class="sm" cx="216" cy="44" r="10"/><circle class="sm" cx="228" cy="32" r="8"/><circle class="sm" cx="206" cy="30" r="7"/>
  <rect class="c1" x="208" y="58" width="14" height="70"/><path class="c2" d="M152 168v-50l22 -14v14l22-14v14l22-14v64z"/><rect class="w" x="160" y="132" width="12" height="12" rx="2"/><rect class="w" x="182" y="132" width="12" height="12" rx="2"/><rect class="w" x="204" y="132" width="12" height="12" rx="2"/><circle class="lx-bd" cx="232" cy="64" r="9"/><path class="lx-ck" d="M228 64l3 3 5-6"/></g>
 <g class="lx-rg" data-g="vila" tabindex="0" role="button" aria-pressed="false"><rect class="lx-hit" x="248" y="100" width="88" height="70" rx="10"/>
  <path class="c3" d="M252 168v-34l11-10 11 10v34z"/><path class="c2" d="M274 168v-34l11-10 11 10v34z"/><path class="c3" d="M296 168v-34l11-10 11 10v34z"/><path class="c2" d="M318 168v-30l8-8 8 8v30z"/>
  <rect class="w" x="259" y="146" width="8" height="10" rx="1"/><rect class="w" x="281" y="146" width="8" height="10" rx="1"/><rect class="w" x="303" y="146" width="8" height="10" rx="1"/><circle class="lx-bd" cx="322" cy="112" r="9"/><path class="lx-ck" d="M318 112l3 3 5-6"/></g>
 <g class="lx-rg" data-g="trem" tabindex="0" role="button" aria-pressed="false"><rect class="lx-hit" x="60" y="164" width="190" height="42" rx="10"/>
  <rect class="rl" x="40" y="198" width="240" height="3" rx="1.5"/><circle class="sm" cx="92" cy="166" r="6"/><circle class="sm" cx="84" cy="160" r="5"/>
  <rect class="c1" x="88" y="172" width="8" height="10"/><path class="c1" d="M78 196v-16h46v-10h16v26z"/><rect class="c2" x="144" y="178" width="40" height="18" rx="3"/><rect class="c2" x="188" y="178" width="40" height="18" rx="3"/>
  <circle class="wh" cx="92" cy="198" r="5"/><circle class="wh" cx="116" cy="198" r="5"/><circle class="wh" cx="154" cy="198" r="4"/><circle class="wh" cx="174" cy="198" r="4"/><circle class="wh" cx="198" cy="198" r="4"/><circle class="wh" cx="218" cy="198" r="4"/><circle class="lx-bd" cx="240" cy="176" r="9"/><path class="lx-ck" d="M236 176l3 3 5-6"/></g>
 </svg>`};
function descubra(host,d,o){
 const on=o.onChange||noop,G=d.regioes,sel=new Set(),res={};
 host.innerHTML=`<div class="lx-scw">${(CENAS[d.cena]||CENAS.industrial)()}</div><p class="lx-help">Toque nas partes da imagem. Toque de novo para desmarcar.</p><div class="lx-picked" aria-live="polite"></div>`;
 const svg=host.querySelector('svg'),picked=host.querySelector('.lx-picked');
 G.forEach(g=>{const el=svg.querySelector(`[data-g="${g.id}"]`);if(el)el.setAttribute('aria-label',g.nome)});
 function paint(){G.forEach(g=>{const el=svg.querySelector(`[data-g="${g.id}"]`);if(!el)return;const s=sel.has(g.id);el.classList.toggle('on',s);el.classList.toggle('ok',res[g.id]===true);el.classList.toggle('bad',res[g.id]===false);el.setAttribute('aria-pressed',String(s))});
  picked.innerHTML=sel.size?G.filter(g=>sel.has(g.id)).map(g=>`<span class="lx-chip ${res[g.id]===true?'ok':res[g.id]===false?'bad':''}">${esc(g.nome)}</span>`).join(''):'<span class="lx-chip ghost">Nada marcado ainda</span>'}
 const tog=el=>{const id=el.dataset.g;if(res[id]===true)return;if(sel.has(id)){sel.delete(id)}else{sel.add(id);if(!calm())el.animate([{transform:'scale(1)'},{transform:'scale(1.04)'},{transform:'scale(1)'}],{duration:240,easing:'cubic-bezier(.32,1.2,.5,1)'})}delete res[id];sfx('tap');paint();say((sel.has(id)?'Marcado: ':'Desmarcado: ')+(G.find(g=>g.id==id)||{}).nome);on()};
 svg.addEventListener('click',e=>{const el=e.target.closest('.lx-rg');if(el)tog(el)});
 svg.addEventListener('keydown',e=>{const el=e.target.closest('.lx-rg');if(el&&(e.key==='Enter'||e.key===' ')){e.preventDefault();tog(el)}});
 paint();
 return{
  ready:()=>sel.size>0,
  check(){const wrong=G.filter(g=>sel.has(g.id)&&!g.ok),miss=G.filter(g=>g.ok&&!sel.has(g.id));G.forEach(g=>{if(sel.has(g.id))res[g.id]=!!g.ok});paint();
   const msgs=wrong.map(g=>`${g.nome}: ${g.x}`);if(miss.length)msgs.push(`Ainda ${miss.length>1?'faltam '+miss.length+' elementos':'falta 1 elemento'} ligado${miss.length>1?'s':''} à indústria.`);
   return{ok:!wrong.length&&!miss.length,msgs,revisar:[...wrong,...miss].map(g=>g.nome)}},
  retry(){G.forEach(g=>{if(res[g.id]===false){sel.delete(g.id);delete res[g.id]}});paint()},
  reveal(){sel.clear();G.forEach(g=>{delete res[g.id];if(g.ok){sel.add(g.id);res[g.id]=true}});paint()},
  explain:()=>G.filter(g=>g.ok).map(g=>`${g.nome}: ${g.x}`)}
}

/* ---------- 5. Investigação com evidências ---------- */
function investiga(host,d,o){
 const on=o.onChange||noop,g=d.grafico,C=d.conclusoes,Ev=d.evidencias,max=Math.max(...g.serie.map(s=>s[1]));
 let con=null,ev=new Set(),res=null;const W=300,H=150,bw=W/g.serie.length;
 host.innerHTML=`<figure class="lx-chart"><figcaption><b>${esc(g.titulo)}</b><span class="lx-note">${esc(g.nota||'')}</span></figcaption>
  <svg viewBox="0 0 ${W} ${H+28}" role="img" aria-label="${esc(g.titulo)}: ${g.serie.map(s=>s[0]+', '+s[1]+' '+(g.unidade||'')).join('; ')}">
  ${g.serie.map((s,i)=>{const h=Math.max(4,s[1]/max*(H-22)),x=i*bw+bw*.2,y=H-h;return `<g class="lx-bar" style="--d:${i}"><rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw*.6).toFixed(1)}" height="${h.toFixed(1)}" rx="6"/><text class="v" x="${(x+bw*.3).toFixed(1)}" y="${(y-6).toFixed(1)}">${s[1]}</text><text class="k" x="${(x+bw*.3).toFixed(1)}" y="${H+18}">${esc(s[0])}</text></g>`}).join('')}</svg>
  ${g.unidade?`<p class="lx-unit">Em ${esc(g.unidade)}</p>`:''}</figure>
  <p class="lx-q">1. ${esc(d.pergunta)}</p><div class="lx-opts" role="radiogroup" aria-label="Conclusão">${C.map((c,i)=>`<button type="button" class="lx-opt" role="radio" aria-checked="false" data-c="${i}"><span class="lx-dot" aria-hidden="true"></span>${esc(c[0])}</button>`).join('')}</div>
  <p class="lx-q">2. Marque as evidências que sustentam a conclusão.</p><div class="lx-opts" role="group" aria-label="Evidências">${Ev.map((e,i)=>`<button type="button" class="lx-opt sq" role="checkbox" aria-checked="false" data-e="${i}"><span class="lx-dot" aria-hidden="true"></span>${esc(e[0])}</button>`).join('')}</div>`;
 function paint(){host.querySelectorAll('[data-c]').forEach(b=>{const i=+b.dataset.c;b.setAttribute('aria-checked',String(con===i));b.classList.toggle('bad',!!res&&con===i&&!C[i][1]);b.classList.toggle('ok',!!res&&con===i&&!!C[i][1])});
  host.querySelectorAll('[data-e]').forEach(b=>{const i=+b.dataset.e,s=ev.has(i);b.setAttribute('aria-checked',String(s));b.classList.toggle('ok',!!res&&s&&!!Ev[i][1]);b.classList.toggle('bad',!!res&&s&&!Ev[i][1])})}
 host.addEventListener('click',e=>{const c=e.target.closest('[data-c]'),v=e.target.closest('[data-e]');if(c){con=+c.dataset.c;res=null;sfx('tap')}if(v){const i=+v.dataset.e;ev.has(i)?ev.delete(i):ev.add(i);res=null;sfx('tap')}if(c||v){paint();on()}});
 return{
  ready:()=>con!=null&&ev.size>0,
  check(){res=true;paint();const cOk=!!C[con][1],wrong=[...ev].filter(i=>!Ev[i][1]),miss=Ev.map((e,i)=>i).filter(i=>Ev[i][1]&&!ev.has(i)),msgs=[];
   if(!cOk)msgs.push('A conclusão escolhida não combina com o gráfico. Compare os valores de cada período.');wrong.forEach(i=>msgs.push(`${Ev[i][0]} ${Ev[i][2]||''}`));if(miss.length)msgs.push('Há outra evidência que também sustenta a conclusão.');
   return{ok:cOk&&!wrong.length&&!miss.length,msgs,revisar:cOk?[]:['Leitura de gráficos']}},
  retry(){if(con!=null&&!C[con][1])con=null;[...ev].forEach(i=>{if(!Ev[i][1])ev.delete(i)});res=null;paint()},
  reveal(){con=C.findIndex(c=>c[1]);ev=new Set(Ev.map((e,i)=>i).filter(i=>Ev[i][1]));res=true;paint()},
  explain:()=>[C.find(c=>c[1])[0]+'.',...Ev.filter(e=>e[1]).map(e=>`${e[0]} ${e[2]||''}`)]}
}

window.LabMec={conecte,linha,monte,descubra,investiga,
 NOMES:{conecte:'Conecte as Ideias',linha:'Linha do Tempo Viva',monte:'Monte o Conhecimento',descubra:'Descubra o Conceito',investiga:'Investigação'},
 esc,shuf};
})();
