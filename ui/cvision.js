/* =========================================================
   SApólis · Comunidade Vision (03/12/2026)
   Rede social educativa DEMONSTRATIVA, funcional só neste navegador.
   Extensão da SApólis Vision: não substitui o Vision nem a Comunidade, sem aba nova.
   Entrada: Explorar → Descubra São Paulo → "Explorar Comunidade Vision",
   e "Compartilhar descoberta" na tela de descoberta do Vision.
   Navegação própria (pilha de estados) dentro da tela interna #v-in; "Voltar" sempre
   retorna à origem. Dados em ui/cvision-data.js (CVData).
   ========================================================= */
(function(){
'use strict';
const C=window.CVData;if(!C)return;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const calm=()=>{try{return reduced()}catch(e){return matchMedia('(prefers-reduced-motion: reduce)').matches}};
const tap=()=>{try{FX.tap&&FX.tap()}catch(e){}};
const spring=()=>getComputedStyle(document.documentElement).getPropertyValue('--spring').trim()||'ease-out';

/* ---------- ícones novos no sprite (mesmo traço dos existentes) ---------- */
(function icons(){const host=document.getElementById('i-star');if(!host||document.getElementById('i-heart'))return;
 host.parentNode.insertAdjacentHTML('beforeend',
 '<symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9.2-8.6C1.3 8.4 3.1 5 6.4 5c2 0 3.3 1.1 4.1 2.3h3C14.3 6.1 15.6 5 17.6 5c3.3 0 5.1 3.4 3.6 6.4C19 15.6 12 20 12 20z"/></symbol>'+
 '<symbol id="i-chat" viewBox="0 0 24 24"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V17h0A2.5 2.5 0 0 1 4 14.5z"/></symbol>'+
 '<symbol id="i-mark" viewBox="0 0 24 24"><path d="M6.5 4h11v16.5L12 16.6l-5.5 3.9z"/></symbol>'+
 '<symbol id="i-share" viewBox="0 0 24 24"><path d="M12 15V4M8 8l4-4 4 4M5 13v5.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V13"/></symbol>'+
 '<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>'+
 '<symbol id="i-dots" viewBox="0 0 24 24"><circle cx="5.5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18.5" cy="12" r="1.3"/></symbol>'+
 '<symbol id="i-trash" viewBox="0 0 24 24"><path d="M5 7h14M10 7V4.5h4V7M7 7l1 13h8l1-13"/></symbol>'+
 '<symbol id="i-flag" viewBox="0 0 24 24"><path d="M6 21V4M6 4h11l-2 4 2 4H6"/></symbol>')})();

const TYPES={lugar:{n:'Lugar',ic:'pin',d:'Um lugar de São Paulo que te ensinou algo'},aprendizado:{n:'Aprendizado',ic:'spark',d:'Algo que você aprendeu e quer guardar'},leitura:{n:'Leitura',ic:'book',d:'Um livro ou texto ligado ao ENEM'}};
const THEMES=['Urbanização e desigualdade social','Meio ambiente e sustentabilidade','Cidadania e direitos humanos','Cultura e identidade brasileira','Ciência e tecnologia','Linguagem e comunicação','Memória e história'];
const STARTERS=['Hoje eu descobri que…','O que mais me surpreendeu foi…','Isso me lembrou da aula de…','Uma pergunta que ficou foi…'];
const ASK={lugar:['O que você viu de diferente nesse lugar?','Que disciplina aparece nele?'],aprendizado:['Como você explicaria isso para um colega?','Onde isso cai no ENEM?'],leitura:['Que trecho ou ideia ficou com você?','Como usar isso como repertório na redação?']};
const FILTERS=[['para','Para você'],['desc','Descobertas'],['lug','Lugares'],['leit','Leituras'],['seg','Seguindo']];
const LUMI={feed:'Vamos descobrir o que outras pessoas aprenderam?',make:'Qual descoberta você quer compartilhar?',keep:'Agora você pode revisitar esse conhecimento quando quiser!'};

/* ---------- conquistas pedagógicas (XP uma única vez cada; curtir e postar não geram XP ilimitado) ---------- */
const mine=()=>C.state.posts;
const ACHS=[
 {id:'cv:cult',n:'Explorador Cultural',d:'Conheça 3 lugares pela Comunidade Vision',need:3,ic:'pin',val:()=>C.state.seen.places.length},
 {id:'cv:leit',n:'Leitor Curioso',d:'Publique uma leitura com autor e tema do ENEM',need:1,ic:'book',val:()=>mine().filter(p=>p.type==='leitura'&&p.book&&p.book.a&&p.book.theme).length},
 {id:'cv:inv',n:'Investigador Urbano',d:'Abra 2 lições a partir de descobertas da comunidade',need:2,ic:'search',val:()=>C.state.seen.lessons.length},
 {id:'cv:comp',n:'Compartilhando Conhecimento',d:'Publique uma descoberta ligada a um lugar ou disciplina',need:1,ic:'share',val:()=>mine().filter(p=>p.place||p.subj).length}];
const XP=30;
function checkAch(){ACHS.forEach(a=>{if(!C.state.ach[a.id]&&a.val()>=a.need){C.state.ach[a.id]=Date.now();C.save();C.notif('Conquista desbloqueada: '+a.n,{v:'me'});
 if(typeof award==='function')award(a.id,XP,'Comunidade Vision · '+a.n)}})}

/* ---------- navegação própria: pilha de estados ---------- */
/* Estado central (community.*): o feed (community.feed) vive na aba Comunidade, dentro de "Aprender é melhor juntos";
   publicação, perfil, criação, salvos etc. são telas internas empilhadas, e "Voltar" retorna ao contexto anterior. */
const FEED={v:'feed',f:'para'};
const NAV={stack:[],ret:null,retLabel:'Comunidade'};
const live=()=>typeof view!=='undefined'&&view==='in'&&!!document.querySelector('#v-in > .cv');
const cur=()=>live()&&NAV.stack.length?NAV.stack[NAV.stack.length-1]:FEED;
const LBL={com:'Comunidade',exp:'Explorar',bib:'Biblioteca',des:'Desafios',per:'Perfil'};
function toFeed(o){o=o||{};NAV.stack=[];NAV.ret=null;if(o.f)FEED.f=o.f;if(o.flash)FEED.flash=o.flash;
 if(window.SapLab&&SapLab.showFeed)SapLab.showFeed();else go('com')}
function open(ret,retLabel,first){if(!first||first.v==='feed'){toFeed();return}NAV.stack=[first];NAV.ret=ret;NAV.retLabel=retLabel||'Voltar';draw()}
function push(st){if(!live()||!NAV.stack.length){const from=view,y=sc.scrollTop,k=LBL[from]?from:prevV;
  NAV.stack=[st];NAV.retLabel=LBL[k]||'Voltar';NAV.ret=()=>{if(k==='com'&&window.SapLab)SapLab.showFeed();else go(k);requestAnimationFrame(()=>{sc.scrollTop=y})};draw();return}
 const c=NAV.stack[NAV.stack.length-1];c.y=sc.scrollTop;NAV.stack.push(st);draw()}
function pop(){closeMenus();NAV.stack.pop();if(!NAV.stack.length){const r=NAV.ret;NAV.ret=null;if(r)r();else toFeed();return}draw(true)}
function backLabel(){return NAV.stack.length>1?'Voltar':NAV.retLabel}
function redraw(){if(live())draw(true);else if(view==='com'&&window.SapLab&&SapLab.tab==='cv')SapLab.panel()}
function draw(restore){const s=NAV.stack[NAV.stack.length-1];if(!s||s.v==='feed'){toFeed();return}const html=`<div class="cv" data-cv="${s.v}">${bk(backLabel())}${VIEW[s.v](s)}</div>`;
 screen(html,'exp',pop,()=>{AFTER[s.v]&&AFTER[s.v](s);loadImgs();if(restore&&s.y)sc.scrollTop=s.y})}

/* ---------- peças ---------- */
const av=(p,c='')=>`<span class="cv-av ${c}" style="--c:${p.color}" aria-hidden="true">${esc((p.name||'?').trim().charAt(0).toUpperCase())}</span>`;
const placeOf=p=>p.place&&typeof PM!=='undefined'?PM[p.place]:null;
const routeOf=p=>p.subj&&typeof RM!=='undefined'?RM[p.subj]:null;
const lessonOf=p=>{const pl=placeOf(p);return (pl&&(pl.r||pl.alt))||(routeOf(p)&&p.subj)||null};
const tagBadge=a=>a.demo?'<span class="cv-tag">Perfil fictício</span>':a.me&&a.name!=='Você'?'<span class="cv-tag me">Você</span>':'';

function media(p,big){const pl=placeOf(p);
 if(p.img)return `<figure class="cvp-img"><img data-cvimg="${esc(p.img)}" alt="Foto enviada por você${pl?' em '+esc(pl.n):''}"><figcaption>Sua foto</figcaption></figure>`;
 if(p._blobUrl)return `<figure class="cvp-img"><img src="${p._blobUrl}" alt="Prévia da sua foto"><figcaption>Sua foto</figcaption></figure>`;
 if(p.type==='leitura'){const r=C.ref(p)||{};return `<figure class="cv-cover" style="--a:${(routeOf(p)||{a:'#4C1D95'}).a}"><span class="cv-cover-b">${ic('book','h-5 w-5')}</span><b>${esc(r.t)}</b><span>${esc(r.a)}</span><figcaption>Capa ilustrativa</figcaption></figure>`}
 if(pl)return `<figure class="vart cvp-art" style="${visCol(pl)}">${visArt(pl.id)}<figcaption>Ilustração</figcaption></figure>`;
 const r=routeOf(p);return r?`<div class="cv-band" style="--a:${r.a};--b:${r.b}">${ic(r.ic,'h-7 w-7')}<span>${esc(r.n)}</span></div>`:''}

function verified(p){const pl=placeOf(p),r=C.ref(p);
 if(p.type==='leitura'&&r)return `<div class="cv-ver"><p class="cv-k">${ic('check','h-3.5 w-3.5')}Referência da leitura</p><p>${esc(r.t)}, de ${esc(r.a)}${r.y?' ('+r.y+')':''}.${r.theme?' Tema ENEM: '+esc(r.theme)+'.':''}</p>${p.demo?'':'<p class="cv-note">Dados informados por você.</p>'}</div>`;
 if(pl)return `<div class="cv-ver"><p class="cv-k">${ic('check','h-3.5 w-3.5')}Informação verificada · SApólis</p><p>${esc(pl.t)}</p></div>`;
 return ''}

function card(p,o){o=o||{};const a=C.profile(p.author)||{name:'?',color:'#666',handle:''},pl=placeOf(p),r=routeOf(p),les=lessonOf(p),R=les&&RM[les],G=R&&R.g&&R.g[0],own=p.author===C.ME;
 const lc=C.likeCount(p.id),cc=C.comments(p.id).length,lk=C.liked(p.id),mk=C.marked(p.id);
 return `<article class="cvp${o.flash?' cv-new':''}" data-id="${p.id}" aria-label="Publicação de ${esc(a.name)}">
 <header class="cvp-h">${o.preview?av(a):`<button class="cv-avb" data-a="cvprof" data-id="${a.id}" aria-label="Ver perfil de ${esc(a.name)}">${av(a)}</button>`}
  <div class="cvp-who"><p class="cvp-n"><b>${esc(a.name)}</b>${p.local||o.preview?'<span class="cv-tag loc">Só neste aparelho</span>':''}</p>
   <p class="cvp-m">${tagBadge(a)}@${esc(a.handle)} · ${o.preview?'agora':ago(p.ts)}${pl?' · '+esc(pl.n):''}</p></div>
  ${o.preview||own||a.me?'':folBtn(a.id,true)}
  ${o.preview?'':`<button class="cv-ic" data-a="cvmenu" data-id="${p.id}" aria-label="Mais opções da publicação" aria-haspopup="true" aria-expanded="false">${ic('dots','h-5 w-5')}</button>`}</header>
 ${media(p)}
 <div class="cvp-b"><p class="cv-type">${ic(TYPES[p.type].ic,'h-3.5 w-3.5')}${TYPES[p.type].n}<span class="cv-type2">· Relato${p.demo?' de exemplo':' pessoal'}</span></p>
  ${p.title?`<h3 class="cvp-t">${esc(p.title)}</h3>`:''}
  <p class="cvp-x">${esc(p.text)}</p>
  ${verified(p)}
  <div class="cvp-tags">${r?`<span class="pill on">${esc(r.n)}</span>`:''}${pl?`<button class="pill" data-a="cvplace" data-id="${pl.id}">${ic('pin','h-3.5 w-3.5')}${esc(pl.n)}</button>`:''}${p.type==='leitura'&&C.ref(p)&&C.ref(p).theme?`<span class="pill">${esc(C.ref(p).theme)}</span>`:''}</div>
  ${R&&!o.preview?`<div class="cv-rels"><button class="cv-rel" data-a="cvles" data-r="${les}">${ic(R.ic,'h-4 w-4')}<span>Conteúdo relacionado<b>Lição de ${esc(R.n)}</b></span></button>${G?`<button class="cv-rel" data-a="cvmis" data-r="${les}" data-g="${G.id}">${ic('pad','h-4 w-4')}<span>Explorar missão relacionada<b>${esc(G.t)}</b></span></button>`:''}</div>`:''}
 </div>
 ${o.preview?'':`<footer class="cvp-a">
  <button class="cv-act${lk?' on':''}" data-a="cvlike" data-id="${p.id}" aria-pressed="${lk}" aria-label="Curtir. ${lc} curtida${lc==1?'':'s'}">${ic('heart','h-5 w-5')}<span>${lc}</span></button>
  <button class="cv-act" data-a="cvpost" data-id="${p.id}" aria-label="Comentários: ${cc}">${ic('chat','h-5 w-5')}<span>${cc}</span></button>
  <button class="cv-act${mk?' on':''}" data-a="cvmark" data-id="${p.id}" aria-pressed="${mk}" aria-label="${mk?'Salvo em Minhas descobertas salvas':'Salvar'}">${ic('mark','h-5 w-5')}</button>
  <button class="cv-act ml-auto" data-a="cvshare" data-id="${p.id}" aria-label="Compartilhar">${ic('share','h-5 w-5')}</button></footer>`}
 <div class="cv-menu" id="cvm-${p.id}" role="menu" hidden>${own?
  `<button role="menuitem" data-a="cvdel" data-id="${p.id}">${ic('trash','h-4 w-4')}Excluir publicação</button>`:
  `<button role="menuitem" data-a="cvhide" data-id="${p.id}">${ic('eye','h-4 w-4')}Ocultar publicação</button><button role="menuitem" data-a="cvrep" data-id="${p.id}">${ic('flag','h-4 w-4')}Denunciar</button><button role="menuitem" data-a="cvblock" data-id="${a.id}">${ic('lock','h-4 w-4')}Bloquear @${esc(a.handle)}</button>`}</div>
 </article>`}

/* botão Seguir (mesma largura nos dois estados: não salta) */
function folBtn(id,small){const fo=C.following(id);return `<button class="cv-fol${fo?' on':''}${small?' xs':''}" data-a="cvfollow" data-id="${id}" aria-pressed="${fo}">${fo?ic('check','h-4 w-4')+'Seguindo':ic('plus','h-4 w-4')+'Seguir'}</button>`}
const empty=(t,d,btn)=>`<div class="cv-empty">${lume('think','h-[72px] w-[58px]',true)}<p class="cv-empty-t">${t}</p><p class="sub text-[14px]">${d}</p>${btn||''}</div>`;
const note=()=>`<p class="cv-local">${ic('lock','h-4 w-4 shrink-0')}<span><b>Demonstração local.</b> Perfis de exemplo são fictícios. O que você publica, curte ou salva fica só neste navegador e ninguém mais vê.</span></p>`;

/* ---------- telas ---------- */
const VIEW={
post(s){const p=C.post(s.id);if(!p)return empty('Publicação indisponível','Ela foi excluída ou ocultada.');
 const cs=C.comments(p.id);
 return `${card(p)}<section class="cv-cm" aria-labelledby="cvcm-h"><h2 id="cvcm-h" class="cv-h3">Comentários <span>${cs.length}</span></h2>
  <ul class="cv-cl">${cs.map(c=>{const a=C.profile(c.by)||{name:'?',color:'#666',handle:''};return `<li class="cv-c" data-c="${c.id}">${av(a,'sm')}<div class="min-w-0 flex-1"><p class="cvp-n"><b>${esc(a.name)}</b>${tagBadge(a)}<span class="cvp-m">${ago(c.ts)}</span></p><p class="cv-ct">${esc(c.text)}</p></div>${c.by===C.ME?`<button class="cv-ic sm" data-a="cvdelc" data-c="${c.id}" aria-label="Excluir seu comentário">${ic('trash','h-4 w-4')}</button>`:''}</li>`}).join('')||'<li class="sub text-[14px]">Ainda sem comentários.</li>'}</ul>
  <form class="cv-cf" data-cvform="cm"><label class="sr-only" for="cvct">Escreva um comentário</label><input id="cvct" maxlength="300" placeholder="Escreva um comentário respeitoso" autocomplete="off"><button class="btn !min-h-0 !px-4 !py-2.5" type="submit">Enviar</button></form>
  <p class="cv-note mt-2">Seu comentário fica só neste aparelho. Seja gentil: a comunidade é de estudantes.</p></section>`},

new(s){const d=s.draft;
 if(s.step===1)return `<div class="cv-lumi big">${lume('cheer','h-[84px] w-[68px]',true)}<p>${LUMI.make}</p></div><h1 class="h2 mt-5">Nova descoberta</h1><p class="sub mt-1">Escolha o tipo. Você revisa tudo antes de publicar.</p>
  <div class="cv-types" role="radiogroup" aria-label="Tipo de publicação">${Object.entries(TYPES).map(([k,t])=>`<button role="radio" aria-checked="${d.type===k}" data-a="cvtype" data-t="${k}"><span class="hex grid h-11 w-11 shrink-0 place-items-center text-white" style="background:var(--g)">${ic(t.ic,'h-5 w-5')}</span><span><b>${t.n}</b><span>${t.d}</span></span></button>`).join('')}</div>`;
 if(s.step===2){const pl=d.place&&PM[d.place];
  return `<p class="cv-steps">Passo 2 de 3 · ${TYPES[d.type].n}</p><h1 class="h2 mt-1">Conte sua descoberta</h1>
  <form class="cv-form" data-cvform="new" novalidate>
  ${d.type==='lugar'?`<label class="cv-l" for="cvpl">Lugar</label><select id="cvpl" required>${!d.place?'<option value="">Escolha um lugar do catálogo</option>':''}${PL.map(p=>`<option value="${p.id}"${p.id===d.place?' selected':''}>${esc(p.n)}</option>`).join('')}</select>
   ${d.suggested?`<div class="cv-sug"><p><b>Sugestão demonstrativa — confirme o local.</b> A SApólis não reconheceu a foto automaticamente: o lugar veio do exemplo do Vision.</p><label class="cv-chk"><input type="checkbox" id="cvok"${d.ok?' checked':''}> Confirmo que este é o lugar</label></div>`:''}`:''}
  ${d.type==='aprendizado'?`<label class="cv-l" for="cvti">Título</label><input id="cvti" maxlength="80" value="${esc(d.title||'')}" placeholder="Ex.: Variação linguística">
   <label class="cv-l" for="cvsu">Disciplina</label><select id="cvsu"><option value="">Escolha</option>${ORDER.map(k=>`<option value="${k}"${k===d.subj?' selected':''}>${esc(RM[k].n)}</option>`).join('')}</select>
   <label class="cv-l" for="cvpl">Lugar (opcional)</label><select id="cvpl"><option value="">Nenhum</option>${PL.map(p=>`<option value="${p.id}"${p.id===d.place?' selected':''}>${esc(p.n)}</option>`).join('')}</select>`:''}
  ${d.type==='leitura'?`<label class="cv-l" for="cvbt">Título do livro ou texto</label><input id="cvbt" maxlength="90" value="${esc(d.book&&d.book.t||'')}" placeholder="Ex.: O Cortiço">
   <label class="cv-l" for="cvba">Autor ou autora</label><input id="cvba" maxlength="70" value="${esc(d.book&&d.book.a||'')}" placeholder="Ex.: Aluísio Azevedo">
   <label class="cv-l" for="cvbm">Tema do ENEM</label><select id="cvbm"><option value="">Escolha</option>${THEMES.map(t=>`<option${d.book&&d.book.theme===t?' selected':''}>${t}</option>`).join('')}</select>
   <p class="cv-note">Não envie arquivos nem páginas do livro. Use uma foto sua (do caderno, por exemplo) ou a capa ilustrativa da SApólis.</p>`:''}
  <label class="cv-l" for="cvtx">Seu relato</label>
  <div class="cv-help"><p class="cv-k2">Sugestões para começar · você escreve o resto</p><div class="cv-st">${STARTERS.map(t=>`<button type="button" data-a="cvstart" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>
   <ul class="cv-ask">${ASK[d.type].map(q=>`<li>${esc(q)}</li>`).join('')}</ul></div>
  <textarea id="cvtx" rows="5" maxlength="600" placeholder="Escreva com suas palavras o que você aprendeu.">${esc(d.text||'')}</textarea><p class="cv-cnt"><span id="cvn">${(d.text||'').length}</span>/600</p>
  <p class="cv-l">Foto (opcional)</p>${d.photo?`<div class="cv-ph"><img src="${URL.createObjectURL(d.photo)}" alt="Foto escolhida"><button type="button" class="btn2" data-a="cvphx">${ic('x','h-4 w-4')}Remover foto</button></div>`:
   `<div class="cv-phb"><button type="button" class="btn2" data-a="cvphoto">${ic('image','h-4 w-4')}Escolher foto</button>${d.visPhoto?`<button type="button" class="btn2" data-a="cvphvis">${ic('camera','h-4 w-4')}Usar a foto da câmera</button>`:''}</div>`}
  <input type="file" id="cvfile" accept="image/*" hidden><p class="cv-note">A foto fica só neste aparelho. Evite rostos de outras pessoas, placas e o endereço da sua casa.</p>
  <p class="cv-err" id="cverr" role="alert" hidden></p>
  <button class="btn mt-5 w-full" type="submit">Ver prévia${ic('arrow','h-4 w-4')}</button></form>`}
 /* passo 3: prévia */
 const P=Object.assign({id:'preview',author:C.ME,ts:Date.now(),local:true,demo:false},d,{img:null,_blobUrl:d.photo?URL.createObjectURL(d.photo):null});
 return `<p class="cv-steps">Passo 3 de 3 · Prévia</p><h1 class="h2 mt-1">Confira antes de publicar</h1>
  <ul class="cv-legend"><li><span class="cv-sw v"></span>Informação verificada: vem do catálogo da SApólis</li><li><span class="cv-sw r"></span>Relato pessoal: escrito por você</li></ul>
  ${card(P,{preview:true})}
  <p class="cv-local mt-4">${ic('lock','h-4 w-4 shrink-0')}<span>A publicação fica <b>só neste navegador</b>. Ninguém além de você vai vê-la nesta demonstração.</span></p>
  <div class="mt-4 grid grid-cols-2 gap-2.5"><button class="btn2" data-a="back">Editar</button><button class="btn" data-a="cvpub">Publicar neste aparelho</button></div>`},

profile(s){const a=C.profile(s.id);if(!a)return empty('Perfil indisponível','');if(a.me)return VIEW.me(s);
 const bl=C.state.blocked.includes(a.id),fo=C.following(a.id),all=bl?[]:C.posts({author:a.id}),t=s.t||'all',ps=t==='all'?all:all.filter(p=>p.type===t);
 const pls=[...new Set(all.map(p=>p.place).filter(Boolean))].map(id=>PM[id]).filter(Boolean);
 const PT=[['all','Publicações'],['lugar','Lugares'],['aprendizado','Descobertas'],['leitura','Leituras']];
 return `<section class="cv-pf">${av(a,'xl')}<h1 class="h2 mt-3">${esc(a.name)}</h1><p class="cvp-m">@${esc(a.handle)}</p>
  <p class="cv-fic">${ic('help','h-4 w-4 shrink-0')}Perfil fictício de demonstração: não é uma pessoa real.</p><p class="sub mt-2 text-[15px]">${esc(a.bio)}</p>
  <p class="cv-stat"><b>${all.length}</b> publicaç${all.length==1?'ão':'ões'}</p>
  ${bl?`<button class="btn2 mt-4" data-a="cvunblock" data-id="${a.id}">Desbloquear</button>`:folBtn(a.id)}</section>
  ${bl?empty('Perfil bloqueado','Você não vê as publicações nem os comentários deste perfil.'):`${pls.length?`<h2 class="cv-h3 mt-6">Lugares compartilhados</h2><div class="cv-pls wrap">${pls.map(p=>`<button data-a="cvplace" data-id="${p.id}"><span style="background:linear-gradient(140deg,${visC(p).a},${visC(p).b})">${ic(visIc(p),'h-5 w-5')}</span>${esc(p.n.split(' ·')[0])}</button>`).join('')}</div>`:''}
  <div class="cv-ptab mt-6" role="tablist" aria-label="Filtrar publicações do perfil">${PT.map(([k,l])=>{const n=k==='all'?all.length:all.filter(p=>p.type===k).length;return `<button role="tab" data-a="cvptab" data-t="${k}" aria-selected="${t===k}">${l} <span class="tn">${n}</span></button>`}).join('')}</div>
  ${ps.map(p=>card(p)).join('')||'<p class="sub mt-4 text-[14px]">Nada nesta seção.</p>'}`}`},

me(){const my=C.posts({author:C.ME}),a=C.profile(C.ME),fol=C.state.follows.map(C.profile).filter(Boolean),bl=C.state.blocked.map(C.profile).filter(Boolean);
 return `<section class="cv-pf">${av(a,'xl')}<h1 class="h2 mt-3">${esc(a.name)}</h1><p class="cvp-m">Seu perfil na Comunidade Vision</p>
  <p class="cv-fic">${ic('lock','h-4 w-4 shrink-0')}Perfil privado: nesta demonstração, só você vê o que publica.</p>
  <div class="cv-quick mt-4"><button data-a="cvsaved">${ic('mark','h-4 w-4')}Minhas descobertas salvas</button><button data-a="cvnew">${ic('plus','h-4 w-4')}Nova descoberta</button></div></section>
 <h2 class="cv-h3 mt-6">Conquistas</h2><ul class="cv-ach">${ACHS.map(x=>{const v=Math.min(x.need,x.val()),on=!!C.state.ach[x.id]||S.done[x.id];return `<li class="${on?'on':''}"><span class="cv-achi">${ic(on?x.ic:'lock','h-5 w-5')}</span><div class="min-w-0 flex-1"><b>${x.n}</b><span>${x.d}</span><span class="cv-bar" aria-hidden="true"><i style="width:${v/x.need*100}%"></i></span></div><span class="cv-achn">${on?'+'+XP+' XP':v+'/'+x.need}</span></li>`}).join('')}</ul>
 <p class="cv-note">Cada conquista dá XP uma única vez. Curtidas e número de publicações não contam pontos.</p>
 <h2 class="cv-h3 mt-6">Seguindo <span>${fol.length}</span></h2>${fol.length?`<ul class="cv-pl">${fol.map(p=>`<li>${av(p,'sm')}<button class="min-w-0 flex-1 text-left" data-a="cvprof" data-id="${p.id}"><b>${esc(p.name)}</b> <span class="cvp-m">@${esc(p.handle)}</span></button><button class="cv-fol on sm" data-a="cvfollow" data-id="${p.id}" aria-pressed="true">Seguindo</button></li>`).join('')}</ul>`:'<p class="sub text-[14px]">Você ainda não segue ninguém.</p>'}
 ${bl.length?`<h2 class="cv-h3 mt-6">Bloqueados</h2><ul class="cv-pl">${bl.map(p=>`<li>${av(p,'sm')}<span class="min-w-0 flex-1"><b>${esc(p.name)}</b></span><button class="btn2 !min-h-0 !py-2" data-a="cvunblock" data-id="${p.id}">Desbloquear</button></li>`).join('')}</ul>`:''}
 <h2 class="cv-h3 mt-6">Minhas publicações <span>${my.length}</span></h2>${my.length?my.map(p=>card(p)).join(''):empty('Nenhuma publicação ainda','Compartilhe um lugar, um aprendizado ou uma leitura.',`<button class="btn mt-3" data-a="cvnew">Nova descoberta</button>`)}
 <section class="cv-priv"><h2 class="cv-h3">Seus dados</h2><p class="sub text-[14px]">Textos ficam no armazenamento local do navegador e fotos no IndexedDB deste aparelho. Nada é enviado a servidores.</p>
  <button class="btn2 mt-3" data-a="cvclear" id="cvclear">${ic('trash','h-4 w-4')}Apagar meus dados da Comunidade Vision</button></section>`},

place(s){const p=PM[s.id];if(!p)return empty('Lugar indisponível','');const ps=C.posts({place:p.id}),les=p.r||p.alt,R=les&&RM[les];
 return `<figure class="vart" style="${visCol(p)}">${visArt(p.id)}<figcaption>Ilustração</figcaption></figure>
 <h1 class="h2 mt-5">${esc(p.n)}</h1><p class="mut mt-1.5 flex items-center gap-1.5 text-[14px]">${ic('pin','h-4 w-4 shrink-0')}${esc(p.loc)}</p>
 <div class="mt-3 flex flex-wrap gap-2"><span class="pill on">${esc(visSubj(p))}</span><span class="pill">${esc(p.k)}</span></div>
 <div class="cv-ver mt-4"><p class="cv-k">${ic('check','h-3.5 w-3.5')}Informação verificada · SApólis</p><p><b>${esc(p.t)}</b></p><p class="mt-1">${esc(p.d)}</p></div>
 <details class="cv-det"><summary>Conhecer a história</summary><p>${esc(p.h)}</p></details>
 ${R?`<button class="btn mt-5 w-full" data-a="cvles" data-r="${les}">Explorar a lição de ${esc(R.n)}${ic('arrow','h-4 w-4')}</button>`:''}
 <div class="mt-2.5 grid grid-cols-2 gap-2.5"><button class="btn2" data-a="cvonmap" data-id="${p.id}">${ic('map','h-4 w-4')}Ver no mapa</button><button class="btn2" data-a="cvnew" data-place="${p.id}">${ic('plus','h-4 w-4')}Compartilhar</button></div>
 <h2 class="cv-h3 mt-7">Descobertas neste lugar <span>${ps.length}</span></h2>${ps.map(x=>card(x)).join('')||'<p class="sub text-[14px]">Ainda não há publicações sobre este lugar.</p>'}`},

map(){return `<h1 class="h2">Mapa de Descobertas</h1><p class="sub mt-1">Lugares públicos do catálogo da SApólis com descobertas da comunidade.</p>
 <p class="cv-local mt-4">${ic('pin','h-4 w-4 shrink-0')}<span>Só lugares públicos cadastrados. A Comunidade Vision não registra nem mostra a localização de pessoas.</span></p>
 <button class="btn mt-4 w-full" data-a="cvonmap">${ic('map','h-4 w-4')}Abrir o mapa interativo</button>
 <ul class="cv-places">${PL.map(p=>{const n=C.posts({place:p.id}).length;return `<li><button data-a="cvplace" data-id="${p.id}"><span class="hex grid h-11 w-11 shrink-0 place-items-center text-white" style="background:linear-gradient(140deg,${visC(p).a},${visC(p).b})">${ic(visIc(p),'h-5 w-5')}</span><span class="min-w-0 flex-1"><b>${esc(p.n)}</b><span>${esc(visSubj(p))} · ${n} descoberta${n==1?'':'s'}</span></span>${ic('arrow','h-4 w-4')}</button></li>`}).join('')}</ul>`},

saved(){const L=C.saved();return `<h1 class="h2">Minhas descobertas salvas</h1><p class="sub mt-1">Para revisitar quando quiser. Ficam só neste aparelho.</p>
 <div class="mt-4">${L.map(p=>card(p)).join('')||empty('Nada salvo ainda','Toque no marcador de uma publicação para guardá-la aqui.')}</div>`},

search(s){return `<h1 class="h2">Buscar</h1><form class="cv-sf" data-cvform="search" role="search"><label class="sr-only" for="cvq">Buscar publicações, lugares e perfis</label>${ic('search','h-5 w-5')}<input id="cvq" type="search" value="${esc(s.q||'')}" placeholder="Lugares, disciplinas, leituras…" autocomplete="off"></form><div id="cvres" aria-live="polite">${results(s.q)}</div>`},

notif(){const L=C.state.notifs;return `<h1 class="h2">Notificações</h1><p class="sub mt-1">Somente o que aconteceu neste aparelho.</p>
 <ul class="cv-nl">${L.map(n=>`<li class="${n.seen?'':'new'}">${n.go?`<button data-a="cvgo" data-n="${n.id}">`:'<div>'}<span class="cv-ndot" aria-hidden="true"></span><span class="min-w-0 flex-1">${esc(n.t)}<span class="cvp-m block">${ago(n.ts)}</span></span>${n.go?'</button>':'</div>'}</li>`).join('')||`<li class="sub text-[14px]">Nenhuma notificação ainda.</li>`}</ul>`}};

/* community.feed: mesmo feed, desenhado dentro da aba Comunidade (sem segunda implementação) */
function panel(){const s=FEED,n=C.unseen();
 return `<div class="cv cv-panel" data-cv="feed">
 <div class="cv-bar2"><button class="cv-srch" data-a="cvsearch">${ic('search','h-5 w-5')}<span>Buscar descobertas, lugares, perfis</span></button>
  <button class="cv-ic" data-a="cvnotif" aria-label="Notificações${n?': '+n+' nova'+(n>1?'s':''):''}">${ic('bell','h-5 w-5')}${n?`<span class="cv-dot">${n>9?'9+':n}</span>`:''}</button>
  <button class="cv-ic cv-plus" data-a="cvnew" aria-label="Nova descoberta">${ic('plus','h-5 w-5')}</button></div>
 <nav class="cv-short" aria-label="Atalhos da comunidade"><button data-a="cvsaved">${ic('mark','h-5 w-5')}<span>Salvas</span></button><button data-a="cvme">${ic('user','h-5 w-5')}<span>Meu perfil</span></button><button data-a="cvmap" aria-label="Mapa de Descobertas">${ic('map','h-5 w-5')}<span>Mapa</span></button></nav>
 <div class="cvf" role="tablist" aria-label="Filtrar publicações">${FILTERS.map(f=>`<button role="tab" data-a="cvfil" data-f="${f[0]}" aria-selected="${s.f===f[0]}" tabindex="${s.f===f[0]?0:-1}">${f[1]}</button>`).join('')}<span class="cvf-i" aria-hidden="true"></span></div>
 <div id="cvlist" role="tabpanel" aria-live="polite">${list(s)}</div>${note()}</div>`}
function panelAfter(){requestAnimationFrame(()=>{slide(false);AFTER.feed(FEED)});loadImgs()}

const AFTER={
 feed(s){slide(false);const n=s.flash;if(n)requestAnimationFrame(()=>{const e=document.querySelector(`.cvp[data-id="${n}"]`);if(e)e.scrollIntoView({block:'center',behavior:'auto'})});if(n){const el=document.querySelector(`.cvp[data-id="${n}"]`);s.flash=null;if(el&&!calm())el.animate([{opacity:0,translate:'0 14px'},{opacity:1,translate:'0 0'}],{duration:420,easing:spring()})}},
 post(s){if(s.focus){const i=$('#cvct');if(i)i.focus();s.focus=false}},
 new(s){const t=$('#cvtx');if(t){t.addEventListener('input',()=>{$('#cvn').textContent=t.value.length;s.draft.text=t.value})}
  const f=$('#cvfile');if(f)f.addEventListener('change',()=>{const x=f.files&&f.files[0];if(x)pickPhoto(x)})},
 search(){const i=$('#cvq');if(!i)return;i.focus();i.addEventListener('input',()=>{cur().q=i.value;$('#cvres').innerHTML=results(i.value);loadImgs()})},
 notif(){C.seeAll()}};

function list(s){const L=C.posts({filter:s.f});let head='';
 if(s.f==='lug')head=`<div class="cv-pls" role="list">${PL.map(p=>`<button role="listitem" data-a="cvplace" data-id="${p.id}"><span style="background:linear-gradient(140deg,${visC(p).a},${visC(p).b})">${ic(visIc(p),'h-5 w-5')}</span>${esc(p.n.split(' ·')[0])}</button>`).join('')}</div>`;
 if(!L.length)return head+(s.f==='seg'?empty('Você ainda não segue ninguém','Siga perfis para ver as descobertas deles aqui.',`<div class="cv-sugp">${C.PROFILES.filter(p=>!C.state.blocked.includes(p.id)).map(p=>`<button data-a="cvprof" data-id="${p.id}">${av(p,'sm')}<span>${esc(p.name)}</span></button>`).join('')}</div>`):empty('Nada por aqui ainda','Que tal publicar a primeira descoberta?',`<button class="btn mt-3" data-a="cvnew">Nova descoberta</button>`));
 return head+L.map(p=>card(p,{flash:s.flash===p.id})).join('')}

function results(q){q=(q||'').trim();if(q.length<2)return `<p class="sub mt-4 text-[14px]">Digite pelo menos 2 letras.</p>`;const n=C.norm(q);
 const pf=[C.profile(C.ME),...C.PROFILES].filter(p=>C.norm(p.name+' '+p.handle).includes(n)),pls=PL.filter(p=>C.norm(p.n+' '+p.k+' '+visSubj(p)).includes(n)),ps=C.posts({q});
 if(!pf.length&&!pls.length&&!ps.length)return empty('Nenhum resultado',`Nada encontrado para “${esc(q)}”.`);
 return `${pf.length?`<h2 class="cv-h3 mt-5">Perfis</h2><ul class="cv-pl">${pf.map(p=>`<li>${av(p,'sm')}<button class="min-w-0 flex-1 text-left" data-a="${p.me?'cvme':'cvprof'}" data-id="${p.id}"><b>${esc(p.name)}</b> <span class="cvp-m">@${esc(p.handle)}</span>${tagBadge(p)}</button></li>`).join('')}</ul>`:''}
 ${pls.length?`<h2 class="cv-h3 mt-5">Lugares</h2><div class="cv-pls wrap">${pls.map(p=>`<button data-a="cvplace" data-id="${p.id}"><span style="background:linear-gradient(140deg,${visC(p).a},${visC(p).b})">${ic(visIc(p),'h-5 w-5')}</span>${esc(p.n)}</button>`).join('')}</div>`:''}
 ${ps.length?`<h2 class="cv-h3 mt-5">Publicações</h2>${ps.map(p=>card(p)).join('')}`:''}`}

/* indicador violeta que desliza sob o filtro ativo */
function slide(anim){const w=$('.cvf'),b=w&&w.querySelector('[aria-selected=true]'),i=w&&w.querySelector('.cvf-i');if(!b||!i)return;
 i.style.transition=anim&&!calm()?'':'none';i.style.width=b.offsetWidth+'px';i.style.translate=b.offsetLeft+'px 0';
 if(!anim)void i.offsetWidth,i.style.transition='';const l=b.offsetLeft-16,r=b.offsetLeft+b.offsetWidth+16;if(l<w.scrollLeft||r>w.scrollLeft+w.clientWidth)w.scrollTo({left:l,behavior:calm()?'auto':'smooth'})}

/* fotos do IndexedDB → URLs temporárias */
const URLS={};
function loadImgs(){$$('img[data-cvimg]').forEach(im=>{const k=im.dataset.cvimg;if(URLS[k]){im.src=URLS[k];return}
 C.img.get(k).then(b=>{if(b){URLS[k]=URL.createObjectURL(b);im.src=URLS[k]}else imgMissing(im)}).catch(()=>imgMissing(im))})}
function imgMissing(im){const f=im.closest('figure');if(f)f.outerHTML='<p class="cv-note">A foto não está mais disponível neste navegador.</p>'}

function pickPhoto(f){const s=cur();if(!/^image\//.test(f.type||'')){toast('Esse arquivo não é uma imagem.');return}if(f.size>25*1024*1024){toast('Imagem muito grande (máximo de 25 MB).');return}
 const u=URL.createObjectURL(f),im=new Image();
 im.onload=()=>{const k=Math.min(1,1280/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.naturalWidth*k));c.height=Math.max(1,Math.round(im.naturalHeight*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);
  c.toBlob(b=>{if(!b){toast('Não foi possível usar essa imagem.');return}readForm(s);s.draft.photo=b;draw()},'image/jpeg',.85)};
 im.onerror=()=>{URL.revokeObjectURL(u);toast('Não foi possível abrir essa imagem.')};im.src=u}

function readForm(s){const d=s.draft,v=id=>{const e=document.getElementById(id);return e?e.value.trim():undefined};
 const pl=v('cvpl');if(pl!==undefined)d.place=pl||null;const ti=v('cvti');if(ti!==undefined)d.title=ti;const su=v('cvsu');if(su!==undefined)d.subj=su||null;
 const t=document.getElementById('cvtx');if(t)d.text=t.value;const ok=document.getElementById('cvok');if(ok)d.ok=ok.checked;
 if(d.type==='leitura'){d.book={t:v('cvbt')||'',a:v('cvba')||'',theme:v('cvbm')||''}}
 if(d.type==='lugar'&&d.place)d.subj=(PM[d.place]&&PM[d.place].r)||null;
 if(d.type==='aprendizado'&&!d.subj&&d.place)d.subj=(PM[d.place]&&PM[d.place].r)||null}
function validate(d){const t=(d.text||'').trim();
 if(d.type==='lugar'&&!d.place)return ['cvpl','Escolha o lugar.'];
 if(d.type==='lugar'&&d.suggested&&!d.ok)return ['cvok','Confirme que este é o lugar antes de continuar.'];
 if(d.type==='aprendizado'&&!(d.title||'').trim())return ['cvti','Dê um título ao seu aprendizado.'];
 if(d.type==='aprendizado'&&!d.subj)return ['cvsu','Escolha a disciplina.'];
 if(d.type==='leitura'&&!(d.book.t&&d.book.a))return [d.book.t?'cvba':'cvbt','Informe o título e o autor da leitura.'];
 if(d.type==='leitura'&&!d.book.theme)return ['cvbm','Escolha o tema do ENEM.'];
 if(t.length<10)return ['cvtx','Escreva seu relato com pelo menos 10 caracteres.'];
 if(STARTERS.some(x=>{const b=x.replace(/…$/,'').trim();return t===x||t.replace(/[.…\s]+$/,'')===b}))return ['cvtx','Complete a frase com o que você aprendeu.'];
 return null}

function closeMenus(){$$('.cv-menu:not([hidden])').forEach(m=>{m.hidden=true;const b=document.querySelector(`[data-a=cvmenu][data-id="${m.id.slice(4)}"]`);if(b)b.setAttribute('aria-expanded','false')})}
document.addEventListener('click',e=>{if(!e.target.closest('.cv-menu,[data-a=cvmenu]'))closeMenus()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenus()});

function refreshCard(id){const p=C.post(id),gone=!p||C.state.hidden.includes(id)||C.state.blocked.includes(p.author);$$(`.cvp[data-id="${id}"]`).forEach(el=>{if(gone){el.remove();return}const t=document.createElement('div');t.innerHTML=card(p);el.replaceWith(t.firstElementChild)});loadImgs()}
function pop1(b){if(calm()||!b)return;const i=b.querySelector('.ic');if(i)i.animate([{scale:1},{scale:1.35},{scale:1}],{duration:380,easing:spring()})}

async function share(p){const a=C.profile(p.author)||{},pl=placeOf(p),r=C.ref(p);
 const text=`Descoberta na SApólis${pl?' · '+pl.n:r?' · '+r.t:p.title?' · '+p.title:''}: ${p.text.slice(0,180)}${p.text.length>180?'…':''}${a.demo?' (exemplo de demonstração)':''}`;
 if(navigator.share){try{await navigator.share({title:'SApólis · Comunidade Vision',text});}catch(e){if(e&&e.name!=='AbortError')toast('Não foi possível compartilhar.')}return}
 try{await navigator.clipboard.writeText(text);toast('Texto copiado. A publicação está só neste aparelho, então não há link para copiar.')}catch(e){toast('Compartilhamento indisponível neste navegador.')}}

function openLesson(r){const R=RM[r];if(!R){toast('Este conteúdo está em preparação.');return}C.seen('lessons',r);checkAch();
 try{LS={r:R,i:0};lessonStep()}catch(e){toast('Não foi possível abrir a lição.')}}

/* mapa interativo do Vision; "Voltar" retorna à Comunidade Vision */
function openMap(id){const st=cur();visMap(id);BK=()=>{try{visStop&&visStop()}catch(e){}NAV.stack.length?draw(true):go('exp')}}

/* ---------- ações ---------- */
Object.assign(A,{
 cvopen(){toFeed()},
 cvfromvis(){toFeed()},
 cvmural(b){push({v:'post',id:b.dataset.id})},
 cvmis(b){const r=b.dataset.r,g=b.dataset.g;C.seen('lessons',r);checkAch();try{A.rg({dataset:{r,g}})}catch(e){toast('Não foi possível abrir a missão.')}},
 cvptab(b){const s=cur();if(s.v!=='profile')return;s.t=b.dataset.t;tap();draw(true)},
 cvsharevis(b){const id=b.dataset.id,o=b.dataset.o||'map',ph=VS&&VS.photo&&VS.src==='cam'?VS.photo.blob:null;
  open(()=>visDiscover(id,o),'Descoberta',{v:'new',step:2,draft:{type:'lugar',place:id,suggested:o==='demo'||o==='ai',ok:false,text:'',visPhoto:ph}})},
 cvfil(b){const s=FEED;if(s.f===b.dataset.f)return;s.f=b.dataset.f;tap();
  $$('.cvf [role=tab]').forEach(t=>{const on=t.dataset.f===s.f;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1});slide(true);
  const l=$('#cvlist');l.innerHTML=list(s);loadImgs();if(!calm())l.animate([{opacity:0,translate:'0 8px'},{opacity:1,translate:'0 0'}],{duration:260,easing:'ease-out'})},
 cvlike(b){const on=C.toggleLike(b.dataset.id);tap();refreshCard(b.dataset.id);pop1(document.querySelector(`.cvp[data-id="${b.dataset.id}"] [data-a=cvlike]`))},
 cvmark(b){const id=b.dataset.id,on=C.toggleMark(id);tap();if(on)toast('Lumiri: '+LUMI.keep);else toast('Removido de Minhas descobertas salvas');
  if(cur().v==='saved'){redraw();return}refreshCard(id);pop1(document.querySelector(`.cvp[data-id="${id}"] [data-a=cvmark]`))},
 cvshare(b){const p=C.post(b.dataset.id);if(p)share(p)},
 cvpost(b){push({v:'post',id:b.dataset.id,focus:true})},
 cvprof(b){if(b.dataset.id===C.ME)return push({v:'me'});push({v:'profile',id:b.dataset.id})},
 cvme(){push({v:'me'})},cvsaved(){push({v:'saved'})},cvmap(){push({v:'map'})},cvsearch(){push({v:'search',q:''})},cvnotif(){push({v:'notif'})},
 cvplace(b){const id=b.dataset.id;C.seen('places',id);checkAch();push({v:'place',id})},
 cvles(b){openLesson(b.dataset.r)},
 cvonmap(b){openMap(b.dataset.id)},
 cvfollow(b){const id=b.dataset.id,on=C.toggleFollow(id),a=C.profile(id);tap();
  if(on)C.notif('Você começou a seguir '+a.name+' (perfil fictício)',{v:'profile',id});
  toast(on?'Agora você segue '+a.name+'. As publicações aparecem em Seguindo.':'Você deixou de seguir '+a.name+'.');
  $$(`[data-a=cvfollow][data-id="${id}"]`).forEach(x=>{x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);x.innerHTML=on?ic('check','h-4 w-4')+'Seguindo':ic('plus','h-4 w-4')+'Seguir';if(!calm())x.animate([{scale:.94},{scale:1}],{duration:320,easing:spring()})});
  if(live()&&cur().v==='me')draw(true);else if(!live()&&FEED.f==='seg'){const l=$('#cvlist');if(l){l.innerHTML=list(FEED);loadImgs()}}},
 cvmenu(b){const m=document.getElementById('cvm-'+b.dataset.id);if(!m)return;const was=!m.hidden;closeMenus();if(was)return;m.hidden=false;b.setAttribute('aria-expanded','true');const f=m.querySelector('button');if(f)f.focus()},
 cvhide(b){C.state.hidden.push(b.dataset.id);C.save();toast('Publicação ocultada neste aparelho.');refreshCard(b.dataset.id)},
 cvrep(b){const m=b.closest('.cv-menu');m.innerHTML=`<p class="cv-k2 px-3 pt-2">Motivo da denúncia</p>${['Informação falsa','Conteúdo ofensivo','Dados pessoais expostos','Outro motivo'].map(r=>`<button role="menuitem" data-a="cvrep2" data-id="${b.dataset.id}" data-r="${r}">${r}</button>`).join('')}`;m.querySelector('button').focus()},
 cvrep2(b){C.report(b.dataset.id,b.dataset.r);toast('Denúncia registrada neste aparelho e publicação ocultada. Com um servidor, ela iria para a moderação.');refreshCard(b.dataset.id)},
 cvblock(b){const a=C.profile(b.dataset.id);C.block(b.dataset.id);toast('Você bloqueou '+a.name+'. Desbloqueie em Meu perfil.');redraw()},
 cvunblock(b){C.unblock(b.dataset.id);toast('Perfil desbloqueado.');redraw()},
 async cvdel(b){const m=b.closest('.cv-menu');if(!b.dataset.sure){b.dataset.sure='1';b.innerHTML=ic('trash','h-4 w-4')+'Toque de novo para excluir';return}
  closeMenus();await C.remove(b.dataset.id);toast('Publicação excluída.');if(live()&&cur().v==='post'){pop();return}redraw()},
 cvdelc(b){C.delComment(b.dataset.c);toast('Comentário excluído.');draw(true)},
 cvgo(b){const n=C.state.notifs.find(x=>x.id===b.dataset.n);if(n&&n.go)push(Object.assign({},n.go))},
 async cvclear(b){if(!b.dataset.sure){b.dataset.sure='1';b.innerHTML=ic('trash','h-4 w-4')+'Toque de novo para apagar tudo';return}
  await C.clearAll();Object.keys(URLS).forEach(k=>{URL.revokeObjectURL(URLS[k]);delete URLS[k]});toast('Dados da Comunidade Vision apagados deste navegador.');FEED.f='para';toFeed();mural()},
 /* editor */
 cvnew(b){const pl=b&&b.dataset&&b.dataset.place;push(pl?{v:'new',step:2,draft:{type:'lugar',place:pl,text:''}}:{v:'new',step:1,draft:{type:null,text:''}})},
 cvtype(b){const s=cur();s.draft.type=b.dataset.t;tap();push({v:'new',step:2,draft:s.draft})},
 cvstart(b){const t=$('#cvtx');if(!t)return;const ph=b.dataset.t.replace(/…$/,' ');if(t.value.trim()&&!/\s$/.test(t.value))t.value+=' ';
  if(!t.value.includes(ph.trim()))t.value=(t.value+ph).slice(0,600);t.dispatchEvent(new Event('input'));t.focus();t.setSelectionRange(t.value.length,t.value.length)},
 cvphoto(){const f=$('#cvfile');if(f)f.click()},
 cvphvis(){const s=cur();readForm(s);s.draft.photo=s.draft.visPhoto;draw()},
 cvphx(){const s=cur();readForm(s);s.draft.photo=null;draw()},
 async cvpub(b){const s=cur(),d=s.draft;if(b.disabled)return;b.disabled=true;
  try{const r=await C.create(d,d.photo);C.notif('Você publicou uma descoberta'+(placeOf(r.post)?' sobre '+placeOf(r.post).n:''),{v:'post',id:r.post.id});
   checkAch();toast('Lumiri: '+LUMI.keep+(r.imgErr?' (A foto não pôde ser guardada.)':''));try{FX.play&&FX.play('done')}catch(e){}
   toFeed({f:'para',flash:r.post.id});mural()}
  catch(e){b.disabled=false;toast('Não foi possível publicar: '+(e.message||'erro desconhecido'))}}});

/* formulários (comentário, editor, busca) */
document.addEventListener('submit',e=>{const f=e.target.closest('[data-cvform]');if(!f)return;e.preventDefault();const k=f.dataset.cvform,s=cur();
 if(k==='cm'){const i=$('#cvct'),c=C.addComment(s.id,i.value);if(!c){i.focus();return}C.notif('Você comentou em uma publicação',{v:'post',id:s.id});draw(true);const n=$('#cvct');if(n)n.focus()}
 if(k==='new'){readForm(s);const er=validate(s.draft),el=$('#cverr');if(er){el.hidden=false;el.textContent=er[1];const t=document.getElementById(er[0]);if(t){t.focus();t.setAttribute('aria-invalid','true')}return}push({v:'new',step:3,draft:s.draft})}
 if(k==='search'){const i=$('#cvq');if(i)i.blur()}});

/* setas ← → nos filtros */
document.addEventListener('keydown',e=>{const t=e.target.closest&&e.target.closest('.cvf [role=tab]');if(!t||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();
 const ts=[...t.parentNode.querySelectorAll('[role=tab]')],i=ts.indexOf(t),n=e.key==='Home'?0:e.key==='End'?ts.length-1:(i+(e.key==='ArrowRight'?1:-1)+ts.length)%ts.length;ts[n].focus();ts[n].click()});
addEventListener('resize',()=>{if(view==='com')slide(false)});

/* mural da comunidade dentro do cartão SApólis Vision: reutiliza os mesmos dados (CVData) */
function tile(p,big){const a=C.profile(p.author)||{},pl=placeOf(p),r=C.ref(p),lc=C.likeCount(p.id);
 const th=p.img?`<img data-cvimg="${esc(p.img)}" alt="">`:p.type==='leitura'&&r?`<span class="cvm-cov" style="--a:${(routeOf(p)||{a:'#4C1D95'}).a}"><b>${esc(r.t)}</b></span>`:pl?`<span class="vart" style="${visCol(pl)}">${visArt(pl.id)}</span>`:`<span class="cvm-cov" style="--a:${(routeOf(p)||{a:'#4C1D95'}).a}">${ic('spark','h-5 w-5')}</span>`;
 return `<button class="cvm-t${big?' big':''}" data-a="cvmural" data-id="${p.id}" aria-label="Publicação de ${esc(a.name)}${a.demo?' (perfil fictício)':''}${pl?' em '+esc(pl.n):''}: ${esc(p.text.slice(0,90))}">
  <span class="cvm-th" aria-hidden="true">${th}</span><span class="cvm-b" aria-hidden="true"><span class="cvm-who">@${esc(a.handle)}${a.demo?' · exemplo':''}</span><span class="cvm-x">${esc(p.title||p.text)}</span><span class="cvm-l">${ic('heart','h-3.5 w-3.5')}${lc}${pl?` · ${esc(pl.n.split(' ·')[0])}`:''}</span></span></button>`}
function mural(){const el=document.getElementById('cv-mural');if(!el)return;const L=C.posts({filter:'para'}).slice(0,3);
 el.innerHTML=`<div class="cvm"><div class="cvm-top"><div class="min-w-0"><h3 class="cvm-h">O mural da comunidade</h3><p class="cvm-s">Descobertas, leituras e aprendizados sobre São Paulo. Perfis de exemplo são fictícios.</p></div></div>
  ${L.length?`<div class="cvm-g">${L.map((p,i)=>tile(p,i===0)).join('')}</div>`:''}
  <button data-a="cvopen" class="cvm-go hglow">${ic('com','h-5 w-5')}Ver mais na comunidade${ic('arrow','h-4 w-4')}</button></div>`;loadImgs()}
mural();
{const e0=RV.exp;RV.exp=function(){const r=e0.apply(this,arguments);mural();return r}}

window.SapCV={open,toFeed,panel,panelAfter,mural,get nav(){return NAV},get state(){return cur()},get feed(){return FEED},ACHS,checkAch,draw};
})();
