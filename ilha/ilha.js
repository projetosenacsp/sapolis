/* =========================================================
   SApólis · Ilha dinâmica: central de Recentes, Avisos, Música e Progresso
   Reaproveita os estados existentes (music, xp, prev, notif) e o histórico (renderHist).
   Avisos vêm só de eventos reais do app e ficam salvos em S.notif.
   O aviso do "Bruno" é demonstrativo: aparece com selo e não conta no sino.
   ========================================================= */
(function(){
'use strict';
const $i=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const calm=()=>{try{return FX.calm()}catch(e){return false}};
const TABS=[['rec','Recentes','clock'],['not','Avisos','bell'],['mus','Música','head'],['pro','Progresso','trend']];
let TAB='rec',SHOW_ALL=false;

/* ---------- avisos (persistidos em S.notif) ---------- */
const TIPO={prof:{ic:'user',c:'#F59E0B',p:0},mis:{ic:'puz',c:'#7C3AED',p:1},conq:{ic:'trophy',c:'#A855F7',p:2},nivel:{ic:'trend',c:'#6366F1',p:2},info:{ic:'bell',c:'#8B5CF6',p:3},demo:{ic:'com',c:'#64748B',p:4}};
const NL=()=>{if(!Array.isArray(S.notif))S.notif=[];return S.notif};
const unread=n=>!n.lida;
const badgeCount=()=>NL().filter(n=>unread(n)&&n.tipo!='demo').length;
function push(n,silent){const L=NL();if(L.some(x=>x.id==n.id))return false;L.unshift({lida:false,ts:Date.now(),...n});S.notif=L.slice(0,30);save();bell();if(cur=='hist'&&TAB=='not')render();return true}
function sorted(){return NL().slice().sort((a,b)=>(a.lida-b.lida)||((TIPO[a.tipo]||TIPO.info).p-(TIPO[b.tipo]||TIPO.info).p)||(b.ts-a.ts))}
function classify(m){let r;
 if((r=/^Conquista desbloqueada: (.+)$/.exec(m)))return{id:'conq-'+r[1],tipo:'conq',t:'Conquista desbloqueada',d:r[1],acao:'nav:per'};
 if(/^Level up!/.test(m))return{id:'nivel-'+lvl(),tipo:'nivel',t:'Novo nível',d:m.replace(/^Level up!\s*/,''),acao:'nav:per'};
 if(/Bruno/.test(m))return{id:'demo-bruno-'+D0(0),tipo:'demo',t:'Comunidade',d:m,acao:'nav:com'};
 return{id:'info-'+m,tipo:'info',t:'Aviso',d:m,acao:''}}

/* sincroniza avisos derivados do estado real (silenciosos: não abrem a ilha) */
function sync(){const L=NL();let ch=false;const P=(S.lab&&S.lab.p)||{},st=P['rev-ind'];
 if(!st&&!L.some(x=>x.id=='mis-new-rev-ind')){L.unshift({id:'mis-new-rev-ind',tipo:'mis',t:'Nova missão na Comunidade',d:'Revolução Industrial · demonstrativa',acao:'mis:rev-ind',lida:false,ts:Date.now()});ch=true}
 if(st){const nw=L.find(x=>x.id=='mis-new-rev-ind');if(nw&&!nw.lida){nw.lida=true;ch=true}}
 const pid=st&&st.i>0&&!st.done?'mis-prog-rev-ind-'+st.i:null;
 for(let k=L.length-1;k>=0;k--)if(L[k].id.startsWith('mis-prog-rev-ind-')&&L[k].id!==pid){L.splice(k,1);ch=true}
 if(pid&&!L.some(x=>x.id==pid)){L.unshift({id:pid,tipo:'mis',t:'Missão em andamento',d:`Etapa ${st.i+1} de 6 · Revolução Industrial`,acao:'mis:rev-ind',lida:false,ts:Date.now()});ch=true}
 if(ch){S.notif=L.slice(0,30);save()}bell()}

function bell(){const b=$i('#bell');if(!b)return;const n=badgeCount(),d=$i('#bell .bdg');d.textContent=n>9?'9+':String(n);d.hidden=!n;b.setAttribute('aria-label',n?`Avisos: ${n} não ${n>1?'lidos':'lido'}`:'Avisos')}
function act(n){if(!n)return;n.lida=true;save();bell();const [k,v]=(n.acao||'').split(':');island('idle');
 if(k=='nav'&&RV[v])go(v);else if(k=='mis'&&typeof HOPEN!=='undefined'&&HOPEN.mis)HOPEN.mis(v)}

/* substitui notify: guarda o aviso e mostra a prévia curta só se a ilha estiver livre */
const _notify=notify;
notify=function(m){const n=classify(String(m)),nw=push(n);
 if(n.tipo=='demo'){if(!nw)return;setIco('demo');if(cur=='idle')_notify(m+' · demonstração');return}
 attend()};
const setIco=t=>{const ico=$i('.p-notif>span');if(ico)ico.innerHTML=t=='conq'?lume('cheer','ih-lun',1):ic((TIPO[t]||TIPO.info).ic,'h-5 w-5')};

/* ---------- atenção: mostra o 1º aviso novo; se houver mais, o losango pisca 3x e fica com halo até ser aberto ---------- */
const unseen=()=>NL().filter(n=>!n.vista&&!n.lida&&n.tipo!='demo');
let attT=null;
function alerta(on){isl.classList.toggle('alerta',!!on);const n=unseen().length,l=on&&n?`SApólis: ${n} ${n>1?'avisos novos':'aviso novo'}. Toque para ver`:'SApólis: abrir a ilha';['#b-idle','#b-mini'].forEach(s=>{const b=$i(s);if(b)b.setAttribute('aria-label',l)});
 if(on){isl.classList.remove('blink');void isl.offsetWidth;isl.classList.add('blink')}}
function attend(){if(typeof FLOW!=='undefined'&&FLOW.state!=='app')return;const u=unseen();if(!u.length){alerta(false);return}
 if(cur!='idle'){alerta(true);return}
 const n=u[0];n.vista=true;save();setIco(n.tipo);_notify(n.t+': '+n.d);FX.say('Novo aviso. '+n.t+': '+n.d);
 clearTimeout(attT);attT=setTimeout(()=>{alerta(unseen().length>0)},4500)}
function seen(){let ch=false;NL().forEach(n=>{if(!n.vista){n.vista=true;ch=true}});if(ch)save();alerta(false)}

/* ---------- conteúdo de cada aba ---------- */
function rowN(n){const T=TIPO[n.tipo]||TIPO.info;return `<div class="inr ${unread(n)?'un':''}" style="--c:${T.c}"><button class="inr-m" data-a="ino" data-id="${esc(n.id)}" aria-label="${esc(n.t)}: ${esc(n.d)}. ${ago(n.ts)}${unread(n)?'. Não lido':''}"><span class="inr-i" aria-hidden="true">${ic(T.ic,'h-4 w-4')}</span><span class="inr-t"><b>${esc(n.t)}${n.tipo=='demo'?'<em>Demonstração</em>':''}</b><small>${esc(n.d)}</small></span><span class="inr-h" aria-hidden="true">${ago(n.ts)}${unread(n)?'<i></i>':''}</span></button>${unread(n)?`<button class="inr-r" data-a="inread" data-id="${esc(n.id)}" aria-label="Marcar como lido">${ic('check','h-3.5 w-3.5')}</button>`:''}</div>`}
function body(){
 if(TAB=='rec'){const h=histItems();return `<div id="hlist"></div>${h.length?`<button class="ih-cont" data-a="hgo" data-i="0">${ic('play','h-3.5 w-3.5')}Continuar · ${esc(hKw(h[0]))}</button>`:''}`}
 if(TAB=='not'){const L=sorted(),show=SHOW_ALL?L:L.slice(0,3),more=L.length-show.length;
  return `${L.length?`<div class="inl">${show.map(rowN).join('')}</div>`:`<div class="ih-empty">${lume('think','ih-lun',1)}<span>Nenhum aviso por enquanto.</span></div>`}
  <p class="ih-prof">${ic('user','h-3.5 w-3.5')}Avisos do professor <span>em desenvolvimento</span></p>
  ${L.length?`<div class="ih-ft">${more>0?`<button data-a="inall">Ver todas (${L.length})</button>`:SHOW_ALL&&L.length>3?'<button data-a="inless">Ver menos</button>':'<span></span>'}${L.some(unread)?'<button data-a="inreadall">Marcar todas como lidas</button>':''}</div>`:''}`}
 if(TAB=='mus'){const t=TR[cat];return `<div class="ih-mus"><span class="ih-cov" aria-hidden="true"><span class="eq !flex"><i></i><i></i><i></i><i></i></span></span><div class="min-w-0 flex-1"><p class="ih-mt">${esc(t[1])}</p><p class="ih-ms">${esc(t[0])} · ${playing?'tocando':'pausado'}</p></div><button class="ih-b" data-a="ihnext" aria-label="Próxima trilha">${ic('next','h-4 w-4')}</button><button class="ih-b ih-pp ppb" data-a="ihpp" aria-label="${playing?'Pausar':'Tocar'}">${ic(playing?'pause':'play','h-5 w-5').replace('<use ','<use class="ppi" ')}</button></div>`}
 const x=S.xp,lv=lvl(),pc=Math.round((x%500)/5),today=(S.log||[]).filter(l=>l.d==D0(0)).length,C=2*Math.PI*22;
 return `<div class="ih-pro"><svg class="ih-ring" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="22" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="5"/><circle cx="28" cy="28" r="22" fill="none" stroke="#C4B5FD" stroke-width="5" stroke-linecap="round" transform="rotate(-90 28 28)" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C*(1-pc/100)).toFixed(1)}"/><text x="28" y="33" text-anchor="middle">${lv}</text></svg>
  <div class="min-w-0 flex-1"><p class="ih-mt">Level ${lv} · <span class="tn">${x}</span> XP</p><p class="ih-ms">Faltam ${500-x%500} XP para o Level ${lv+1}</p><div class="ih-chips"><span>${ic('flame','h-3.5 w-3.5')}<b class="tn">${streak()}</b> ${streak()==1?'dia':'dias'}</span><span>${ic('check','h-3.5 w-3.5')}<b class="tn">${today}</b> hoje</span></div></div>${lume('happy','ih-lu',1)}</div>`}

function render(anim){const p=$i('#isl .p-hist');if(!p)return;
 if(!$i('#ihb',p)){p.innerHTML=`<div class="ih-hd"><b id="ih-l" class="ih-l"></b><div class="ih-tabs" role="tablist" aria-label="Ilha dinâmica">${TABS.map(t=>`<button class="ih-t" role="tab" id="iht-${t[0]}" data-a="iht" data-t="${t[0]}" aria-controls="ihb" aria-label="${t[1]}">${ic(t[2],'h-4 w-4')}${t[0]=='not'?'<span class="ih-dot" hidden></span>':''}</button>`).join('')}</div><button data-a="hclose" class="hbtn ih-x" aria-label="Recolher a ilha">${ic('up','h-4 w-4')}</button></div><div id="ihb" class="ih-body" role="tabpanel"></div>`}
 const tb=TABS.find(t=>t[0]==TAB);$i('#ih-l').textContent=tb[1];
 p.querySelectorAll('.ih-t').forEach(b=>{const on=b.dataset.t==TAB;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;b.classList.toggle('on',on)});
 const dot=$i('.ih-dot',p);if(dot)dot.hidden=!badgeCount();
 if(TAB=='not')seen();
 const B=$i('#ihb');B.setAttribute('aria-labelledby','iht-'+TAB);B.innerHTML=body();if(TAB=='rec')renderHist();
 if(anim&&!calm()){B.classList.remove('ih-in');void B.offsetWidth;B.classList.add('ih-in')}
 size();if(cur=='hist'||!anim)setTimeout(()=>{if(cur=='hist')size()},180)}
/* mede com a largura FINAL da ilha (no momento da abertura ela ainda é o diamante de 42 px) */
const finalW=()=>{const t=$i('#top');return Math.max(240,Math.min((t?t.clientWidth:392)-32,360))};
function size(){const B=$i('#ihb'),p=$i('#isl .p-hist');if(!B||!p)return;p.style.setProperty('--tw',finalW()+'px');isl.style.setProperty('--hh',Math.ceil(B.scrollHeight+66)+'px')}
addEventListener('resize',()=>{if(cur=='hist')size()});

/* prioridade ao abrir: avisos importantes não lidos > música tocando > recentes > progresso */
function best(){if(unseen().length||NL().some(n=>unread(n)&&(TIPO[n.tipo]||TIPO.info).p<=2))return'not';if(playing)return'mus';if(histItems().length)return'rec';return'pro'}
function open(tab,focus){sync();TAB=tab||best();SHOW_ALL=false;render(false);island('hist');FX.tap();
 setTimeout(()=>{const f=$i(`#iht-${TAB}`);if(f&&cur=='hist'&&focus!==false)f.focus({preventScroll:true})},320)}

$i('#b-idle').onclick=()=>open();$i('#b-mini').onclick=()=>open();
const bl=$i('#bell');if(bl)bl.addEventListener('click',e=>{e.stopPropagation();open('not')});

/* tocar fora recolhe (em qualquer estado aberto), sem bloquear a navegação */
/* fase de captura: decide antes das ações (que podem abrir a ilha ou redesenhar o conteúdo dela) */
document.addEventListener('click',e=>{if(cur!='idle'&&!e.target.closest('#isl')&&!e.target.closest('#bell')&&!e.target.closest('#modal'))island('idle')},true);
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&cur!='idle'&&cur!='hist'){island('idle')}
 const t=e.target.closest&&e.target.closest('.ih-t');if(!t)return;const i=TABS.findIndex(x=>x[0]==t.dataset.t);let j=e.key=='ArrowRight'?i+1:e.key=='ArrowLeft'?i-1:null;if(j==null)return;e.preventDefault();j=(j+TABS.length)%TABS.length;TAB=TABS[j][0];render(true);$i('#iht-'+TAB).focus()});

Object.assign(A,{
 iht(b){if(b.dataset.t==TAB)return;TAB=b.dataset.t;SHOW_ALL=false;FX.tap();render(true)},
 ino(b){act(NL().find(n=>n.id==b.dataset.id))},
 inread(b){const n=NL().find(n=>n.id==b.dataset.id);if(n){n.lida=true;save();bell();FX.tap();render(false)}},
 inreadall(){NL().forEach(n=>n.lida=true);save();bell();FX.tap();render(false)},
 inall(){SHOW_ALL=true;render(false)},inless(){SHOW_ALL=false;render(false)},
 ihpp(){playing?stopA():startA();render(false)},
 ihnext(){const k=Object.keys(TR);setCat(k[(k.indexOf(cat)+1)%k.length]);render(false)}
});

/* ---------- botões laterais do topo (ofensiva, sino, tema) ----------
   Só aparecem no menu do meio (Explorar). Somem ao rolar e voltam após ~1,5 s sem rolagem. */
const top=$i('#top'),sc=$i('#sc');let sideT=null,scrolling=false,quietUntil=0;
function sides(){const on=view=='exp'&&!scrolling;top.toggleAttribute('data-sides-off',!on);
 top.querySelectorAll('.side').forEach(b=>{if(on)b.removeAttribute('tabindex');else b.setAttribute('tabindex','-1');b.setAttribute('aria-hidden',String(!on))})}
/* show() volta a rolagem ao topo; essa rolagem do próprio app não conta como gesto do estudante */
const _show=show;show=function(k){quietUntil=Date.now()+600;const sb=sc?sc.style.scrollBehavior:'';if(sc)sc.style.scrollBehavior='auto';_show(k);if(sc)sc.style.scrollBehavior=sb;scrolling=false;clearTimeout(sideT);sides()};
if(sc)sc.addEventListener('scroll',()=>{if(view!='exp'||Date.now()<quietUntil)return;if(!scrolling){scrolling=true;sides()}clearTimeout(sideT);sideT=setTimeout(()=>{scrolling=false;sides()},1500)},{passive:true});
sides();

sync();
setTimeout(attend,1800);setInterval(()=>{if(cur=='idle'&&unseen().length&&!isl.classList.contains('alerta'))attend()},5000);
window.SapIlha={open,sync,push,badgeCount,render,attend,unseen};
})();
