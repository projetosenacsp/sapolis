/* =========================================================
   SApólis Lab · Comunidade (Missões | Equipes | Evolução),
   player de missões e Estúdio de Missões.
   Depende do index.html (S, A, RV, FX, award, screen, go, lume, ic, toast, visit, addRev, ACH, streak, FR).
   Sem backend: nada aqui simula outros usuários. Salas, equipes, publicação e IA aparecem como "Em desenvolvimento".
   ========================================================= */
(function(){
'use strict';
const esc=LabMec.esc;
const $l=(s,r=document)=>r.querySelector(s);
const calm=()=>{try{return FX.calm()}catch(e){return false}};
const AREAS={mat:'Matemática',red:'Redação',bio:'Biologia',fis:'Física',qui:'Química',geo:'Geografia',por:'Português',hist:'História'};
const IMG=k=>({mat:'matematica',red:'redacao',bio:'biologia',fis:'fisica',qui:'quimica',geo:'geografia',por:'portugues',hist:'historia'}[k]?`capas/areas/${({mat:'matematica',red:'redacao',bio:'biologia',fis:'fisica',qui:'quimica',geo:'geografia',por:'portugues',hist:'historia'})[k]}.webp`:'capas/areas/historia.webp');
const lab=()=>{if(!S.lab||typeof S.lab!=='object')S.lab={};if(!S.lab.p)S.lab.p={};if(!Array.isArray(S.lab.rv))S.lab.rv=[];return S.lab};
const me=()=>(typeof S.nick==='string'&&S.nick.trim())?S.nick.trim():'Você';

/* ---------- missão demonstrativa (conteúdo autoral) ---------- */
const DEMO={id:'rev-ind',demo:true,kw:'Indústria',titulo:'Como a Revolução Industrial mudou as cidades?',area:'hist',
 objetivo:'Entender como as fábricas transformaram as cidades e a vida de quem trabalhava nelas.',modo:'Cooperativo',dur:10,
 etapas:[
  {nome:'Descobrir',tipo:'descubra',rev:'Marcas da cidade industrial',instr:'Toque no que surgiu com a indústria.',dica:'Procure o que usa vapor ou junta muita gente para trabalhar e morar.',ok:'Boa! Fábrica, ferrovia e vila operária marcam a cidade industrial.',
   dados:{cena:'industrial',regioes:[
    {id:'fabrica',nome:'Fábrica com chaminé',ok:true,x:'Concentrou máquinas e trabalhadores num só lugar.'},
    {id:'trem',nome:'Trem a vapor',ok:true,x:'Levava matéria-prima e mercadorias com rapidez.'},
    {id:'vila',nome:'Vila operária',ok:true,x:'Casas apertadas perto das fábricas, para quem chegava do campo.'},
    {id:'castelo',nome:'Castelo',ok:false,x:'Castelos são da Idade Média, muito antes da indústria.'},
    {id:'moinho',nome:'Moinho de vento',ok:false,x:'Moinhos já existiam havia séculos; a novidade foi a máquina a vapor.'}]}},
  {nome:'Organizar',tipo:'linha',rev:'Cronologia da industrialização',instr:'Coloque os acontecimentos em ordem.',dica:'Primeiro vem a máquina, depois o transporte, depois as cidades e os operários.',ok:'Isso! A linha do tempo está completa.',
   dados:{eventos:[
    [1760,'Fábricas de tecido começam a usar máquinas na Inglaterra','A produção sai das oficinas e vai para fábricas.','c. 1760'],
    [1769,'James Watt patenteia sua máquina a vapor aperfeiçoada','O vapor passa a mover máquinas com mais eficiência.'],
    [1825,'Inaugurada a primeira ferrovia pública a vapor, na Inglaterra','Trens começam a ligar minas, fábricas e cidades.'],
    [1867,'A São Paulo Railway liga Santos a Jundiaí','O café chega mais rápido ao porto, e São Paulo começa a crescer.'],
    [1917,'Greve geral de operários em São Paulo','Trabalhadores protestam contra jornadas longas e salários baixos.']]}},
  {nome:'Conectar',tipo:'conecte',instr:'Conecte cada causa à consequência.',dica:'Leia a causa e pergunte: o que isso provocou?',ok:'Boa! Você conectou os conceitos.',
   dados:{rotulos:['Causa','Consequência'],pares:[
    ['Fábricas nas cidades','Migração do campo para a cidade','Os empregos nas fábricas atraíram famílias do campo.'],
    ['Chegada de muitos migrantes','Crescimento urbano acelerado','Mais gente chegando fez as cidades crescerem rápido.'],
    ['Crescimento sem planejamento','Cortiços e pouco saneamento','Faltavam casas e esgoto para todos.'],
    ['Jornadas longas e salários baixos','Sindicatos e greves','Os operários se uniram para reivindicar direitos.']]}},
  {nome:'Investigar',tipo:'investiga',rev:'Leitura de gráficos',instr:'Leia o gráfico e tire uma conclusão.',dica:'Compare quanto a população cresceu antes e depois de 1850.',ok:'Isso! Você sustentou a conclusão com evidências.',
   dados:{grafico:{titulo:'População de Vila Vapor, uma cidade fictícia',unidade:'mil habitantes',nota:'Dados hipotéticos, criados para esta atividade.',serie:[['1800',20],['1825',35],['1850',90],['1875',180],['1900',320]]},
    pergunta:'O que aconteceu com a população da cidade?',
    conclusoes:[['Diminuiu ao longo do século',false],['Cresceu, e muito mais rápido depois de 1850',true],['Ficou praticamente igual',false]],
    evidencias:[['De 1850 a 1900, passou de 90 mil para 320 mil.',true,'Mostra o salto depois de 1850.'],['De 1800 a 1825, cresceu só 15 mil.',true,'Mostra que antes o crescimento era lento.'],['A cidade tinha um castelo medieval.',false,'Isso não aparece no gráfico e não explica a população.'],['O gráfico usa “mil habitantes” como unidade.',false,'É só a unidade; não sustenta a conclusão.']]}},
  {nome:'Resolver juntos',tipo:'monte',coop:true,rev:'Indústria, cidade e trabalho',instr:'Monte a explicação.',dica:'Siga a ordem: fábrica, migração, cidade, trabalho, organização.',ok:'Boa! Sua explicação está completa.',
   dados:{texto:'Com a industrialização, as [fábricas] atraíram trabalhadores do campo. A [migração] fez as cidades crescerem sem planejamento, com [cortiços] e pouco saneamento. Diante de [jornadas longas], os operários se organizaram em [sindicatos].',
    distratores:['castelos','colheitas'],expl:'A indústria mudou onde e como as pessoas viviam e trabalhavam.'}}],
 sintese:['As fábricas concentraram empregos e atraíram migrantes do campo.','As cidades cresceram rápido, muitas vezes sem moradia e saneamento para todos.','As condições de trabalho levaram à organização dos operários.'],
 conceitos:['Industrialização','Migração','Urbanização','Condições de trabalho','Movimento operário']};

/* ---------- rascunhos do Estúdio (só neste aparelho) ---------- */
const DK='sapLabDrafts';
const drafts=()=>{try{const a=JSON.parse(localStorage.getItem(DK)||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}};
const putDrafts=a=>{try{localStorage.setItem(DK,JSON.stringify(a));return true}catch(e){toast('Não foi possível salvar neste navegador');return false}};

/* =========================================================
   COMUNIDADE
   ========================================================= */
let TAB=(()=>{try{return localStorage.getItem('sapLabTab')||'cv'}catch(e){return'cv'}})(),seenCom=false,seenPod=false;
/* Comunidade Vision é a seção principal; Missões, Equipes e Evolução continuam como seções internas */
const TABS=[['cv','Comunidade'],['mis','Missões'],['eq','Equipes'],['evo','Evolução']];
const hasCV=()=>!!(window.SapCV&&SapCV.panel);
const stOf=m=>lab().p[m.id]||{i:0};
const pctOf=m=>{const s=stOf(m);return s.done?100:Math.round(s.i/(m.etapas.length+1)*100)};

function labCom(){const enter=view!=='com';lab();
 $l('#v-com').innerHTML=`<header class="lc-head ${enter&&!seenCom?'lc-in':''}"><div class="min-w-0"><h2 class="h2">Aprender é melhor juntos.</h2><p class="sub mt-1.5">Explore descobertas, compartilhe ideias e evolua.</p></div>${lume('think','h-[78px] w-[62px]',1)}</header>
 <div class="lseg lc-seg" role="tablist" aria-label="Áreas da Comunidade" style="--ix:${TABS.findIndex(t=>t[0]==TAB)}"><span class="lseg-th" aria-hidden="true"></span>${TABS.map(t=>`<button class="lseg-b" role="tab" id="lct-${t[0]}" data-a="lctab" data-t="${t[0]}" aria-selected="${t[0]==TAB}" aria-controls="lcp" tabindex="${t[0]==TAB?0:-1}">${t[1]}</button>`).join('')}</div>
 <div id="lcp" role="tabpanel" aria-labelledby="lct-${TAB}" class="${enter&&!seenCom?'lc-in':''}"></div>`;
 panel(enter);seenCom=true;requestAnimationFrame(()=>segThumb(false))}
/* indicador violeta medido: desliza até a seção ativa (larguras diferentes) */
function segThumb(anim){const s=$l('.lc-seg'),b=s&&s.querySelector('[aria-selected=true]'),t=s&&s.querySelector('.lseg-th');if(!b||!t||!b.offsetWidth)return;
 t.style.transition=anim&&!FX.calm()?'':'none';t.style.width=b.offsetWidth+'px';t.style.translate=b.offsetLeft+'px 0';if(!anim){void t.offsetWidth;t.style.transition=''}
 const l=b.offsetLeft-12,r=b.offsetLeft+b.offsetWidth+12;if(l<s.scrollLeft||r>s.scrollLeft+s.clientWidth)s.scrollTo({left:l,behavior:FX.calm()?'auto':'smooth'})}
addEventListener('resize',()=>{if(view==='com')segThumb(false)});

function panel(enter){const p=$l('#lcp');if(!p)return;if(TAB=='cv'&&!hasCV())TAB='mis';p.setAttribute('aria-labelledby','lct-'+TAB);
 if(TAB=='cv'){p.innerHTML=SapCV.panel();SapCV.panelAfter();return}
 p.innerHTML=TAB=='eq'?pEq():TAB=='evo'?pEvo():pMis();if(TAB=='evo')podFx(enter)}

const mini=(m,{draft}={})=>{const pc=draft?0:pctOf(m),s=draft?null:stOf(m);return `<button class="lc-mini press" ${draft?`data-a="lsedit" data-d="${m.id}"`:`data-a="lxopen" data-m="${m.id}"`} aria-label="${esc(m.titulo)}${draft?', rascunho':', '+pc+'% concluída'}">
 <span class="lc-mini-art"><img src="${IMG(m.area)}" alt="" decoding="async"></span><span class="lc-mini-tag">${draft?'Rascunho':(m.demo?'Demonstrativa':AREAS[m.area])}</span>
 <span class="lc-mini-t">${esc(m.titulo)}</span><span class="lc-mini-m">${AREAS[m.area]||''} · ${(m.etapas||[]).length+(draft?0:1)} etapas</span>
 ${draft?'':`<span class="lc-bar" aria-hidden="true"><i style="width:${pc}%"></i></span>`}${s&&s.done?`<span class="lc-mini-ok">${ic('check','h-3.5 w-3.5')}Concluída</span>`:''}</button>`};

function pMis(){const m=DEMO,s=stOf(m),pc=pctOf(m),started=s.i>0&&!s.done,ds=drafts();
 return `<button class="lc-next press lc-st" style="--d:0" data-a="lxopen" data-m="${m.id}" aria-label="Sua próxima missão: ${esc(m.titulo)}. ${s.done?'Concluída':started?pc+'% concluída':'Não iniciada'}">
  <span class="lc-next-art" aria-hidden="true"><img src="${IMG(m.area)}" alt="" decoding="async"></span>
  <span class="lc-eyebrow">Sua próxima missão</span>
  <span class="lc-next-t">${esc(m.titulo)}</span>
  <span class="lc-next-m">${ic('book','h-4 w-4')}${AREAS[m.area]} · ${m.etapas.length+1} etapas · ${m.dur} min</span>
  ${started||s.done?`<span class="lc-bar lc-bar-w"><i style="width:${pc}%"></i></span>`:''}
  <span class="lc-next-f"><span class="lc-tag">Missão demonstrativa</span><span class="lc-go">${s.done?'Rever':started?'Continuar':'Participar'}${ic('arrow','h-4 w-4')}</span></span></button>
 <div class="lc-acts lc-st" style="--d:1"><button class="lc-act lc-act-p press" data-a="lxstudio">${ic('pen','h-5 w-5')}<span>Criar missão</span></button><button class="lc-act press" data-a="lxcode">${ic('lock','h-5 w-5')}<span>Entrar com código</span></button></div>
 ${started?`<div class="lsec lc-st" style="--d:2"><h3>Em andamento</h3></div><button class="lc-row press lc-st" style="--d:2" data-a="lxopen" data-m="${m.id}"><span class="lc-row-ic"><img src="${IMG(m.area)}" alt=""></span><span class="min-w-0 flex-1"><span class="lc-row-t">${esc(m.titulo)}</span><span class="lc-bar mt-1.5"><i style="width:${pc}%"></i></span></span><span class="lc-pill">Etapa ${s.i+1}</span></button>`:''}
 <div class="lsec lc-st" style="--d:3"><h3>Missões disponíveis</h3><span class="mut">${1+ds.length}</span></div>
 <div class="lc-rail lc-st" style="--d:3">${mini(m)}${ds.map(d=>mini(d,{draft:1})).join('')}<button class="lc-mini lc-mini-new press" data-a="lxstudio"><span class="lc-plus" aria-hidden="true">+</span><span class="lc-mini-t">Crie a sua</span><span class="lc-mini-m">A partir de um PDF, slides ou texto</span></button></div>`}

function pEq(){return `<div class="lc-empty lc-st" style="--d:0">${lume('think','h-[96px] w-[78px]',1)}<span class="lc-badge">Em desenvolvimento</span><p class="lc-em-t">Missões em equipe estão chegando</p><p class="sub">Para resolver com colegas, sua turma precisa estar conectada a um servidor. Isso ainda não existe nesta prévia.</p></div>
 <div class="lsec lc-st" style="--d:1"><h3>Como vai funcionar</h3></div>
 <ol class="lc-how lc-st" style="--d:1"><li><b>1</b><span>Cada colega recebe uma parte do desafio.</span></li><li><b>2</b><span>As contribuições formam um quadro coletivo.</span></li><li><b>3</b><span>Cada etapa revela uma peça do <i>Mosaico do Conhecimento</i>.</span></li></ol>
 <div class="lc-mosaic lc-st" style="--d:2" aria-label="Ilustração do Mosaico do Conhecimento" role="img">${Array.from({length:12},(_,i)=>`<span class="${[0,1,4,5,6,9].includes(i)?'on':''}" style="--i:${i}"></span>`).join('')}<em>Ilustração</em></div>
 <button class="btn2 mt-5 w-full lc-st" style="--d:3" data-a="lxopen" data-m="${DEMO.id}">Treinar a missão sozinho</button>`}

function pEvo(){const L=lab(),done=Object.values(L.p).filter(x=>x&&x.done).length,got=ACH.filter(a=>S.ach[a[0]]).slice(-3),rv=L.rv.slice(0,4);
 const rk=[...FR.map(r=>({n:r[0],xp:r[1]})),{n:me(),xp:S.wk,me:1}].sort((a,b)=>b.xp-a.xp),pos=rk.findIndex(r=>r.me),ahead=pos>0?rk[pos-1]:null;
 const col=(r,p)=>`<li class="pcol p${p}" style="--d:${3-p}" aria-label="${p}º lugar: ${esc(r.n)}, ${r.xp} XP">${p==1?`<span class="pcrown" aria-hidden="true">${ic('crown','h-6 w-6')}</span>`:''}<span class="pav ${r.me?'me':''}" aria-hidden="true">${esc(r.n[0].toUpperCase())}</span><p class="pnm" aria-hidden="true">${esc(r.n)}</p><p class="pxp tn" aria-hidden="true">${r.xp} XP</p><div class="pblk" aria-hidden="true"><b>${p}</b></div></li>`;
 return `<div class="lc-stats lc-st" style="--d:0"><div class="lc-stat"><span class="lc-si" style="--c:#7C3AED">${ic('star','h-4 w-4')}</span><b class="tn">${S.wk}</b><span>XP na semana</span></div><div class="lc-stat"><span class="lc-si" style="--c:#F97316">${ic('flame','h-4 w-4')}</span><b class="tn">${streak()}</b><span>dias seguidos</span></div><div class="lc-stat"><span class="lc-si" style="--c:#10B981">${ic('check','h-4 w-4')}</span><b class="tn">${done}</b><span>missões feitas</span></div></div>
 <div class="lc-acts lc-st" style="--d:1"><button class="lc-act press" data-a="lxopen" data-m="${DEMO.id}">${ic('play','h-5 w-5')}<span>Retomar missão</span></button><button class="lc-act press" data-a="nav" data-k="bib">${ic('book','h-5 w-5')}<span>Revisar conteúdos</span></button></div>
 <div class="lsec lc-st" style="--d:1"><h3>Para revisar</h3></div>
 <div class="lc-box lc-st" style="--d:1">${rv.length?`<ul class="lc-rv">${rv.map(t=>`<li>${ic('bolt','h-4 w-4 lil')}<span>${esc(t)}</span></li>`).join('')}</ul>`:`<p class="sub">Nada para revisar ainda. Os conceitos que você errar nas missões aparecem aqui.</p>`}</div>
 <div class="lsec lc-st" style="--d:2"><h3>Conquistas recentes</h3></div>
 <div class="lc-box lc-st" style="--d:2">${got.length?`<ul class="lc-ach">${got.map(a=>`<li><span class="lc-si" style="--c:#7C3AED">${ic(a[3]=='sigma'?'m':(a[3]||'star'),'h-4 w-4')}</span><span><b>${esc(a[1])}</b><small>${esc(a[2])}</small></span></li>`).join('')}</ul>`:`<p class="sub">Conclua lições e missões para ganhar conquistas.</p>`}</div>
 <div class="lsec lc-st" style="--d:3"><h3>Ranking da semana</h3><span class="lc-badge">Demonstrativo</span></div>
 <p class="mut mt-1 text-[12px] lc-st" style="--d:3">Os outros nomes são exemplos: ainda não há outros estudantes conectados. Seu XP é real.</p>
 <ol class="pod ${seenPod?'':'in'}" aria-label="Pódio da semana (demonstrativo)">${rk.slice(0,3).map((r,i)=>col(r,i+1)).join('')}</ol>
 <div class="glass card cme mt-5 flex items-center gap-3 !p-4"><span class="hex grid h-11 w-11 shrink-0 place-items-center text-white" style="background:var(--g)">${ic('trend','h-5 w-5')}</span><div class="min-w-0 flex-1"><p class="text-[15px] font-bold">${esc(me())}: ${pos+1}º lugar</p><p class="mut text-[13px]">${ahead?`Faltam <b class="tn">${ahead.xp-S.wk+1} XP</b> para passar ${esc(ahead.n)}.`:'Você lidera a semana!'}</p></div><button class="btn2 shrink-0 !h-10 !px-4 text-[13px]" data-a="nav" data-k="des">Ganhar XP</button></div>
 ${rk.length>3?`<ol class="crows" start="4" aria-label="Demais posições">${rk.slice(3).map((r,i)=>`<li class="crow ${r.me?'me':''}" style="--d:${i}"><span class="tn w-5 text-center text-[16px] font-bold mut">${i+4}</span><span class="hex grid h-9 w-9 place-items-center text-[13px] font-bold text-white" style="background:var(--g)">${esc(r.n[0].toUpperCase())}</span><span class="flex-1 text-[15px] font-semibold">${esc(r.n)}</span><span class="tn mut text-[13px] font-semibold">${r.xp} XP</span></li>`).join('')}</ol>`:''}
 <form class="lc-nick" data-lc="nick"><label for="lcnick" class="text-[13px] font-semibold">Seu apelido no ranking <span class="mut font-normal">(opcional, fica só neste aparelho)</span></label><div class="mt-2 flex gap-2"><input id="lcnick" maxlength="20" autocomplete="off" value="${esc(S.nick||'')}" placeholder="Você"><button class="btn2 shrink-0" type="submit">Salvar</button></div></form>`}

function podFx(enter){if(seenPod)return;seenPod=true;FX.play('podium');if(!FX.calm())setTimeout(()=>{const a=$l('#v-com .p1 .pav');if(a&&view=='com')FX.burst(a,18)},1250)}

function setTab(t,focus){if(!TABS.some(x=>x[0]==t)||t==TAB)return;const s=$l('.lc-seg'),o=TABS.findIndex(x=>x[0]==TAB),n=TABS.findIndex(x=>x[0]==t);TAB=t;try{localStorage.setItem('sapLabTab',t)}catch(e){}
 if(s){s.querySelectorAll('[role=tab]').forEach(b=>{const on=b.dataset.t==t;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;if(on&&focus)b.focus()});segThumb(true)}
 FX.tap();panel(false);const p=$l('#lcp');if(p&&!FX.calm())p.animate([{opacity:0,translate:`${n>o?16:-16}px 0`},{opacity:1,translate:'0 0'}],{duration:300,easing:getComputedStyle(document.documentElement).getPropertyValue('--spring').trim()||'ease-out'})}

document.addEventListener('keydown',e=>{const b=e.target.closest&&e.target.closest('.lc-seg [role=tab]');if(!b)return;const i=TABS.findIndex(t=>t[0]==b.dataset.t);
 let j=e.key=='ArrowRight'?i+1:e.key=='ArrowLeft'?i-1:e.key=='Home'?0:e.key=='End'?TABS.length-1:null;if(j==null)return;e.preventDefault();j=(j+TABS.length)%TABS.length;setTab(TABS[j][0],true)});
document.addEventListener('submit',e=>{const f=e.target.closest('[data-lc=nick]');if(!f)return;e.preventDefault();const v=$l('#lcnick').value.replace(/[<>]/g,'').trim().slice(0,20);S.nick=v;save();toast(v?'Apelido salvo: '+v:'Apelido removido');panel(false)});

/* ---------- entrar com código (honesto: não há salas sem servidor) ---------- */
function codeSheet(){const m=$l('#modal');$l('.sheet',m).innerHTML=`<h3 id="m-h" class="text-[22px] leading-tight">Entrar com código</h3><p class="sub mt-2">Digite o código que o professor compartilhou.</p>
 <input id="lccode" class="lc-code mt-4" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABC123" aria-describedby="lccerr" aria-label="Código da sala">
 <p id="lccerr" class="lc-err" role="alert"></p><button class="btn mt-3 w-full" data-a="lccodego">Entrar</button><button class="btn2 mt-2 w-full" data-a="mclose">Cancelar</button>
 <p class="mut mt-4 text-[12px] leading-snug"><span class="lc-badge">Em desenvolvimento</span> As salas ao vivo ainda não estão conectadas a um servidor, então nenhuma sala existe nesta prévia.</p>`;
 m.classList.add('on');m.setAttribute('aria-hidden','false');setTimeout(()=>{const i=$l('#lccode');if(i)i.focus()},60)}

/* =========================================================
   PLAYER DE MISSÕES
   ========================================================= */
let LP=null;
const findM=id=>id==DEMO.id?DEMO:null;

function intro(m,test){const s=test?{i:0}:stOf(m),pc=test?0:pctOf(m),N=m.etapas.length+1;
 if(!test){visit('mis',m.id,m.titulo,'Missão · Comunidade','star','#5B21B6','#8B5CF6');const h0=S.hist&&S.hist[0];if(h0&&h0.k=='mis'){h0.kw=m.kw||'Missão';h0.img=IMG(m.area);save()}}
 screen(`${bk(test?'Editor':'Comunidade')}<div class="lx-intro"><span class="lx-cover"><img src="${IMG(m.area)}" alt="" decoding="async"></span>
  <p class="lx-kick">${esc(AREAS[m.area]||'')}${m.demo?' · Missão demonstrativa':''}${test?' · Modo teste':''}</p><h2 class="h2 mt-1">${esc(m.titulo)}</h2><p class="sub mt-2">${esc(m.objetivo||'')}</p>
  <div class="lx-meta"><span>${ic('puz','h-4 w-4')}${N} etapas</span><span>${ic('clock','h-4 w-4')}${m.dur||10} min</span>${m.modo?`<span>${ic('com','h-4 w-4')}${esc(m.modo)}</span>`:''}</div>
  ${!test&&(s.i>0||s.done)?`<div class="lc-bar mt-4"><i style="width:${pc}%"></i></div><p class="mut mt-1.5 text-[12px]">${s.done?'Concluída':`Etapa ${s.i+1} de ${N}`}</p>`:''}
  <ol class="lx-trail">${m.etapas.map((e,i)=>`<li class="${!test&&(s.done||i<s.i)?'done':''}"><b>${i+1}</b>${esc(e.nome||LabMec.NOMES[e.tipo])}</li>`).join('')}<li class="${s.done?'done':''}"><b>${N}</b>Evoluir</li></ol>
  ${m.demo?`<p class="lx-note2">${ic('com','h-4 w-4')}<span>Nesta prévia, a etapa em equipe roda na versão individual. Conteúdo autoral: confira com seu professor.</span></p>`:''}
  ${test?`<p class="lx-note2">${ic('pen','h-4 w-4')}<span>Modo teste: nada é salvo e não vale XP.</span></p>`:''}
  <button class="btn mt-6 w-full" data-a="lxstart">${s.done?'Fazer de novo':s.i>0?'Continuar':'Começar'}</button>${!test&&s.i>0&&!s.done?`<button class="btn2 mt-2 w-full" data-a="lxrestart">Recomeçar do início</button>`:''}</div>`,
  'com',test?()=>studioEditor():()=>go('com'));LP={m,test,i:test?0:(s.done?0:s.i),xp:0,first:0,wr:test?[]:((stOf(m).wr)||[]).slice()}}

function step(){const m=LP.m,N=m.etapas.length+1;if(LP.i>=m.etapas.length){finish();return}
 const e=m.etapas[LP.i];LP.tries=0;LP.revealed=false;
 screen(`<div class="lx-top"><button class="lx-x" data-a="lxquit" aria-label="Sair da missão${LP.test?'':'. O progresso fica salvo'}">${ic('back','h-4 w-4')}</button><div class="lx-prog" role="progressbar" aria-label="Progresso da missão" aria-valuemin="0" aria-valuemax="${N}" aria-valuenow="${LP.i+1}"><i style="width:${(LP.i)/N*100}%"></i></div><span class="lx-cnt tn">${LP.i+1}/${N}</span></div>
  <p class="lx-kick mt-5">Etapa ${LP.i+1} · ${esc(e.nome||LabMec.NOMES[e.tipo])}</p><h2 class="lx-h">${esc(e.instr)}</h2>
  ${e.coop?`<p class="lx-coop">${ic('com','h-4 w-4')}<span>Na versão em equipe, cada colega traz uma parte. <b>Em desenvolvimento</b>: aqui você resolve sozinho.</span></p>`:''}
  <div id="lxm" class="mt-5"></div><div id="lxhint" class="lx-hint" hidden role="status"></div>
  <div id="lxft" class="lx-foot"><button class="btn2" data-a="lxhint">${ic('bolt','h-4 w-4')}Dica</button><button class="btn flex-1" data-a="lxok" disabled>Confirmar</button></div><div id="lxfb" hidden></div>`,
  'com',()=>quit(),()=>{const host=$l('#lxm'),bar=$l('.lx-prog i');if(bar&&!calm())requestAnimationFrame(()=>{bar.style.width=(LP.i+1)/N*100+'%'});else if(bar)bar.style.width=(LP.i+1)/N*100+'%';
   try{LP.inst=LabMec[e.tipo](host,e.dados,{onChange:()=>{const b=$l('[data-a=lxok]');if(b)b.disabled=!LP.inst.ready()}});const b=$l('[data-a=lxok]');if(b)b.disabled=!LP.inst.ready()}
   catch(err){host.innerHTML=`<p class="lc-err">Esta etapa não pôde ser carregada. ${LP.test?'Revise os dados no editor.':''}</p>`;console.error(err)}})}

function feedback(r){const e=LP.m.etapas[LP.i],fb=$l('#lxfb'),ft=$l('#lxft'),btn=$l('[data-a=lxok]');ft.hidden=true;fb.hidden=false;
 if(r.ok){fb.className='lx-fb ok';fb.innerHTML=`<div class="lx-fbh">${lume('cheer','h-[64px] w-[52px]',1)}<div><p class="lx-fbt">${esc(e.ok||'Boa! Etapa concluída.')}</p>${LP.revealed?'':`<p class="lx-fbx">${LP.tries==1?'De primeira!':'Você corrigiu e acertou.'}</p>`}</div></div>${r.extra||''}<button class="btn mt-4 w-full" data-a="lxnext">Continuar</button>`;
  FX.res(true,fb.querySelector('.lx-fbt'));FX.say((e.ok||'Etapa concluída')+'. ');}
 else{fb.className='lx-fb bad';fb.innerHTML=`<div class="lx-fbh">${lume('think','h-[64px] w-[52px]',1)}<div><p class="lx-fbt">Quase! Veja o que ajustar.</p></div></div><ul class="lx-msgs">${r.msgs.map(t=>`<li>${esc(t)}</li>`).join('')}</ul><div class="mt-4 grid gap-2 ${LP.tries>=2?'grid-cols-2':''}"><button class="btn" data-a="lxretry">Corrigir</button>${LP.tries>=2?'<button class="btn2" data-a="lxreveal">Ver resposta</button>':''}</div>`;
  try{FX.play('bad',[10])}catch(_){}FX.say('Quase. '+r.msgs.join(' '))}
 fb.scrollIntoView({behavior:calm()?'auto':'smooth',block:'nearest'});const f=fb.querySelector('button');if(f)f.focus({preventScroll:true})}

function confirmStep(){if(!LP||!LP.inst||!LP.inst.ready())return;LP.tries++;const r=LP.inst.check();
 if(!r.ok){const e0=LP.m.etapas[LP.i];(e0.rev?[e0.rev]:(r.revisar||[])).forEach(t=>{if(!LP.wr.includes(t))LP.wr.push(t)})}
 else{const e=LP.m.etapas[LP.i];if(LP.tries==1)LP.first++;
  if(!LP.test&&LP.m.demo){const xp=LP.revealed?5:LP.tries==1?15:10;if(award(`lab:${LP.m.id}:${LP.i}`,xp,`Missão: ${e.nome}`))LP.xp+=xp}}
 feedback(r)}

function advance(){LP.i++;if(!LP.test){const L=lab(),st=L.p[LP.m.id]||{};L.p[LP.m.id]={...st,i:LP.i,wr:LP.wr.slice(0,12),done:st.done||false};save()}step()}

function finish(){const m=LP.m,N=m.etapas.length+1,L=lab();
 if(!LP.test){if(m.demo&&award(`lab:${m.id}:fim`,30,'Missão concluída: '+m.titulo))LP.xp+=30;
  L.p[m.id]={i:0,done:true,wr:[],em:Date.now()};LP.wr.forEach(t=>{if(!L.rv.includes(t))L.rv.unshift(t)});L.rv=L.rv.slice(0,12);save();
  if(LP.wr.length&&typeof addRev==='function'&&m.area)try{addRev(AREAS[m.area],m.area,LP.wr.slice(0,4))}catch(_){}}
 screen(`<div class="lx-top"><span class="lx-x" aria-hidden="true"></span><div class="lx-prog" aria-hidden="true"><i style="width:100%"></i></div><span class="lx-cnt tn">${N}/${N}</span></div>
 <div class="lx-end">${lume('cheer','h-[120px] w-[96px]')}<p class="lx-kick">Etapa ${N} · Evoluir</p><h2 class="h2 mt-1">${LP.test?'Teste concluído!':'Missão concluída!'}</h2>
  <div class="lx-stats"><div><b class="tn">${LP.test?'—':'+'+LP.xp}</b><span>XP${LP.test?' (teste)':LP.xp?'':' (já recebido)'}</span></div><div><b class="tn">${LP.first}/${m.etapas.length}</b><span>de primeira</span></div><div><b class="tn">${m.etapas.length}</b><span>etapas</span></div></div>
  ${m.sintese?`<div class="lx-card"><p class="lx-ct">O que você aprendeu</p><ul class="lx-sum">${m.sintese.map(t=>`<li>${ic('check','h-4 w-4')}<span>${esc(t)}</span></li>`).join('')}</ul></div>`:''}
  ${m.conceitos?`<div class="lx-chips">${m.conceitos.map(t=>`<span class="lx-chip">${esc(t)}</span>`).join('')}</div>`:''}
  ${LP.wr.length?`<div class="lx-card"><p class="lx-ct">Para revisar</p><ul class="lx-sum rv">${LP.wr.slice(0,5).map(t=>`<li>${ic('bolt','h-4 w-4')}<span>${esc(t)}</span></li>`).join('')}</ul>${LP.test?'':'<p class="mut mt-2 text-[12px]">Adicionado à sua revisão.</p>'}</div>`:''}
  ${LP.test?`<button class="btn mt-6 w-full" data-a="lsback">Voltar ao editor</button>`:`<p class="lx-ct mt-6">Próxima atividade</p><div class="mt-2 grid gap-2"><button class="lc-row press" data-a="game" data-g="tim"><span class="lc-row-ic"><img src="capas/jogo-tim.jpg" alt=""></span><span class="min-w-0 flex-1"><span class="lc-row-t">Linha do Tempo de São Paulo</span><span class="mut text-[12px]">Missão pela cidade</span></span>${ic('arrow','h-4 w-4')}</button><button class="lc-row press" data-a="route" data-r="hist"><span class="lc-row-ic"><img src="${IMG('hist')}" alt=""></span><span class="min-w-0 flex-1"><span class="lc-row-t">Rota de História</span><span class="mut text-[12px]">Biblioteca ENEM</span></span>${ic('arrow','h-4 w-4')}</button></div>
  <button class="btn mt-6 w-full" data-a="lxhome">Continuar aprendendo</button>`}</div>`,'com',LP.test?()=>studioEditor():()=>go('com'),()=>{(window.SapSound&&!LP.test?SapSound.como('missao_concluida',()=>FX.done($l('.lx-end h2'))):FX.done($l('.lx-end h2')))})}

function quit(){if(LP&&LP.test){studioEditor();return}go('com')}

/* =========================================================
   ESTÚDIO DE MISSÕES
   ========================================================= */
const MAXB=20*1024*1024,PDFJS='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/',JSZIP='https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
let ST=null;
const fresh=()=>({file:null,pages:[],kind:'',cfg:{obj:null,part:null,ritmo:null,area:'hist',dif:'media',dur:10},q:0,d:null,abort:null});
const loadScript=src=>new Promise((ok,no)=>{if(document.querySelector(`script[src="${src}"]`)){const t=setInterval(()=>{if((src.includes('pdf.js')&&window.pdfjsLib)||(src.includes('jszip')&&window.JSZip)){clearInterval(t);ok()}},50);setTimeout(()=>{clearInterval(t);no(new Error('timeout'))},20000);return}const s=document.createElement('script');s.src=src;s.onload=()=>ok();s.onerror=()=>{s.remove();no(new Error('load'))};document.head.appendChild(s)});
const kb=n=>n>1048576?(n/1048576).toFixed(1).replace('.',',')+' MB':Math.max(1,Math.round(n/1024))+' KB';
const words=t=>(String(t).trim().match(/\S+/g)||[]).length;

function studio(){ST=fresh();studioStart()}
function studioStart(){const ds=drafts();
 screen(`${bk('Comunidade')}<div class="ls-hero">${lume('think','h-[88px] w-[70px]',1)}<div><h2 class="h2">Transforme sua aula em uma experiência.</h2><p class="sub mt-2">Envie seu material e crie atividades interativas.</p></div></div>
 <div class="ls-drop" id="lsdrop"><span class="ls-drop-ic" aria-hidden="true">${ic('book','h-6 w-6')}</span><button class="btn" data-a="lspick">Adicionar material</button><p class="ls-drop-t">ou arraste um PDF ou PPTX até aqui</p><p class="mut text-[12px]">PDF ou PowerPoint (.pptx), até 20 MB. O arquivo é lido só neste aparelho: não é enviado nem guardado.</p>
  <input id="lsfile" type="file" accept=".pdf,.pptx,application/pdf,application/vnd.openxmlformats-officedocument.presentationml.presentation" hidden></div>
 <div class="mt-3 grid grid-cols-2 gap-2"><button class="btn2" data-a="lspaste">Colar texto</button><button class="btn2" data-a="lsmanual">Criar manualmente</button></div>
 ${ds.length?`<div class="lsec"><h3>Seus rascunhos</h3><span class="mut">só neste aparelho</span></div><div class="mt-3 grid gap-2">${ds.map(d=>`<div class="lc-row"><span class="lc-row-ic"><img src="${IMG(d.area)}" alt=""></span><span class="min-w-0 flex-1"><span class="lc-row-t">${esc(d.titulo||'Sem título')}</span><span class="mut text-[12px]">${(d.etapas||[]).length} etapas · ${AREAS[d.area]||''}</span></span><button class="btn2 !h-9 !px-3 text-[13px]" data-a="lsedit" data-d="${d.id}">Editar</button></div>`).join('')}</div>`:''}`,
 'com',()=>go('com'),()=>{const dz=$l('#lsdrop'),fi=$l('#lsfile');fi.addEventListener('change',()=>{if(fi.files[0])readFile(fi.files[0])});
  ['dragenter','dragover'].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.add('over')}));['dragleave','drop'].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.remove('over')}));
  dz.addEventListener('drop',e=>{const f=e.dataTransfer&&e.dataTransfer.files[0];if(f)readFile(f)})})}

function readView(name,size,msg,pct){screen(`${bk('Estúdio')}<h2 class="h2">Lendo o material</h2>
 <div class="ls-file mt-5" role="status" aria-live="polite"><span class="ls-file-ic">${ic('book','h-5 w-5')}</span><div class="min-w-0 flex-1"><p class="truncate text-[15px] font-semibold">${esc(name)}</p><p class="mut text-[12px]">${size}</p><div class="lc-bar mt-2"><i id="lsbar" style="width:${pct||0}%"></i></div><p id="lsmsg" class="mut mt-1.5 text-[12px]">${esc(msg)}</p></div></div>
 <div class="mt-4 flex items-center gap-3">${lume('think','h-[56px] w-[46px]',1)}<p class="sub">A Lumiri está lendo cada página.</p></div><button class="btn2 mt-5 w-full" data-a="lscancel">Cancelar</button>`,'com',()=>{if(ST.abort)ST.abort();studioStart()})}
const prog=(p,msg)=>{const b=$l('#lsbar'),m=$l('#lsmsg');if(b)b.style.width=p+'%';if(m)m.textContent=msg};
function fail(t){screen(`${bk('Estúdio')}<div class="lc-empty">${lume('think','h-[88px] w-[70px]',1)}<p class="lc-em-t">Não deu para usar esse arquivo</p><p class="sub">${esc(t)}</p></div><button class="btn mt-5 w-full" data-a="lsrestart">Escolher outro material</button><button class="btn2 mt-2 w-full" data-a="lspaste">Colar texto</button>`,'com',()=>studioStart())}

async function readFile(f){ST=fresh();const name=f.name||'arquivo',ext=(name.split('.').pop()||'').toLowerCase();
 if(f.size>MAXB){fail(`O arquivo tem ${kb(f.size)}. O limite é 20 MB.`);return}
 if(!['pdf','pptx'].includes(ext)){fail('Envie um PDF ou PowerPoint (.pptx), ou cole o texto. Outros formatos ainda não são lidos.');return}
 let cancelled=false;ST.abort=()=>{cancelled=true};readView(name,kb(f.size),'Abrindo o arquivo…',2);
 try{const buf=await f.arrayBuffer();if(cancelled)return;const h=new Uint8Array(buf.slice(0,4)),sig=String.fromCharCode(...h);
  if(ext=='pdf'&&!sig.startsWith('%PDF')){fail('Este arquivo não parece ser um PDF válido.');return}
  if(ext=='pptx'&&!sig.startsWith('PK')){fail('Este arquivo não parece ser um PowerPoint (.pptx) válido.');return}
  const pages=[];
  if(ext=='pdf'){prog(5,'Carregando o leitor de PDF…');try{await loadScript(PDFJS+'pdf.min.js')}catch(e){fail('Não foi possível carregar o leitor de PDF. Verifique a conexão e tente de novo.');return}
   pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS+'pdf.worker.min.js';const doc=await pdfjsLib.getDocument({data:buf}).promise;ST.abort=()=>{cancelled=true;try{doc.destroy()}catch(_){}};
   for(let i=1;i<=doc.numPages;i++){if(cancelled)return;prog(5+i/doc.numPages*95,`Lendo página ${i} de ${doc.numPages}`);const pg=await doc.getPage(i),tc=await pg.getTextContent();let t='';tc.items.forEach(it=>{t+=it.str+(it.hasEOL?'\n':' ')});pages.push({n:i,t:t.replace(/[ \t]+/g,' ').replace(/\n{3,}/g,'\n\n').trim()})}
   try{doc.destroy()}catch(_){}ST.kind='página'}
  else{prog(5,'Carregando o leitor de slides…');try{await loadScript(JSZIP)}catch(e){fail('Não foi possível carregar o leitor de slides. Verifique a conexão e tente de novo.');return}
   const zip=await JSZip.loadAsync(buf);if(!zip.file('ppt/presentation.xml')){fail('Este arquivo não parece ser uma apresentação do PowerPoint.');return}
   const sl=Object.keys(zip.files).map(p=>p.match(/^ppt\/slides\/slide(\d+)\.xml$/)).filter(Boolean).map(m=>[+m[1],m[0]]).sort((a,b)=>a[0]-b[0]);
   for(let k=0;k<sl.length;k++){if(cancelled)return;prog(5+(k+1)/sl.length*95,`Lendo slide ${k+1} de ${sl.length}`);const xml=new DOMParser().parseFromString(await zip.file(sl[k][1]).async('string'),'application/xml');
    const ps=[...xml.getElementsByTagName('a:p')].map(p=>[...p.getElementsByTagName('a:t')].map(t=>t.textContent).join('')).filter(s=>s.trim());pages.push({n:k+1,t:ps.join('\n')})}
   ST.kind='slide'}
  if(cancelled)return;ST.file={name,size:f.size};ST.pages=pages;const total=pages.reduce((a,p)=>a+words(p.t),0);
  if(!pages.length){fail('Não encontramos páginas ou slides neste arquivo.');return}
  if(total<20){fail(ext=='pdf'?'Não encontramos texto. Parece uma imagem escaneada, e esse tipo ainda não é lido.':'Os slides quase não têm texto. Imagens e gráficos ainda não são interpretados.');return}
  readDone(total)}
 catch(err){if(!cancelled){console.error(err);fail(/password/i.test(String(err&&err.message))?'O PDF está protegido por senha.':'Não foi possível ler este arquivo. Ele pode estar corrompido.')}}}

function readDone(total){const P=ST.pages,k=ST.kind||'parte',pl=k=='página'?'páginas':k=='slide'?'slides':'partes';
 screen(`${bk('Estúdio')}<h2 class="h2">Pronto! Encontramos ${P.length} ${P.length>1?pl:k}.</h2><p class="sub mt-2">${total} palavras lidas${ST.file?' de '+esc(ST.file.name):''}.</p>
 ${total<150?`<p class="lx-note2 mt-4">${ic('bolt','h-4 w-4')}<span>Conteúdo curto: talvez não renda uma missão completa. Você pode continuar mesmo assim.</span></p>`:''}
 ${ST.kind=='slide'?`<p class="lx-note2 mt-3">${ic('book','h-4 w-4')}<span>Lemos só o texto dos slides. Imagens e gráficos ainda não são interpretados.</span></p>`:''}
 <details class="ls-prev mt-4" open><summary data-a="x">Prévia do conteúdo</summary><ol>${P.slice(0,40).map(p=>`<li><b>${k=='texto'?'Texto':(k=='página'?'Pág.':'Slide')} ${p.n}</b><span>${esc(p.t.slice(0,160))||'<i class="mut">sem texto</i>'}${p.t.length>160?'…':''}</span></li>`).join('')}</ol></details>
 <button class="btn mt-6 w-full" data-a="lscfg">Continuar</button>`,'com',()=>studioStart())}

function pasteView(){screen(`${bk('Estúdio')}<h2 class="h2">Colar texto</h2><p class="sub mt-2">Cole o conteúdo da aula. Ele fica só neste aparelho.</p>
 <textarea id="lstxt" rows="12" class="mt-4" placeholder="Cole aqui o texto da sua aula…"></textarea><p class="mut mt-1.5 text-[12px]"><span id="lswc">0</span> palavras</p><p id="lserr" class="lc-err" role="alert"></p>
 <button class="btn mt-4 w-full" data-a="lsusetxt">Usar este texto</button>`,'com',()=>studioStart(),()=>{const t=$l('#lstxt');t.addEventListener('input',()=>{$l('#lswc').textContent=words(t.value)});t.focus()})}

/* --- configuração: uma pergunta por vez --- */
const QS=[
 ['obj','Qual é o objetivo da missão?',[['comp','Compreender conceitos'],['rev','Revisar conteúdos'],['prob','Resolver problemas'],['eq','Trabalhar em equipe'],['aval','Preparar para avaliação']]],
 ['part','Como os alunos participarão?',[['ind','Individual'],['eq','Em equipe'],['mix','Modo misto']]],
 ['ritmo','Qual é o ritmo?',[['vivo','Ao vivo'],['livre','No próprio ritmo']]]];
function cfgView(){const c=ST.cfg,q=ST.q;
 if(q<QS.length){const [k,t,ops]=QS[q];screen(`${bk('Voltar')}<div class="ls-steps" aria-hidden="true">${[0,1,2,3].map(i=>`<i class="${i<=q?'on':''}"></i>`).join('')}</div><p class="lx-kick mt-4">Pergunta ${q+1} de 4</p><h2 class="h2 mt-1">${t}</h2>
  <div class="lx-opts mt-5" role="radiogroup" aria-label="${t}">${ops.map(o=>`<button type="button" class="lx-opt" role="radio" aria-checked="${c[k]==o[0]}" data-a="lsq" data-k="${k}" data-v="${o[0]}"><span class="lx-dot" aria-hidden="true"></span>${o[1]}</button>`).join('')}</div>
  ${(k=='part'&&c.part&&c.part!='ind')||(k=='ritmo'&&c.ritmo=='vivo')?`<p class="lx-note2 mt-3">${ic('com','h-4 w-4')}<span>${k=='part'?'Equipes':'Aulas ao vivo'} precisam de servidor e estão em desenvolvimento. Por enquanto, a missão pode ser testada individualmente.</span></p>`:''}
  <button class="btn mt-6 w-full" data-a="lsqnext" ${c[k]?'':'disabled'}>Continuar</button>`,'com',()=>{if(ST.q>0){ST.q--;cfgView()}else studioStart()});return}
 screen(`${bk('Voltar')}<div class="ls-steps" aria-hidden="true">${[0,1,2,3].map(()=>'<i class="on"></i>').join('')}</div><p class="lx-kick mt-4">Pergunta 4 de 4</p><h2 class="h2 mt-1">Últimos detalhes</h2>
  <p class="ls-lbl">Disciplina</p><div class="flex flex-wrap gap-2">${Object.entries(AREAS).map(([k,n])=>`<button class="pill ${c.area==k?'on lc-on':''}" aria-pressed="${c.area==k}" data-a="lsset" data-k="area" data-v="${k}">${n}</button>`).join('')}</div>
  <p class="ls-lbl">Dificuldade</p><div class="flex flex-wrap gap-2">${[['facil','Fácil'],['media','Média'],['dificil','Difícil']].map(([k,n])=>`<button class="pill ${c.dif==k?'on lc-on':''}" aria-pressed="${c.dif==k}" data-a="lsset" data-k="dif" data-v="${k}">${n}</button>`).join('')}</div>
  <p class="ls-lbl">Duração aproximada</p><div class="flex flex-wrap gap-2">${[5,10,15,20].map(n=>`<button class="pill ${c.dur==n?'on lc-on':''}" aria-pressed="${c.dur==n}" data-a="lsset" data-k="dur" data-v="${n}">${n} min</button>`).join('')}</div>
  <button class="btn mt-7 w-full" data-a="lsbuild">Montar a missão</button>`,'com',()=>{ST.q=QS.length-1;cfgView()})}

/* --- editor --- */
const DEF={conecte:{instr:'Conecte os conceitos.',dados:{rotulos:['Conceito','Relação'],pares:[['','',''],['','','']]}},
 linha:{instr:'Coloque os acontecimentos em ordem.',dados:{eventos:[['','',''],['','',''],['','','']]}},
 monte:{instr:'Monte a explicação.',dados:{texto:'',distratores:[],expl:''}}};
const newStep=t=>({tipo:t,nome:LabMec.NOMES[t],instr:DEF[t].instr,dica:'',origem:'',dados:JSON.parse(JSON.stringify(DEF[t].dados))});
function newDraft(){const c=ST.cfg;return{id:'rd-'+Date.now().toString(36),titulo:'',objetivo:'',area:c.area,dif:c.dif,dur:c.dur,cfg:{obj:c.obj,part:c.part,ritmo:c.ritmo},origem:ST.file?ST.file.name:(ST.pages.length?'Texto colado':''),etapas:[newStep('conecte')]}}

function stepForm(e,i,n){const d=e.dados,org=ST.pages.length?`<label class="ls-f">Origem<select data-f="origem" data-s="${i}"><option value="">Não indicar</option><option value="comp" ${e.origem=='comp'?'selected':''}>Conteúdo complementar (fora do material)</option>${ST.pages.map(p=>`<option value="${p.n}" ${String(e.origem)==String(p.n)?'selected':''}>${ST.kind=='slide'?'Slide':ST.kind=='página'?'Página':'Texto'} ${p.n}</option>`).join('')}</select></label>`:'';
 let body='';
 if(e.tipo=='conecte')body=`<p class="ls-sub">Pares (o primeiro leva ao segundo)</p>${d.pares.map((p,k)=>`<div class="ls-row3"><input data-f="par" data-s="${i}" data-k="${k}" data-c="0" value="${esc(p[0])}" placeholder="Conceito" aria-label="Par ${k+1}: conceito"><input data-f="par" data-s="${i}" data-k="${k}" data-c="1" value="${esc(p[1])}" placeholder="Relação" aria-label="Par ${k+1}: relação"><input class="w" data-f="par" data-s="${i}" data-k="${k}" data-c="2" value="${esc(p[2])}" placeholder="Explicação curta (aparece no erro)" aria-label="Par ${k+1}: explicação">${d.pares.length>2?`<button class="ls-rm" data-a="lsrow" data-s="${i}" data-k="${k}" data-op="rm" aria-label="Remover par ${k+1}">✕</button>`:''}</div>`).join('')}${d.pares.length<6?`<button class="ls-add" data-a="lsrow" data-s="${i}" data-op="add">+ Adicionar par</button>`:''}`;
 if(e.tipo=='linha')body=`<p class="ls-sub">Acontecimentos (a ordem certa é pelo ano)</p>${d.eventos.map((p,k)=>`<div class="ls-row3"><input class="yr" inputmode="numeric" data-f="ev" data-s="${i}" data-k="${k}" data-c="0" value="${esc(p[0])}" placeholder="Ano" aria-label="Acontecimento ${k+1}: ano"><input data-f="ev" data-s="${i}" data-k="${k}" data-c="1" value="${esc(p[1])}" placeholder="Acontecimento" aria-label="Acontecimento ${k+1}: título"><input class="w" data-f="ev" data-s="${i}" data-k="${k}" data-c="2" value="${esc(p[2])}" placeholder="Explicação curta" aria-label="Acontecimento ${k+1}: explicação">${d.eventos.length>3?`<button class="ls-rm" data-a="lsrow" data-s="${i}" data-k="${k}" data-op="rm" aria-label="Remover acontecimento ${k+1}">✕</button>`:''}</div>`).join('')}${d.eventos.length<7?`<button class="ls-add" data-a="lsrow" data-s="${i}" data-op="add">+ Adicionar acontecimento</button>`:''}`;
 if(e.tipo=='monte')body=`<label class="ls-f">Texto com lacunas<textarea rows="4" data-f="texto" data-s="${i}" placeholder="Ex.: A [fotossíntese] transforma luz em energia.">${esc(d.texto)}</textarea><small class="mut">Coloque entre [colchetes] as partes que o estudante vai encaixar.</small></label>
  <label class="ls-f">Peças extras (opcional)<input data-f="distr" data-s="${i}" value="${esc((d.distratores||[]).join(', '))}" placeholder="Separe por vírgula"></label><label class="ls-f">Explicação final<input data-f="expl" data-s="${i}" value="${esc(d.expl||'')}" placeholder="Uma frase que resume a ideia"></label>`;
 return `<li class="ls-step"><div class="ls-sh"><b>${i+1}</b><span class="min-w-0 flex-1 truncate">${esc(LabMec.NOMES[e.tipo])}</span><button class="ls-ib" data-a="lsmv" data-s="${i}" data-v="-1" aria-label="Mover etapa ${i+1} para cima" ${i==0?'disabled':''}>▲</button><button class="ls-ib" data-a="lsmv" data-s="${i}" data-v="1" aria-label="Mover etapa ${i+1} para baixo" ${i==n-1?'disabled':''}>▼</button><button class="ls-ib" data-a="lsdel" data-s="${i}" aria-label="Remover etapa ${i+1}">✕</button></div>
  <label class="ls-f">Instrução<input data-f="instr" data-s="${i}" maxlength="70" value="${esc(e.instr)}"></label>${body}<label class="ls-f">Dica (opcional)<input data-f="dica" data-s="${i}" value="${esc(e.dica)}" placeholder="Uma pista curta"></label>${org}</li>`}

function studioEditor(){if(!ST)ST=fresh();if(!ST.d)ST.d=newDraft();const d=ST.d,P=ST.pages;
 screen(`${bk('Estúdio')}<p class="lx-kick">Editor de missão${ST.d.origem?' · '+esc(ST.d.origem):''}</p><h2 class="h2 mt-1">Monte as etapas</h2>
 <div class="ls-ai mt-4"><span class="lc-si" style="--c:#7C3AED">${ic('bolt','h-4 w-4')}</span><div class="min-w-0"><p class="text-[14px] font-bold">Sugestões automáticas <span class="lc-badge">Em desenvolvimento</span></p><p class="mut text-[12px] leading-snug">Quando a IA estiver conectada, ela vai propor etapas a partir do seu material para você revisar. Por enquanto, monte manualmente.</p></div></div>
 <label class="ls-f mt-4">Título da missão<input data-f="titulo" maxlength="80" value="${esc(d.titulo)}" placeholder="Ex.: Como a fotossíntese sustenta a vida?"></label>
 <label class="ls-f">Objetivo em uma frase<input data-f="objetivo" maxlength="120" value="${esc(d.objetivo)}" placeholder="O que o estudante vai entender"></label>
 <p class="mut text-[12px]">${AREAS[d.area]} · ${({facil:'Fácil',media:'Média',dificil:'Difícil'})[d.dif]} · ${d.dur} min</p>
 ${P.length?`<details class="ls-prev mt-4"><summary data-a="x">Seu material (${P.length})</summary><ol>${P.map(p=>`<li><b>${ST.kind=='slide'?'Slide':ST.kind=='página'?'Pág.':'Texto'} ${p.n}</b><span class="ls-sel">${esc(p.t)}</span></li>`).join('')}</ol></details>`:''}
 <ol class="ls-trail">${d.etapas.map((e,i)=>stepForm(e,i,d.etapas.length)).join('')}</ol>
 ${d.etapas.length<8?`<p class="ls-lbl">Adicionar etapa</p><div class="grid gap-2 sm:grid-cols-3">${['conecte','linha','monte'].map(t=>`<button class="btn2" data-a="lsaddst" data-t="${t}">+ ${LabMec.NOMES[t]}</button>`).join('')}</div>`:''}
 <div id="lserr" class="lc-err" role="alert"></div>
 <div class="mt-6 grid grid-cols-2 gap-2"><button class="btn2" data-a="lssave">Salvar rascunho</button><button class="btn" data-a="lstest">Testar missão</button></div>
 <button class="btn2 mt-2 w-full" disabled aria-describedby="lspubn">Publicar para a turma</button><p id="lspubn" class="mut mt-1.5 text-center text-[12px]">Publicar exige conexão com a turma, que está em desenvolvimento.</p>
 ${drafts().some(x=>x.id==d.id)?`<button class="lc-del mt-5" data-a="lsdeldraft">Excluir rascunho</button>`:''}`,
 'com',()=>studioStart())}

['input','change'].forEach(ev=>document.addEventListener(ev,onEdit));
function onEdit(e){const t=e.target;if(!ST||!ST.d||!t.dataset||!t.dataset.f||!t.closest||!t.closest('#v-in'))return;const d=ST.d,f=t.dataset.f,s=+t.dataset.s,st=d.etapas[s];
 if(f=='titulo'||f=='objetivo'){d[f]=t.value;return}if(!st)return;
 if(f=='instr'||f=='dica'||f=='origem'){st[f]=t.value;return}
 if(f=='par')st.dados.pares[+t.dataset.k][+t.dataset.c]=t.value;
 if(f=='ev')st.dados.eventos[+t.dataset.k][+t.dataset.c]=t.value;
 if(f=='texto')st.dados.texto=t.value;if(f=='expl')st.dados.expl=t.value;
 if(f=='distr')st.dados.distratores=t.value.split(',').map(x=>x.trim()).filter(Boolean)}

function validate(d){const er=[];if(!d.titulo.trim())er.push('Dê um título à missão.');if(!d.etapas.length)er.push('Adicione pelo menos uma etapa.');
 d.etapas.forEach((e,i)=>{const n=`Etapa ${i+1}`;if(!e.instr.trim())er.push(`${n}: escreva a instrução.`);
  if(e.tipo=='conecte'){const ok=e.dados.pares.filter(p=>p[0].trim()&&p[1].trim());if(ok.length<2)er.push(`${n}: complete pelo menos 2 pares.`);if(e.dados.pares.some(p=>(p[0].trim()||p[1].trim())&&!(p[0].trim()&&p[1].trim())))er.push(`${n}: há um par incompleto.`);const r=ok.map(p=>p[1].trim().toLowerCase());if(new Set(r).size<r.length)er.push(`${n}: as relações precisam ser diferentes.`)}
  if(e.tipo=='linha'){const ok=e.dados.eventos.filter(p=>String(p[0]).trim()&&p[1].trim());if(ok.length<3)er.push(`${n}: complete pelo menos 3 acontecimentos.`);if(ok.some(p=>!/^-?\d{1,4}$/.test(String(p[0]).trim())))er.push(`${n}: o ano deve ser um número (ex.: 1889).`);const y=ok.map(p=>+p[0]);if(new Set(y).size<y.length)er.push(`${n}: não repita anos; a ordem fica ambígua.`)}
  if(e.tipo=='monte'){if(!/\[[^\]]+\]/.test(e.dados.texto))er.push(`${n}: marque ao menos uma lacuna com [colchetes].`)}});return er}

function toMission(d){return{id:d.id,titulo:d.titulo.trim(),objetivo:d.objetivo.trim(),area:d.area,dur:d.dur,modo:d.cfg&&d.cfg.part=='eq'?'Em equipe':d.cfg&&d.cfg.part=='mix'?'Misto':'Individual',
 etapas:d.etapas.map(e=>({tipo:e.tipo,nome:LabMec.NOMES[e.tipo],instr:e.instr.trim(),dica:e.dica.trim()||'Releia o material com atenção.',ok:'Boa! Etapa concluída.',
  dados:e.tipo=='conecte'?{rotulos:e.dados.rotulos,pares:e.dados.pares.filter(p=>p[0].trim()&&p[1].trim()).map(p=>p.map(x=>x.trim()))}:e.tipo=='linha'?{eventos:e.dados.eventos.filter(p=>String(p[0]).trim()&&p[1].trim()).map(p=>[+p[0],p[1].trim(),p[2].trim()])}:{texto:e.dados.texto,distratores:e.dados.distratores||[],expl:e.dados.expl||''}}))}}

function showErr(er){const b=$l('#lserr');if(b){b.innerHTML=er.length?`<p><b>Falta completar:</b></p><ul>${er.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'';if(er.length)b.scrollIntoView({behavior:calm()?'auto':'smooth',block:'center'})}}

/* =========================================================
   AÇÕES
   ========================================================= */
Object.assign(A,{
 lctab(b){setTab(b.dataset.t)},
 lxopen(b){const m=findM(b.dataset.m);if(m)intro(m,false)},
 lxstart(){if(!LP)return;step()},
 lxrestart(){if(!LP||LP.test)return;const L=lab();L.p[LP.m.id]={i:0,done:false,wr:[]};save();LP.i=0;LP.wr=[];step()},
 lxok(){confirmStep()},
 lxhint(){const e=LP&&LP.m.etapas[LP.i],h=$l('#lxhint');if(!e||!h)return;h.hidden=false;h.innerHTML=`${ic('bolt','h-4 w-4')}<span>${esc(e.dica||'Releia a instrução com calma.')}</span>`;FX.tap()},
 lxretry(){if(!LP||!LP.inst)return;LP.inst.retry();$l('#lxfb').hidden=true;$l('#lxft').hidden=false;const b=$l('[data-a=lxok]');if(b){b.disabled=!LP.inst.ready();}const m=$l('#lxm');if(m)m.scrollIntoView({behavior:calm()?'auto':'smooth',block:'start'})},
 lxreveal(){if(!LP||!LP.inst)return;LP.inst.reveal();LP.revealed=true;const ex=(LP.inst.explain?LP.inst.explain():[]).filter(Boolean);
  if(!LP.test&&LP.m.demo){const e=LP.m.etapas[LP.i];if(award(`lab:${LP.m.id}:${LP.i}`,5,`Missão: ${e.nome}`))LP.xp+=5}
  feedback({ok:true,extra:ex.length?`<ul class="lx-msgs ok">${ex.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''})},
 lxnext(){advance()},lxquit(){quit()},lxhome(){go('com')},
 lxstudio(){studio()},lxcode(){codeSheet()},
 lccodego(){const i=$l('#lccode'),e=$l('#lccerr');if(!i||!e)return;const v=i.value.trim().toUpperCase();i.value=v;
  e.textContent=!/^[A-Z0-9]{6}$/.test(v)?'O código tem 6 letras ou números.':'Sala não encontrada. As salas ao vivo ainda não estão conectadas a um servidor.';i.focus()},
 lspick(){const f=$l('#lsfile');if(f)f.click()},lsrestart(){studio()},lscancel(){if(ST&&ST.abort)ST.abort();toast('Leitura cancelada');studioStart()},
 lspaste(){if(!ST)ST=fresh();pasteView()},
 lsusetxt(){const t=$l('#lstxt').value,n=words(t);if(n<20){$l('#lserr').textContent='Cole um texto um pouco maior (pelo menos 20 palavras).';return}
  ST=fresh();ST.kind='texto';ST.pages=t.split(/\n\s*\n/).map(s=>s.trim()).filter(Boolean).slice(0,40).map((s,i)=>({n:i+1,t:s}));readDone(n)},
 lsmanual(){ST=fresh();ST.q=0;cfgView()},lscfg(){ST.q=0;cfgView()},
 lsq(b){ST.cfg[b.dataset.k]=b.dataset.v;FX.tap();cfgView()},lsqnext(){ST.q++;cfgView()},
 lsset(b){ST.cfg[b.dataset.k]=b.dataset.k=='dur'?+b.dataset.v:b.dataset.v;FX.tap();cfgView()},
 lsbuild(){ST.d=newDraft();studioEditor()},
 lsaddst(b){ST.d.etapas.push(newStep(b.dataset.t));studioEditor();setTimeout(()=>{const l=[...document.querySelectorAll('.ls-step')].pop();if(l){l.scrollIntoView({behavior:calm()?'auto':'smooth',block:'start'});const i=l.querySelector('input');if(i)i.focus({preventScroll:true})}},60)},
 lsmv(b){const i=+b.dataset.s,j=i+(+b.dataset.v),E=ST.d.etapas;if(j<0||j>=E.length)return;[E[i],E[j]]=[E[j],E[i]];studioEditor();setTimeout(()=>{const x=document.querySelectorAll('.ls-step')[j];if(x){x.scrollIntoView({block:'center'});const bb=x.querySelector(`[data-a=lsmv][data-v="${b.dataset.v}"]`);(bb&&!bb.disabled?bb:x.querySelector('[data-a=lsmv]:not(:disabled)')).focus({preventScroll:true})}},30)},
 lsdel(b){const i=+b.dataset.s;if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='?';b.setAttribute('aria-label','Toque de novo para remover a etapa');setTimeout(()=>{if(b.isConnected){b.dataset.arm='';b.textContent='✕'}},3000);return}ST.d.etapas.splice(i,1);studioEditor()},
 lsrow(b){const st=ST.d.etapas[+b.dataset.s],arr=st.tipo=='conecte'?st.dados.pares:st.dados.eventos;if(b.dataset.op=='add')arr.push(['','','']);else arr.splice(+b.dataset.k,1);studioEditor()},
 lssave(){const d=ST.d,er=d.titulo.trim()?[]:['Dê um título à missão para salvar.'];showErr(er);if(er.length)return;const a=drafts().filter(x=>x.id!==d.id);d.atualizado=Date.now();a.unshift(JSON.parse(JSON.stringify(d)));if(putDrafts(a.slice(0,20))){toast('Rascunho salvo neste aparelho');FX.play('ok')}},
 lstest(){const er=validate(ST.d);showErr(er);if(er.length)return;intro(toMission(ST.d),true)},
 lsback(){studioEditor()},
 lsedit(b){const d=drafts().find(x=>x.id==b.dataset.d);if(!d){toast('Rascunho não encontrado');return}ST=fresh();ST.d=d;ST.cfg={...ST.cfg,area:d.area,dif:d.dif,dur:d.dur};studioEditor()},
 lsdeldraft(b){if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Toque de novo para excluir';setTimeout(()=>{if(b.isConnected){b.dataset.arm='';b.textContent='Excluir rascunho'}},4000);return}putDrafts(drafts().filter(x=>x.id!==ST.d.id));toast('Rascunho excluído');ST=fresh();studioStart()}
});

/* integração: a aba Comunidade passa a ser o hub do Lab (o rCom original continua no index.html, sem uso) */
RV.com=labCom;
{const nav0=A.nav;A.nav=b=>{if(b&&b.dataset&&b.dataset.k=='com'&&hasCV()){TAB='cv';try{localStorage.setItem('sapLabTab','cv')}catch(e){}}nav0(b)}}
/* histórico da ilha: missões têm tipo próprio ('lab' já é o Laboratório de Redação). Converte entradas antigas. */
HOPEN.mis=v=>{const m=findM(v);if(m)intro(m,false)};
if(Array.isArray(S.hist)&&S.hist.some(h=>h.k=='lab'&&findM(h.v))){S.hist.forEach(h=>{if(h.k=='lab'&&findM(h.v)){const m=findM(h.v);h.k='mis';h.kw=m.kw;h.img=IMG(m.area)}});save()}
if(typeof view!=='undefined'&&view==='com')labCom();
window.SapLab={DEMO,labCom,validate,toMission,panel:()=>panel(false),setTab:t=>setTab(t),get tab(){return TAB},
 showFeed(){TAB='cv';try{localStorage.setItem('sapLabTab','cv')}catch(e){}go('com')}};
})();
